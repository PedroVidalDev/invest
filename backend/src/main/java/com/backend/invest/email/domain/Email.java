package com.backend.invest.email.domain;

public class Email {
  private EmailType type;
  private String code;
  private String to;
  private String name;
  private long expiresInMinutes;

  public Email(EmailType type, String code, String to, String name, long expiresInMinutes){
    this.type = type;
    this.code = code;
    this.to = to;
    this.name = name;
    this.expiresInMinutes = expiresInMinutes;
  }

  public EmailType getType() {
    return this.type;
  }

  public String getCode() {
    return this.code;
  }

  public String getTo() {
    return this.to;
  }

  public String getName() {
    return this.name;
  }

  public long getExpiresInMinutes() {
    return this.expiresInMinutes;
  }
}
