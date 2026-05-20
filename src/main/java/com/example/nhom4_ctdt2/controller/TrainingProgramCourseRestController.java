package com.example.nhom4_ctdt2.controller;

import com.example.nhom4_ctdt2.model.dto.TrainingProgramCourseRequest;
import com.example.nhom4_ctdt2.model.dto.TrainingProgramCourseResponse;
import com.example.nhom4_ctdt2.service.TrainingProgramCourseService;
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
@RequestMapping("/api/training-program-courses")
public class TrainingProgramCourseRestController {

    private final TrainingProgramCourseService trainingProgramCourseService;

    public TrainingProgramCourseRestController(TrainingProgramCourseService trainingProgramCourseService) {
        this.trainingProgramCourseService = trainingProgramCourseService;
    }

    @GetMapping
    public List<TrainingProgramCourseResponse> findAll() {
        return trainingProgramCourseService.findAll();
    }

    @GetMapping("/{id}")
    public TrainingProgramCourseResponse findById(@PathVariable UUID id) {
        return trainingProgramCourseService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TrainingProgramCourseResponse create(@Valid @RequestBody TrainingProgramCourseRequest request) {
        return trainingProgramCourseService.create(request);
    }

    @PutMapping("/{id}")
    public TrainingProgramCourseResponse update(@PathVariable UUID id, @Valid @RequestBody TrainingProgramCourseRequest request) {
        return trainingProgramCourseService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable UUID id) {
        trainingProgramCourseService.delete(id);
    }
}
