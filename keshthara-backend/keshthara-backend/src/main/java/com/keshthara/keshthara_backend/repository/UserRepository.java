package com.keshthara.keshthara_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.keshthara.keshthara_backend.model.User;

public interface UserRepository extends JpaRepository<User, Integer> {

    // REGISTER & LOGIN ku
    User findByEmail(String email);
}
