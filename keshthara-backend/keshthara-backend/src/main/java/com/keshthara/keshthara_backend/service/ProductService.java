package com.keshthara.keshthara_backend.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.keshthara.keshthara_backend.model.Product;
import com.keshthara.keshthara_backend.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product addProduct(Product product) {
        return productRepository.save(product);
    }
}
