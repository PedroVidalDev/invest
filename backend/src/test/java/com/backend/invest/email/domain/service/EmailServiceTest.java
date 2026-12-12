package com.backend.invest.email.domain.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.backend.invest.email.domain.EmailContent;
import com.backend.invest.email.domain.EmailType;
import com.backend.invest.email.domain.port.in.command.SendEmailCommand;
import com.backend.invest.email.domain.port.out.EmailRendererPort;
import com.backend.invest.email.domain.port.out.EmailSenderPort;

class EmailServiceTest {

    private FakeEmailSender sender;
    private FakeEmailRenderer renderer;
    private EmailService service;

    @BeforeEach
    void setUp() {
        sender = new FakeEmailSender();
        renderer = new FakeEmailRenderer();
        service = new EmailService(sender, renderer);
    }

    @Test
    void sendsVerifyEmailWithCodeAndName() {
        service.sendEmail(new SendEmailCommand(EmailType.VERIFY, "123456", "ana@example.com", "Ana", 15));

        assertEquals(1, sender.calls);
        assertEquals("ana@example.com", sender.to);
        assertEquals("Verifique seu email", sender.subject);
        assertEquals(
            "Olá, Ana,\n\n"
                + "Use o código abaixo para confirmar seu e-mail e ativar sua conta no Invest.\n\n"
                + "123456\n\n"
                + "Este código expira em 15 minutos.\n"
                + "Se você não criou uma conta no Invest, ignore este e-mail.",
            sender.textBody);
    }

    @Test
    void sendsRecoveryEmailWithCodeAndName() {
        service.sendEmail(new SendEmailCommand(EmailType.RECOVERY, "654321", "ana@example.com", "Ana", 15));

        assertEquals("ana@example.com", sender.to);
        assertEquals("Recuperação de senha", sender.subject);
        assertEquals("Redefina sua senha", renderer.content.title());
        assertEquals("654321", renderer.content.code());
        assertTrue(sender.textBody.contains("654321"), sender.textBody);
    }

    @Test
    void sendsRenderedHtmlAlongsideText() {
        service.sendEmail(new SendEmailCommand(EmailType.VERIFY, "123456", "ana@example.com", "Ana", 15));

        assertSame(FakeEmailRenderer.HTML, sender.htmlBody);
        assertEquals("Olá, Ana,", renderer.content.greeting());
        assertEquals("Este código expira em 15 minutos.", renderer.content.expiration());
    }

    @Test
    void usesGenericGreetingWhenNameIsNull() {
        service.sendEmail(new SendEmailCommand(EmailType.VERIFY, "123456", "ana@example.com", null, 15));

        assertTrue(sender.textBody.startsWith("Olá,\n\n"), sender.textBody);
    }

    @Test
    void usesGenericGreetingWhenNameIsBlank() {
        service.sendEmail(new SendEmailCommand(EmailType.RECOVERY, "123456", "ana@example.com", "   ", 15));

        assertTrue(sender.textBody.startsWith("Olá,\n\n"), sender.textBody);
    }

    private static class FakeEmailSender implements EmailSenderPort {
        int calls;
        String to;
        String subject;
        String textBody;
        String htmlBody;

        @Override
        public void send(String to, String subject, String textBody, String htmlBody) {
            this.calls++;
            this.to = to;
            this.subject = subject;
            this.textBody = textBody;
            this.htmlBody = htmlBody;
        }
    }

    private static class FakeEmailRenderer implements EmailRendererPort {
        static final String HTML = "<html>rendered</html>";
        EmailContent content;

        @Override
        public String renderHtml(EmailContent content) {
            this.content = content;
            return HTML;
        }
    }
}
