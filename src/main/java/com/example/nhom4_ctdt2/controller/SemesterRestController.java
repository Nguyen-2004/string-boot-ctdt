package com.example.nhom4_ctdt2.controller;

import com.example.nhom4_ctdt2.model.dto.SemesterResponse;
import com.example.nhom4_ctdt2.service.SemesterService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/semesters")
public class SemesterRestController {

    private final SemesterService semesterService;

    public SemesterRestController(SemesterService semesterService) {
        this.semesterService = semesterService;
    }

    @GetMapping
    public List<SemesterResponse> findAll() {
        return semesterService.findAll();
    }

    @GetMapping("/{id}")
    public SemesterResponse findById(@PathVariable UUID id) {
        return semesterService.findById(id);
    }
}
