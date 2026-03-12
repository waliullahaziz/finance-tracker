package com.financetracker.service;

import com.financetracker.dto.*;
import com.financetracker.model.Transaction;
import com.financetracker.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;

    private static final Map<String, String> CATEGORY_COLORS = Map.of(
            "food", "#FF6B6B",
            "transport", "#4ECDC4",
            "shopping", "#FFA502",
            "entertainment", "#A855F7",
            "bills", "#3B82F6",
            "health", "#2ED573",
            "education", "#F97316",
            "other", "#6B7280"
    );

    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAllByOrderByTransactionDateDesc();
    }

    public List<Transaction> getTransactionsByType(String type) {
        return transactionRepository.findByTypeOrderByTransactionDateDesc(type);
    }

    public Optional<Transaction> getTransactionById(Long id) {
        return transactionRepository.findById(id);
    }

    @Transactional
    public Transaction createTransaction(TransactionDTO dto) {
        Transaction transaction = Transaction.builder()
                .title(dto.getTitle())
                .amount(dto.getAmount())
                .type(dto.getType())
                .category(dto.getCategory())
                .transactionDate(dto.getTransactionDate() != null ? dto.getTransactionDate() : LocalDate.now())
                .note(dto.getNote())
                .build();
        return transactionRepository.save(transaction);
    }

    @Transactional
    public Transaction updateTransaction(Long id, TransactionDTO dto) {
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found with id: " + id));

        transaction.setTitle(dto.getTitle());
        transaction.setAmount(dto.getAmount());
        transaction.setType(dto.getType());
        transaction.setCategory(dto.getCategory());
        if (dto.getTransactionDate() != null) {
            transaction.setTransactionDate(dto.getTransactionDate());
        }
        transaction.setNote(dto.getNote());

        return transactionRepository.save(transaction);
    }

    @Transactional
    public void deleteTransaction(Long id) {
        if (!transactionRepository.existsById(id)) {
            throw new RuntimeException("Transaction not found with id: " + id);
        }
        transactionRepository.deleteById(id);
    }

    public DashboardSummaryDTO getDashboardSummary() {
        BigDecimal totalIncome = transactionRepository.getTotalByType("income");
        BigDecimal totalExpense = transactionRepository.getTotalByType("expense");
        BigDecimal totalBalance = totalIncome.subtract(totalExpense);

        LocalDate startDate = LocalDate.now().withDayOfMonth(1);
        LocalDate endDate = LocalDate.now();

        List<Object[]> categoryData = transactionRepository.getCategorySpending(startDate, endDate);
        BigDecimal totalCategorySpending = categoryData.stream()
                .map(row -> (BigDecimal) row[1])
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        List<CategorySpendingDTO> topCategories = categoryData.stream()
                .limit(5)
                .map(row -> {
                    String category = (String) row[0];
                    BigDecimal amount = (BigDecimal) row[1];
                    double percentage = totalCategorySpending.compareTo(BigDecimal.ZERO) > 0
                            ? amount.divide(totalCategorySpending, 4, RoundingMode.HALF_UP)
                                    .multiply(BigDecimal.valueOf(100))
                                    .doubleValue()
                            : 0;
                    return CategorySpendingDTO.builder()
                            .category(category)
                            .amount(amount)
                            .percentage(Math.round(percentage))
                            .color(CATEGORY_COLORS.getOrDefault(category, "#6B7280"))
                            .build();
                })
                .collect(Collectors.toList());

        return DashboardSummaryDTO.builder()
                .totalBalance(totalBalance)
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .transactionCount((int) transactionRepository.count())
                .topCategories(topCategories)
                .build();
    }

    public List<MonthlyStatsDTO> getMonthlyStats() {
        LocalDate endDate = LocalDate.now();
        LocalDate startDate = endDate.minusMonths(6).withDayOfMonth(1);

        List<Object[]> rawData = transactionRepository.getMonthlyStats(startDate, endDate);

        Map<String, BigDecimal> incomeMap = new LinkedHashMap<>();
        Map<String, BigDecimal> expenseMap = new LinkedHashMap<>();

        for (Object[] row : rawData) {
            String monthKey = (String) row[0];
            String type = (String) row[1];
            BigDecimal amount = (BigDecimal) row[2];

            if ("income".equals(type)) {
                incomeMap.put(monthKey, amount);
            } else {
                expenseMap.put(monthKey, amount);
            }
        }

        Set<String> allMonths = new TreeSet<>();
        allMonths.addAll(incomeMap.keySet());
        allMonths.addAll(expenseMap.keySet());

        DateTimeFormatter inputFormat = DateTimeFormatter.ofPattern("yyyy-MM");

        return allMonths.stream()
                .map(monthKey -> {
                    LocalDate date = LocalDate.parse(monthKey + "-01");
                    String monthName = date.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                    return MonthlyStatsDTO.builder()
                            .month(monthName)
                            .income(incomeMap.getOrDefault(monthKey, BigDecimal.ZERO))
                            .expense(expenseMap.getOrDefault(monthKey, BigDecimal.ZERO))
                            .build();
                })
                .collect(Collectors.toList());
    }

    public List<CategorySpendingDTO> getCategoryStats() {
        LocalDate startDate = LocalDate.now().withDayOfMonth(1);
        LocalDate endDate = LocalDate.now();

        List<Object[]> categoryData = transactionRepository.getCategorySpending(startDate, endDate);
        BigDecimal total = categoryData.stream()
                .map(row -> (BigDecimal) row[1])
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return categoryData.stream()
                .map(row -> {
                    String category = (String) row[0];
                    BigDecimal amount = (BigDecimal) row[1];
                    double percentage = total.compareTo(BigDecimal.ZERO) > 0
                            ? amount.divide(total, 4, RoundingMode.HALF_UP)
                                    .multiply(BigDecimal.valueOf(100))
                                    .doubleValue()
                            : 0;
                    return CategorySpendingDTO.builder()
                            .category(category)
                            .amount(amount)
                            .percentage(Math.round(percentage))
                            .color(CATEGORY_COLORS.getOrDefault(category, "#6B7280"))
                            .build();
                })
                .collect(Collectors.toList());
    }
}
