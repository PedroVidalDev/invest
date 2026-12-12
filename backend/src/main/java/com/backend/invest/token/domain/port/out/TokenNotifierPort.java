package com.backend.invest.token.domain.port.out;

import com.backend.invest.token.domain.Token;

public interface TokenNotifierPort {
  void notify(Token token);
}
