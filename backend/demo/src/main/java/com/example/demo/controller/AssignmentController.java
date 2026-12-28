package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.AssignmentInsertResponse;
import com.example.demo.DTO.AssignmentResponse;
import com.example.demo.service.AssignmentService;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin("http://localhost:5173")
public class AssignmentController {
    private final AssignmentService assignmentService;

    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @PostMapping
    public AssignmentInsertResponse insertAssignment(@RequestBody AssignmentResponse request ) {
        return assignmentService.insertAssignments(request.id(), request.assignmentname());
    }

    @GetMapping
    public List<AssignmentResponse> getAssignments(@RequestParam("userId") Long userId) {
        return assignmentService.getAssignments(userId);
    }
}
