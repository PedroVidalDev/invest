package com.backend.invest.token.adapter.in.web.dto;

public record RecoveryConfirmRequest(
    String email,
    String code,
    String newPassword
) {}
