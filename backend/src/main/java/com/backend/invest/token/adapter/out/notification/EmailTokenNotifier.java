package com.backend.invest.token.adapter.out.notification;

import java.time.Duration;

import org.springframework.stereotype.Component;

import com.backend.invest.email.domain.EmailType;
import com.backend.invest.email.domain.port.in.SendEmailUseCase;
import com.backend.invest.email.domain.port.in.command.SendEmailCommand;
import com.backend.invest.token.domain.ServiceType;
import com.backend.invest.token.domain.Token;
import com.backend.invest.token.domain.port.out.TokenNotifierPort;
import com.backend.invest.user.domain.User;
import com.backend.invest.user.domain.port.in.UserQueryUseCase;

@Component
public class EmailTokenNotifier implements TokenNotifierPort {
    private final SendEmailUseCase sendEmail;
    private final UserQueryUseCase userQuery;

    public EmailTokenNotifier(SendEmailUseCase sendEmail, UserQueryUseCase userQuery) {
        this.sendEmail = sendEmail;
        this.userQuery = userQuery;
    }

    @Override
    public void notify(Token token) {
        User user = userQuery.findById(token.getUserId());

        sendEmail.sendEmail(new SendEmailCommand(
            toEmailType(token.getService()),
            token.getCode(),
            user.getEmail(),
            user.getName(),
            Duration.between(token.getCreatedAt(), token.getExpiresAt()).toMinutes()
        ));
    }

    private EmailType toEmailType(ServiceType service) {
        return switch (service) {
            case VERIFY -> EmailType.VERIFY;
            case RECOVERY -> EmailType.RECOVERY;
        };
    }
}
