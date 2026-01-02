package com.keshthara.keshthara_backend.service;

import java.util.List;
import org.springframework.stereotype.Service;

import com.keshthara.keshthara_backend.model.CartItem;
import com.keshthara.keshthara_backend.model.OrderEntity;
import com.keshthara.keshthara_backend.model.OrderItem;
import com.keshthara.keshthara_backend.repository.CartRepository;
import com.keshthara.keshthara_backend.repository.OrderItemRepository;
import com.keshthara.keshthara_backend.repository.OrderRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final OrderItemRepository orderItemRepository;

    public OrderService(OrderRepository orderRepository,
                        CartRepository cartRepository,
                        OrderItemRepository orderItemRepository) {

        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.orderItemRepository = orderItemRepository;
    }

    // PLACE ORDER
    public OrderEntity placeOrder(OrderEntity order) {

        OrderEntity savedOrder = orderRepository.save(order);

        List<CartItem> cartItems =
                cartRepository.findByUserId(order.getUserId());

        for (CartItem cartItem : cartItems) {

            OrderItem item = new OrderItem();
            item.setOrderId(savedOrder.getId());
            item.setProductId(cartItem.getProductId());
            item.setQuantity(cartItem.getQuantity());
            item.setPrice(100.0); // temp price

            orderItemRepository.save(item);
        }

        cartRepository.deleteAll(cartItems);

        return savedOrder;
    }

    // USER ORDERS
    public List<OrderEntity> getOrdersByUser(Integer userId) {
        return orderRepository.findByUserId(userId);
    }

    // ⭐ THIS METHOD IS THE IMPORTANT FIX
    public List<OrderItem> getOrderItems(Integer orderId) {
        return orderItemRepository.findByOrderId(orderId);
    }
}
