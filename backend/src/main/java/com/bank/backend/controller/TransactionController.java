package com.bank.backend.controller;

import com.bank.backend.model.Account;
import com.bank.backend.payload.request.AmountRequest;
import com.bank.backend.payload.request.TransferRequest;
import com.bank.backend.payload.response.MessageResponse;
import com.bank.backend.repository.AccountRepository;
import com.bank.backend.security.services.UserDetailsImpl;
import com.bank.backend.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @Autowired
    private AccountRepository accountRepository;

    private Account getAuthenticatedUserAccount() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return accountRepository.findByUserId(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("Account not found for current user"));
    }

    @PostMapping("/deposit")
    public ResponseEntity<?> deposit(@Valid @RequestBody AmountRequest request) {
        try {
            Account account = getAuthenticatedUserAccount();
            transactionService.deposit(account.getId(), request.getAmount());
            return ResponseEntity.ok(new MessageResponse("Deposit successful"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @PostMapping("/withdraw")
    public ResponseEntity<?> withdraw(@Valid @RequestBody AmountRequest request) {
        try {
            Account account = getAuthenticatedUserAccount();
            transactionService.withdraw(account.getId(), request.getAmount());
            return ResponseEntity.ok(new MessageResponse("Withdrawal successful"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(@Valid @RequestBody TransferRequest request) {
        try {
            Account account = getAuthenticatedUserAccount();
            transactionService.transfer(account.getId(), request.getTargetAccountNumber(), request.getAmount());
            return ResponseEntity.ok(new MessageResponse("Transfer successful"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @GetMapping("/history")
    public ResponseEntity<?> getTransactionHistory() {
        try {
            Account account = getAuthenticatedUserAccount();
            return ResponseEntity.ok(transactionService.getTransactions(account.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: " + e.getMessage()));
        }
    }
}
