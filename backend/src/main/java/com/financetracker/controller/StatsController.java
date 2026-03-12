package com.financetracker.controller;

import com.financetracker.dto.CategorySpendingDTO;
import com.financetracker.dto.MonthlyStatsDTO;
import com.financetracker.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatsController {

    private final TransactionService transactionService;

    @GetMapping("/monthly")
    public ResponseEntity<List<MonthlyStatsDTO>> getMonthlyStats() {
        return ResponseEntity.ok(transactionService.getMonthlyStats());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<CategorySpendingDTO>> getCategoryStats() {
        return ResponseEntity.ok(transactionService.getCategoryStats());
    }
}
