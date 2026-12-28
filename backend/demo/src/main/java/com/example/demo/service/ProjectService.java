package com.example.demo.service;

import java.util.List;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

import com.example.demo.DTO.ProjectInsertResponse;
import com.example.demo.DTO.ProjectResponse;
import com.example.demo.repository.ProjectRepository;

@Service
public class ProjectService {
    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public ProjectInsertResponse insertProjects(Long userId, String projectname) {

        try {
            int result = projectRepository.insertProject(userId, projectname);
            return new ProjectInsertResponse(result);
        } catch (DuplicateKeyException e) {
            return new ProjectInsertResponse(0);
        }
    }

    public List<ProjectResponse> getProjects(Long userId) {
        return projectRepository.findByUserId(userId);
    }
}