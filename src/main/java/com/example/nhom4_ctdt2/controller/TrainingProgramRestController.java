package com.example.nhom4_ctdt2.controller;

import com.example.nhom4_ctdt2.model.dto.TrainingProgramRequest;
import com.example.nhom4_ctdt2.model.dto.TrainingProgramResponse;
import com.example.nhom4_ctdt2.service.TrainingProgramService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/training-programs")
public class TrainingProgramRestController {

    private final TrainingProgramService trainingProgramService;

    public TrainingProgramRestController(TrainingProgramService trainingProgramService) {
        this.trainingProgramService = trainingProgramService;
    }

    @GetMapping
    public List<TrainingProgramResponse> findAll() {
        return trainingProgramService.findAll();
    }

    @GetMapping("/{id}")
    public TrainingProgramResponse findById(@PathVariable UUID id) {
        return trainingProgramService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TrainingProgramResponse create(@Valid @RequestBody TrainingProgramRequest request) {
        return trainingProgramService.create(request);
    }

    @PutMapping("/{id}")
    public TrainingProgramResponse update(@PathVariable UUID id, @Valid @RequestBody TrainingProgramRequest request) {
        return trainingProgramService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable UUID id) {
        trainingProgramService.delete(id);
    }
}
