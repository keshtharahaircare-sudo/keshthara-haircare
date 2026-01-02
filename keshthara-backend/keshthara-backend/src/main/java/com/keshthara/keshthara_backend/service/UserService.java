package com.keshthara.keshthara_backend.service;

import org.springframework.stereotype.Service;

import com.keshthara.keshthara_backend.model.User;
import com.keshthara.keshthara_backend.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // REGISTER
    public User registerUser(User user) {
        return userRepository.save(user);
    }

    // LOGIN
    public User login(String email, String password) {

        User existingUser = userRepository.findByEmail(email);

        // Email not found
        if (existingUser == null) {
            return null;
        }

        // Password mismatch
        if (!existingUser.getPassword().equals(password)) {
            return null;
        }

        // Success
        return existingUser;
    }
}
