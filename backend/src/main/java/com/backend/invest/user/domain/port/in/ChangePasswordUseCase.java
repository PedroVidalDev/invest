package com.backend.invest.user.domain.port.in;

import com.backend.invest.user.domain.User;

public interface ChangePasswordUseCase {
    User changePassword(String id, String newPassword);
}
