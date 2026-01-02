package com.keshthara.keshthara_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.keshthara.keshthara_backend.model.CartItem;

public interface CartRepository extends JpaRepository<CartItem, Integer> {
    List<CartItem> findByUserId(Integer userId);
}
