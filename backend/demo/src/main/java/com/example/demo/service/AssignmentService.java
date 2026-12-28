package com.example.demo.service;

import java.util.List;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

import com.example.demo.DTO.AssignmentInsertResponse;
import com.example.demo.DTO.AssignmentResponse;
import com.example.demo.repository.AssignmentRepository;

@Service
public class AssignmentService {
    private final AssignmentRepository assignmentRepository;

    public AssignmentService(AssignmentRepository assignmentRepository) {
        this.assignmentRepository = assignmentRepository;
    }

    public AssignmentInsertResponse insertAssignments(Long userId, String assignmentname) {

        try {
            int result = assignmentRepository.insertAssignment(userId, assignmentname);
            return new AssignmentInsertResponse(result);
        } catch (DuplicateKeyException e) {
            return new AssignmentInsertResponse(0);
        }
    }

    public List<AssignmentResponse> getAssignments(Long userId) {
        return assignmentRepository.findByUserId(userId);
    }
}