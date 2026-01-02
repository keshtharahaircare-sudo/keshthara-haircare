package com.keshthara.keshthara_backend.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.keshthara.keshthara_backend.model.Product;
import com.keshthara.keshthara_backend.service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<Product> getProducts() {
        return productService.getAllProducts();
    }

    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        return productService.addProduct(product);
    }
}
