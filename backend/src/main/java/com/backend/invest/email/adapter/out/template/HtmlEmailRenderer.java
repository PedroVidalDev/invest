package com.backend.invest.email.adapter.out.template;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.util.Map;

import org.springframework.stereotype.Component;
import org.springframework.web.util.HtmlUtils;

import com.backend.invest.email.domain.EmailContent;
import com.backend.invest.email.domain.port.out.EmailRendererPort;

@Component
public class HtmlEmailRenderer implements EmailRendererPort {
    private static final String TEMPLATE_PATH = "/templates/email/token-code.html";

    private final String template;

    public HtmlEmailRenderer() {
        this.template = loadTemplate();
    }

    @Override
    public String renderHtml(EmailContent content) {
        Map<String, String> values = Map.of(
            "preheader", content.preheader(),
            "title", content.title(),
            "greeting", content.greeting(),
            "message", content.message(),
            "code", content.code(),
            "expiration", content.expiration(),
            "notice", content.notice()
        );

        String html = template;
        for (Map.Entry<String, String> entry : values.entrySet()) {
            html = html.replace("{{" + entry.getKey() + "}}", HtmlUtils.htmlEscape(entry.getValue(), "UTF-8"));
        }
        return html;
    }

    private static String loadTemplate() {
        try (InputStream in = HtmlEmailRenderer.class.getResourceAsStream(TEMPLATE_PATH)) {
            if (in == null) {
                throw new IllegalStateException("Email template not found: " + TEMPLATE_PATH);
            }
            return new String(in.readAllBytes(), StandardCharsets.UTF_8);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }
}
