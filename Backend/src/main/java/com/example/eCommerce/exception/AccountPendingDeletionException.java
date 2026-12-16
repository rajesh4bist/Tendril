package com.example.eCommerce.exception;

public class AccountPendingDeletionException extends RuntimeException {
    public AccountPendingDeletionException(String message) {
        super(message);
    }
}
