package com.example.demo.service;

import java.util.List;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

import com.example.demo.DTO.RecordInsertResponse;
import com.example.demo.DTO.RecordResponse;
import com.example.demo.repository.RecordRepository;

@Service
public class RecordService {
    private final RecordRepository recordRepository;

    public RecordService(RecordRepository recordRepository) {
        this.recordRepository = recordRepository;
    }

    public RecordInsertResponse insertRecords(Long userId, String recordname) {

        try {
            int result = recordRepository.insertRecord(userId, recordname);
            return new RecordInsertResponse(result);
        } catch (DuplicateKeyException e) {
            return new RecordInsertResponse(0);
        }
    }

    public List<RecordResponse> getRecords(Long userId) {
        return recordRepository.findByUserId(userId);
    }
}