package com.backend.invest.userAlert.adapter.in.web.dto;

import com.backend.invest.userAlert.domain.AlertCondition;

public record CreateUserAlertRequest(String instrumentId, Double percent, Double value,
    AlertCondition condition, Double autoConvertFromValue, String autoConvertTo, Boolean active) {
}
