package com.keshthara.keshthara_backend.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.keshthara.keshthara_backend.model.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Integer> {

    List<OrderItem> findByOrderId(Integer orderId);
}
