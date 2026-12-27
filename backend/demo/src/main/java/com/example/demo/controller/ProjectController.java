package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.ResourceResponse;
import com.example.demo.service.ResourceService;

@RestController
@RequestMapping("/api/project")
@CrossOrigin("http://localhost:5173")
public class ProjectController {
    // private final ProjectService ProjecService;

    // public ProjecController(ProjecService ProjecService) {
    //     this.ProjecService = ProjecService;
    // }

    // @GetMapping
    // public List<ProjectResponse> getResources(@RequestParam("userId") Long userId) {
    //     return resourceService.getResources(userId);
    // }
}
