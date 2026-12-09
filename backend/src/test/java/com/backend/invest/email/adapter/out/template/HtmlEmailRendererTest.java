package com.backend.invest.email.adapter.out.template;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

import com.backend.invest.email.domain.EmailContent;

class HtmlEmailRendererTest {

    private final HtmlEmailRenderer renderer = new HtmlEmailRenderer();

    @Test
    void fillsEveryPlaceholder() {
        String html = renderer.renderHtml(content("Olá, Ana,"));

        assertTrue(html.contains("Confirme seu e-mail"), html);
        assertTrue(html.contains("123456"), html);
        assertTrue(html.contains("Este código expira em 15 minutos."), html);
        assertFalse(html.contains("{{"), html);
    }

    @Test
    void escapesUserProvidedValues() {
        String html = renderer.renderHtml(content("Olá, <script>alert(1)</script>,"));

        assertFalse(html.contains("<script>"), html);
        assertTrue(html.contains("&lt;script&gt;"), html);
    }

    private EmailContent content(String greeting) {
        return new EmailContent(
            "Seu código de verificação é 123456",
            "Confirme seu e-mail",
            greeting,
            "Use o código abaixo para confirmar seu e-mail.",
            "123456",
            "Este código expira em 15 minutos.",
            "Se você não criou uma conta no Invest, ignore este e-mail.");
    }
}
