package com.example.demo.DTO;

public record ResourceDownloadData(
        Long id,
        String fileName,
        Long size,
        String storagePath
) {}