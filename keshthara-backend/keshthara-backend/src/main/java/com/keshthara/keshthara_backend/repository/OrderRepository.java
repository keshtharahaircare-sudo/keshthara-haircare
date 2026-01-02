package com.keshthara.keshthara_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.keshthara.keshthara_backend.model.OrderEntity;

public interface OrderRepository extends JpaRepository<OrderEntity, Integer> {
    List<OrderEntity> findByUserId(Integer userId);
}
