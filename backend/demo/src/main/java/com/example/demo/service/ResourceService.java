package com.example.demo.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.UUID;

import org.springframework.core.io.FileSystemResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.DTO.ResourceDownloadData;
import com.example.demo.DTO.ResourceResponse;
import com.example.demo.repository.ResourceRepository;

@Service
public class ResourceService {
    private final ResourceRepository resourceRepository;

    public ResourceService(ResourceRepository resourceRepository) {
        this.resourceRepository = resourceRepository;
    }

    public ResourceResponse upload(MultipartFile file, Long userId) throws IOException {

        if (file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }

        String fileName = Path.of(file.getOriginalFilename())
                .getFileName()
                .toString();

        Path uploadDir = Path.of("uploads");
        Files.createDirectories(uploadDir);

        String storedName = UUID.randomUUID().toString();
        Path filePath = uploadDir.resolve(storedName);

        IO.println("Upload directory: " + uploadDir);
        IO.println("Saving file to: " + filePath);

        Files.copy(file.getInputStream(), filePath);

        Long id = resourceRepository.save(
                userId,
                fileName,
                file.getSize(),
                filePath.toString());

        return new ResourceResponse(id, fileName, file.getSize());
    }

    public List<ResourceResponse> getResources(Long userId) {
        return resourceRepository.findByUserId(userId);
    }

    public ResponseEntity<org.springframework.core.io.Resource> download(
            Long id, Long userId) {

        ResourceDownloadData data = resourceRepository.findById(id, userId);

        Path filePath = Path.of(data.storagePath());

        if (!Files.isRegularFile(filePath)) {
            throw new IllegalArgumentException("File does not exist");
        }

        FileSystemResource fileResource = new FileSystemResource(filePath);

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + data.fileName() + "\"")
                .contentLength(data.size())
                .body(fileResource);
    }
}
