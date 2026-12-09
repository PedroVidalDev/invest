package com.backend.invest.email.domain.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.backend.invest.email.domain.EmailType;
import com.backend.invest.email.domain.port.in.command.SendEmailCommand;
import com.backend.invest.email.domain.port.out.EmailSenderPort;

class EmailServiceTest {

    private FakeEmailSender sender;
    private EmailService service;

    @BeforeEach
    void setUp() {
        sender = new FakeEmailSender();
        service = new EmailService(sender);
    }

    @Test
    void sendsVerifyEmailWithCodeAndName() {
        service.sendEmail(new SendEmailCommand(EmailType.VERIFY, "123456", "ana@example.com", "Ana"));

        assertEquals(1, sender.calls);
        assertEquals("ana@example.com", sender.to);
        assertEquals("Verifique seu email", sender.subject);
        assertEquals("Olá, Ana,\n\nSeu código de verificação é: 123456", sender.body);
    }

    @Test
    void sendsRecoveryEmailWithCodeAndName() {
        service.sendEmail(new SendEmailCommand(EmailType.RECOVERY, "654321", "ana@example.com", "Ana"));

        assertEquals("ana@example.com", sender.to);
        assertEquals("Recuperação de senha", sender.subject);
        assertEquals("Olá, Ana,\n\nSeu código de recuperação é: 654321", sender.body);
    }

    @Test
    void usesGenericGreetingWhenNameIsNull() {
        service.sendEmail(new SendEmailCommand(EmailType.VERIFY, "123456", "ana@example.com", null));

        assertTrue(sender.body.startsWith("Olá,\n\n"), sender.body);
    }

    @Test
    void usesGenericGreetingWhenNameIsBlank() {
        service.sendEmail(new SendEmailCommand(EmailType.RECOVERY, "123456", "ana@example.com", "   "));

        assertTrue(sender.body.startsWith("Olá,\n\n"), sender.body);
    }

    private static class FakeEmailSender implements EmailSenderPort {
        int calls;
        String to;
        String subject;
        String body;

        @Override
        public void send(String to, String subject, String body) {
            this.calls++;
            this.to = to;
            this.subject = subject;
            this.body = body;
        }
    }
}
