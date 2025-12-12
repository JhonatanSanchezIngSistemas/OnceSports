package com.example.OnceSports.Service;

public interface PaymentService {
    boolean processPayment(String cardNumber, String expiryDate, String cvv, Double amount);
}
