package com.example.demo.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.LoginRequest;
import com.example.demo.DTO.SignupResponse;
import com.example.demo.service.LoginService;

@RestController
@RequestMapping("api/signup")
@CrossOrigin("http://localhost:5173")
public class SignUpController {
    private final LoginService loginService;

    public SignUpController(LoginService longinService) {
        this.loginService = longinService;
    }

    @PostMapping
    public SignupResponse signup(@RequestBody LoginRequest request) {

        return loginService.signup(request.username(), request.password());
    }
}
