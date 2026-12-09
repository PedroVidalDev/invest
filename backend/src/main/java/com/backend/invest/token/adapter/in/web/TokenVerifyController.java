package com.backend.invest.token.adapter.in.web;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.invest.token.adapter.in.web.dto.VerifyTokenRequest;
import com.backend.invest.token.domain.ServiceType;
import com.backend.invest.token.domain.port.in.VerifyTokenUseCase;
import com.backend.invest.user.adapter.in.web.dto.ErrorResponse;
import com.backend.invest.user.domain.port.in.VerifyUserUseCase;

@RestController
@RequestMapping("/token")
public class TokenVerifyController {
    private final VerifyTokenUseCase verifyToken;
    private final VerifyUserUseCase verifyUser;

    public TokenVerifyController(VerifyTokenUseCase verifyToken, VerifyUserUseCase verifyUser) {
        this.verifyToken = verifyToken;
        this.verifyUser = verifyUser;
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verify(@RequestBody VerifyTokenRequest request) {
        // Recovery codes are consumed only by /token/recovery/confirm, which also sets the new password.
        // Accepting them here would burn the code without changing anything.
        if (request.service() != ServiceType.VERIFY) {
            return ResponseEntity.badRequest()
                    .body(new ErrorResponse("Use /token/recovery/confirm for recovery codes"));
        }

        verifyToken.verifyToken(request.userId(), ServiceType.VERIFY, request.code());
        verifyUser.verify(request.userId());

        return ResponseEntity.noContent().build();
    }
}
