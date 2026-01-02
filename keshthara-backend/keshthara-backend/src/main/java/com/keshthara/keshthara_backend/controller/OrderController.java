package com.keshthara.keshthara_backend.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;

import com.keshthara.keshthara_backend.model.OrderEntity;
import com.keshthara.keshthara_backend.model.OrderItem;
import com.keshthara.keshthara_backend.service.OrderService;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // PLACE ORDER
    @PostMapping("/place")
    public OrderEntity placeOrder(@RequestBody OrderEntity order) {
        return orderService.placeOrder(order);
    }

    // USER ORDERS
    @GetMapping("/user/{userId}")
    public List<OrderEntity> getUserOrders(@PathVariable Integer userId) {
        return orderService.getOrdersByUser(userId);
    }

    // ORDER ITEMS
    @GetMapping("/{orderId}/items")
    public List<OrderItem> getOrderItems(@PathVariable Integer orderId) {
        return orderService.getOrderItems(orderId);
    }
}


