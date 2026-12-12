package com.backend.invest.operation.adapter.in.web;

import com.backend.invest.operation.adapter.in.web.dto.OperationResponse;
import com.backend.invest.operation.adapter.in.web.dto.OperationSummaryResponse;
import com.backend.invest.operation.domain.port.in.OperationQueryUseCase;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/operations")
public class OperationQueryController {

  private final OperationQueryUseCase operationQuery;

  public OperationQueryController(OperationQueryUseCase operationQuery) {
    this.operationQuery = operationQuery;
  }

  @GetMapping("/{id}")
  public ResponseEntity<OperationResponse> get(@AuthenticationPrincipal String userId,
      @PathVariable String id) {
    return operationQuery.findByIdAndUserId(id, userId).map(OperationResponse::from)
        .map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
  }

  @GetMapping
  public ResponseEntity<List<OperationSummaryResponse>> list(
      @AuthenticationPrincipal String userId) {
    List<OperationSummaryResponse> body =
        operationQuery.findByUserId(userId).stream().map(OperationSummaryResponse::from).toList();
    return ResponseEntity.ok(body);
  }
}
