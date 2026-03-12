package com.financetracker.config;

import com.financetracker.model.Category;
import com.financetracker.model.Transaction;
import com.financetracker.model.User;
import com.financetracker.repository.CategoryRepository;
import com.financetracker.repository.TransactionRepository;
import com.financetracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    @Override
    public void run(String... args) {
        if (categoryRepository.count() == 0) {
            log.info("Initializing default categories...");
            initCategories();
        }
        if (userRepository.count() == 0) {
            log.info("Initializing default user...");
            initDefaultUser();
        }
        if (transactionRepository.count() == 0) {
            log.info("Initializing sample transactions...");
            initSampleTransactions();
        }
    }

    private void initCategories() {
        List<Category> categories = List.of(
                Category.builder().name("Food & Dining").icon("restaurant").color("#FF6B6B").slug("food").build(),
                Category.builder().name("Transport").icon("car").color("#4ECDC4").slug("transport").build(),
                Category.builder().name("Shopping").icon("cart").color("#FFA502").slug("shopping").build(),
                Category.builder().name("Entertainment").icon("game-controller").color("#A855F7").slug("entertainment").build(),
                Category.builder().name("Bills & Utilities").icon("receipt").color("#3B82F6").slug("bills").build(),
                Category.builder().name("Health").icon("fitness").color("#2ED573").slug("health").build(),
                Category.builder().name("Education").icon("school").color("#F97316").slug("education").build(),
                Category.builder().name("Other").icon("ellipsis-horizontal").color("#6B7280").slug("other").build()
        );
        categoryRepository.saveAll(categories);
    }

    private void initDefaultUser() {
        User user = User.builder()
                .name("Waliullah Aziz")
                .email("wali@example.com")
                .password("$2a$10$placeholder")
                .currency("PKR")
                .build();
        userRepository.save(user);
    }

    private void initSampleTransactions() {
        List<Transaction> transactions = List.of(
                Transaction.builder().title("Grocery Shopping").amount(new BigDecimal("3500")).type("expense").category("food").transactionDate(LocalDate.now()).note("Weekly groceries from market").build(),
                Transaction.builder().title("Salary").amount(new BigDecimal("150000")).type("income").category("other").transactionDate(LocalDate.now().minusDays(11)).note("Monthly salary").build(),
                Transaction.builder().title("Uber Ride").amount(new BigDecimal("850")).type("expense").category("transport").transactionDate(LocalDate.now().minusDays(1)).note("Office to home").build(),
                Transaction.builder().title("Netflix Subscription").amount(new BigDecimal("1500")).type("expense").category("entertainment").transactionDate(LocalDate.now().minusDays(2)).note("Monthly subscription").build(),
                Transaction.builder().title("Electricity Bill").amount(new BigDecimal("8500")).type("expense").category("bills").transactionDate(LocalDate.now().minusDays(3)).note("March electricity bill").build(),
                Transaction.builder().title("Freelance Payment").amount(new BigDecimal("45000")).type("income").category("other").transactionDate(LocalDate.now().minusDays(4)).note("Web development project").build(),
                Transaction.builder().title("Medicine").amount(new BigDecimal("2200")).type("expense").category("health").transactionDate(LocalDate.now().minusDays(5)).note("Monthly medicines").build(),
                Transaction.builder().title("Online Course").amount(new BigDecimal("5000")).type("expense").category("education").transactionDate(LocalDate.now().minusDays(6)).note("React Native course").build(),
                Transaction.builder().title("New Shoes").amount(new BigDecimal("7500")).type("expense").category("shopping").transactionDate(LocalDate.now().minusDays(7)).note("Running shoes").build(),
                Transaction.builder().title("Restaurant").amount(new BigDecimal("4200")).type("expense").category("food").transactionDate(LocalDate.now().minusDays(8)).note("Dinner with friends").build(),
                Transaction.builder().title("Gas Bill").amount(new BigDecimal("3200")).type("expense").category("bills").transactionDate(LocalDate.now().minusDays(9)).note("Monthly gas bill").build(),
                Transaction.builder().title("Bonus").amount(new BigDecimal("25000")).type("income").category("other").transactionDate(LocalDate.now().minusDays(10)).note("Performance bonus").build()
        );
        transactionRepository.saveAll(transactions);
    }
}
