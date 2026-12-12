package com.backend.invest.operation.adapter.out.persistence;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface OperationJpaSpringRepository extends JpaRepository<OperationJpaEntity, String> {
  Optional<OperationJpaEntity> findByIdAndUserId(String id, String userId);

  List<OperationJpaEntity> findByUserId(String userId);
}
