package com.backend.invest.token.adapter.in.web;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.invest.token.adapter.in.web.dto.RecoveryConfirmRequest;
import com.backend.invest.token.domain.ServiceType;
import com.backend.invest.token.domain.exception.InvalidTokenException;
import com.backend.invest.token.domain.exception.TokenAttemptsExceededException;
import com.backend.invest.token.domain.exception.TokenExpiredException;
import com.backend.invest.token.domain.exception.TokenNotFoundException;
import com.backend.invest.token.domain.port.in.VerifyTokenUseCase;
import com.backend.invest.user.adapter.in.web.dto.ErrorResponse;
import com.backend.invest.user.domain.User;
import com.backend.invest.user.domain.exception.UserNotFoundException;
import com.backend.invest.user.domain.port.in.ChangePasswordUseCase;
import com.backend.invest.user.domain.port.in.UserQueryUseCase;

@RestController
@RequestMapping("/token")
public class TokenRecoveryConfirmController {
    private static final String INVALID_CODE_MESSAGE = "Invalid or expired code";

    private final VerifyTokenUseCase verifyToken;
    private final UserQueryUseCase userQuery;
    private final ChangePasswordUseCase changePassword;

    public TokenRecoveryConfirmController(
            VerifyTokenUseCase verifyToken,
            UserQueryUseCase userQuery,
            ChangePasswordUseCase changePassword) {
        this.verifyToken = verifyToken;
        this.userQuery = userQuery;
        this.changePassword = changePassword;
    }

    /**
     * Every code failure (unknown email, no token, wrong code, expired, too many attempts)
     * answers the same 400, so the endpoint can't be used to discover registered emails
     * and never exposes the internal user id.
     */
    @PostMapping("/recovery/confirm")
    public ResponseEntity<ErrorResponse> confirm(@RequestBody RecoveryConfirmRequest request) {
        if (request.newPassword() == null || request.newPassword().isBlank()) {
            return ResponseEntity.badRequest().body(new ErrorResponse("New password is required"));
        }

        User user;

        try {
            user = userQuery.findByEmail(request.email());
            verifyToken.verifyToken(user.getId(), ServiceType.RECOVERY, request.code());
        } catch (UserNotFoundException
                | TokenNotFoundException
                | InvalidTokenException
                | TokenExpiredException
                | TokenAttemptsExceededException e) {
            return ResponseEntity.badRequest().body(new ErrorResponse(INVALID_CODE_MESSAGE));
        }

        changePassword.changePassword(user.getId(), request.newPassword());

        return ResponseEntity.noContent().build();
    }
}
