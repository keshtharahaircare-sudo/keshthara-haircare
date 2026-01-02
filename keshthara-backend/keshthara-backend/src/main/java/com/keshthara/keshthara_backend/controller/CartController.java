package com.keshthara.keshthara_backend.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.keshthara.keshthara_backend.model.CartItem;
import com.keshthara.keshthara_backend.service.CartService;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @PostMapping("/add")
    public CartItem addToCart(@RequestBody CartItem item) {
        return cartService.addToCart(item);
    }

    @GetMapping("/{userId}")
    public List<CartItem> getCart(@PathVariable Integer userId) {
        return cartService.getCartItems(userId);
    }

    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable Integer id) {
        cartService.removeItem(id);
    }
}
