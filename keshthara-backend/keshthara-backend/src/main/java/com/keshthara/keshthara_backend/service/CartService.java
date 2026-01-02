package com.keshthara.keshthara_backend.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.keshthara.keshthara_backend.model.CartItem;
import com.keshthara.keshthara_backend.repository.CartRepository;

@Service
public class CartService {

    private final CartRepository cartRepository;

    public CartService(CartRepository cartRepository) {
        this.cartRepository = cartRepository;
    }

    public CartItem addToCart(CartItem item) {
        return cartRepository.save(item);
    }

    public List<CartItem> getCartItems(Integer userId) {
        return cartRepository.findByUserId(userId);
    }

    public void removeItem(Integer id) {
        cartRepository.deleteById(id);
    }
}
