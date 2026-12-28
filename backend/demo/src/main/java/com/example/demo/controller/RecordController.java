package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.RecordInsertResponse;
import com.example.demo.DTO.RecordResponse;
import com.example.demo.service.RecordService;

@RestController
@RequestMapping("/api/records")
@CrossOrigin("http://localhost:5173")
public class RecordController {
    private final RecordService recordService;

    public RecordController(RecordService recordService) {
        this.recordService = recordService;
    }

    @PostMapping
    public RecordInsertResponse insertRecord(@RequestBody RecordResponse request ) {
        return recordService.insertRecords(request.id(), request.recordname());
    }

    @GetMapping
    public List<RecordResponse> getRecords(@RequestParam("userId") Long userId) {
        return recordService.getRecords(userId);
    }
}
