package com.backend.invest.token.domain.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.backend.invest.token.domain.ServiceType;
import com.backend.invest.token.domain.Token;
import com.backend.invest.token.domain.exception.TokenDeliveryException;
import com.backend.invest.token.domain.port.in.command.CreateTokenCommand;
import com.backend.invest.token.domain.port.out.TokenNotifierPort;
import com.backend.invest.token.domain.port.out.TokenRepositoryPort;

class TokenServiceTest {

    private static final String USER_ID = "user-1";

    private InMemoryTokenRepository repository;
    private FakeNotifier notifier;
    private TokenService service;

    @BeforeEach
    void setUp() {
        repository = new InMemoryTokenRepository();
        notifier = new FakeNotifier();
        service = new TokenService(repository, notifier);
    }

    @Test
    void notifiesTheSavedTokenOnCreate() {
        Token created = service.create(new CreateTokenCommand(USER_ID, ServiceType.VERIFY));

        assertEquals(1, notifier.notified.size());
        Token notified = notifier.notified.get(0);
        assertSame(created, notified);
        assertEquals(USER_ID, notified.getUserId());
        assertEquals(ServiceType.VERIFY, notified.getService());
        assertTrue(notified.getCode().matches("\\d{6}"));
        assertTrue(repository.findByUserId(USER_ID).isPresent());
    }

    @Test
    void deletesTokenAndThrowsWhenNotifierFails() {
        RuntimeException failure = new RuntimeException("smtp down");
        notifier.failWith = failure;

        TokenDeliveryException e = assertThrows(TokenDeliveryException.class,
                () -> service.create(new CreateTokenCommand(USER_ID, ServiceType.RECOVERY)));

        assertSame(failure, e.getCause());
        assertEquals(1, notifier.notified.size());
        assertFalse(repository.findByUserId(USER_ID).isPresent());
    }

    @Test
    void userCanRequestAgainRightAfterADeliveryFailure() {
        notifier.failWith = new RuntimeException("smtp down");
        assertThrows(TokenDeliveryException.class,
                () -> service.create(new CreateTokenCommand(USER_ID, ServiceType.RECOVERY)));

        notifier.failWith = null;
        Token created = service.create(new CreateTokenCommand(USER_ID, ServiceType.RECOVERY));

        assertEquals(created.getId(), repository.findByUserId(USER_ID).orElseThrow().getId());
    }

    private static class InMemoryTokenRepository implements TokenRepositoryPort {
        private final Map<String, Token> tokens = new HashMap<>();

        @Override
        public Token save(Token token) {
            String id = token.getId() != null ? token.getId() : UUID.randomUUID().toString();
            Token stored = new Token(id, token.getUserId(), token.getService(), token.getCode(),
                    token.getAttempts(), token.getExpiresAt(), token.getCreatedAt());
            tokens.put(id, stored);
            return stored;
        }

        @Override
        public Optional<Token> findByUserId(String userId) {
            return tokens.values().stream().filter(t -> t.getUserId().equals(userId)).findFirst();
        }

        @Override
        public void delete(String id) {
            tokens.remove(id);
        }
    }

    private static class FakeNotifier implements TokenNotifierPort {
        final List<Token> notified = new ArrayList<>();
        RuntimeException failWith;

        @Override
        public void notify(Token token) {
            notified.add(token);
            if (failWith != null) {
                throw failWith;
            }
        }
    }
}
