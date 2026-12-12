package com.backend.invest.token.domain.exception;

public class TokenDeliveryException extends RuntimeException {
    public TokenDeliveryException(String userId, Throwable cause) {
        super("Could not deliver token to user: " + userId, cause);
    }
}
