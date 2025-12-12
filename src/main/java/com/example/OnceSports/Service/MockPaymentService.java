package com.example.OnceSports.Service;

import org.springframework.stereotype.Service;

@Service
public class MockPaymentService implements PaymentService {
    @Override
    public boolean processPayment(String cardNumber, String expiryDate, String cvv, Double amount) {
        // Simular procesamiento de pago
        // En un entorno real aquí se conectaría con Stripe/PayPal
        // Para este mock, asumimos éxito siempre que la tarjeta tenga 16 dígitos

        System.out.println("Procesando pago mock de: " + amount);

        if (cardNumber != null && cardNumber.length() >= 13) {
            return true;
        }
        return false;
    }
}
