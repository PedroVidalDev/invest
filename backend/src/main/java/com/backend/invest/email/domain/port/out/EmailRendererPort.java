package com.backend.invest.email.domain.port.out;

import com.backend.invest.email.domain.EmailContent;

public interface EmailRendererPort {
  String renderHtml(EmailContent content);
}
