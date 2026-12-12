package com.backend.invest.email.domain;

public record EmailContent(
  String preheader,
  String title,
  String greeting,
  String message,
  String code,
  String expiration,
  String notice
) {}
