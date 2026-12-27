package com.example.demo.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.LoginRequest;
import com.example.demo.DTO.LoginResponse;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("http://localhost:5173")
public class AuthController {
    @PostMapping
    public LoginResponse authenticatResponse(@RequestBody LoginRequest request) {
        if (request.username().equals("Wei")) {
            return new LoginResponse("OK", 123);
        } else {
            return new LoginResponse("NG", 123);
        }
    }
}
