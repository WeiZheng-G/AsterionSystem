package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.ProjectInsertResponse;
import com.example.demo.DTO.ProjectResponse;
import com.example.demo.service.ProjectService;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin("http://localhost:5173")
public class ProjectController {
    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @PostMapping
    public ProjectInsertResponse insertProject(@RequestBody ProjectResponse request ) {
        return projectService.insertProjects(request.id(), request.projectname());
    }

    @GetMapping
    public List<ProjectResponse> getProjects(@RequestParam("userId") Long userId) {
        return projectService.getProjects(userId);
    }
}
