package com.backend.invest.email.adapter.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.backend.invest.email.domain.port.out.EmailRendererPort;
import com.backend.invest.email.domain.port.out.EmailSenderPort;
import com.backend.invest.email.domain.service.EmailService;

@Configuration
public class EmailBeanConfig {
    @Bean
    public EmailService emailService(EmailSenderPort senderPort, EmailRendererPort rendererPort) {
        return new EmailService(senderPort, rendererPort);
    }
}
