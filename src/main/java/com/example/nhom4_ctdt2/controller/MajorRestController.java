package com.example.nhom4_ctdt2.controller;

import com.example.nhom4_ctdt2.model.dto.MajorRequest;
import com.example.nhom4_ctdt2.model.dto.MajorResponse;
import com.example.nhom4_ctdt2.service.MajorService;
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
@RequestMapping("/api/majors")
public class MajorRestController {

    private final MajorService majorService;

    public MajorRestController(MajorService majorService) {
        this.majorService = majorService;
    }

    @GetMapping
    public List<MajorResponse> findAll() {
        return majorService.findAll();
    }

    @GetMapping("/{id}")
    public MajorResponse findById(@PathVariable UUID id) {
        return majorService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MajorResponse create(@Valid @RequestBody MajorRequest request) {
        return majorService.create(request);
    }

    @PutMapping("/{id}")
    public MajorResponse update(@PathVariable UUID id, @Valid @RequestBody MajorRequest request) {
        return majorService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable UUID id) {
        majorService.delete(id);
    }
}
