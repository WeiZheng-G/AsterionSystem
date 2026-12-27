package com.example.demo.controller;

import java.io.IOException;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.MediaType;

import com.example.demo.DTO.ResourceResponse;
import com.example.demo.service.ResourceService;

@RestController
@RequestMapping("/api/resources")
@CrossOrigin("http://localhost:5173")
public class ResourceController {
    private final ResourceService resourceService;

    public ResourceController(ResourceService resourceService) {
        this.resourceService = resourceService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResourceResponse upload(@RequestParam("file") MultipartFile file, @RequestParam("userId") Long userId)
            throws IOException {
        return resourceService.upload(file, userId);
    }
}
