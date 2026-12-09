package com.backend.invest.email.domain.service;

import com.backend.invest.email.domain.Email;
import com.backend.invest.email.domain.EmailContent;
import com.backend.invest.email.domain.port.in.SendEmailUseCase;
import com.backend.invest.email.domain.port.in.command.SendEmailCommand;
import com.backend.invest.email.domain.port.out.EmailRendererPort;
import com.backend.invest.email.domain.port.out.EmailSenderPort;

public class EmailService implements SendEmailUseCase {
  private final EmailSenderPort sender;
  private final EmailRendererPort renderer;

  public EmailService(EmailSenderPort sender, EmailRendererPort renderer) {
    this.sender = sender;
    this.renderer = renderer;
  }

  @Override
  public void sendEmail(SendEmailCommand command) {
    Email email = new Email(command.type(), command.code(), command.to(), command.name(), command.expiresInMinutes());
    EmailContent content = content(email);

    sender.send(email.getTo(), subject(email), text(content), renderer.renderHtml(content));
  }

  private String subject(Email email) {
    return switch (email.getType()) {
      case VERIFY -> "Verifique seu email";
      case RECOVERY -> "Recuperação de senha";
    };
  }

  private EmailContent content(Email email) {
    String greeting = email.getName() == null || email.getName().isBlank()
        ? "Olá,"
        : "Olá, " + email.getName() + ",";
    String expiration = "Este código expira em " + email.getExpiresInMinutes() + " minutos.";

    return switch (email.getType()) {
      case VERIFY -> new EmailContent(
          "Seu código de verificação é " + email.getCode(),
          "Confirme seu e-mail",
          greeting,
          "Use o código abaixo para confirmar seu e-mail e ativar sua conta no Invest.",
          email.getCode(),
          expiration,
          "Se você não criou uma conta no Invest, ignore este e-mail.");
      case RECOVERY -> new EmailContent(
          "Seu código de recuperação é " + email.getCode(),
          "Redefina sua senha",
          greeting,
          "Recebemos um pedido para redefinir a senha da sua conta. Use o código abaixo para continuar.",
          email.getCode(),
          expiration,
          "Se você não pediu a redefinição, ignore este e-mail. Sua senha continua a mesma.");
    };
  }

  private String text(EmailContent content) {
    return content.greeting() + "\n\n"
        + content.message() + "\n\n"
        + content.code() + "\n\n"
        + content.expiration() + "\n"
        + content.notice();
  }
}
