package com.example.demo.service;

import java.util.Optional;

import com.example.demo.DTO.LoginResponse;
import com.example.demo.DTO.SignupResponse;
import com.example.demo.repository.UserRepository;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

@Service
public class LoginService {

    private final UserRepository userRepository;

    public LoginService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public LoginResponse login(String username, String password) {

        Optional<LoginResponse> result = userRepository.findByUsername(username, password);

        return result.orElse(new LoginResponse("NG", 0, null));
    }

    public SignupResponse signup(String username, String password) {
        try {
            int result = userRepository.insertUser(username, password);
            return new SignupResponse(result);
        } catch (DuplicateKeyException e) {
            return new SignupResponse(0);
        }
    }
}