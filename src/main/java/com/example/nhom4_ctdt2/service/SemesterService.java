package com.example.nhom4_ctdt2.service;

import com.example.nhom4_ctdt2.exception.ResourceNotFoundException;
import com.example.nhom4_ctdt2.model.dto.SemesterResponse;
import com.example.nhom4_ctdt2.model.entity.Semester;
import com.example.nhom4_ctdt2.repository.SemesterRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class SemesterService {

    private final SemesterRepository semesterRepository;

    public SemesterService(SemesterRepository semesterRepository) {
        this.semesterRepository = semesterRepository;
    }

    public List<SemesterResponse> findAll() {
        return semesterRepository.findAll().stream().map(this::toResponse).toList();
    }

    public SemesterResponse findById(UUID id) {
        return toResponse(semesterRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Semester not found: " + id)));
    }

    private SemesterResponse toResponse(Semester entity) {
        return new SemesterResponse(
                entity.getId(),
                entity.getCode(),
                entity.getName(),
                entity.getSchoolYearId(),
                entity.getSchoolYearName(),
                entity.getStartDate(),
                entity.getEndDate(),
                entity.getCreatedAt(),
                entity.getUpdatedAt(),
                entity.getCreatedBy(),
                entity.getUpdatedBy(),
                entity.getDeletedAt(),
                entity.getDeletedBy(),
                entity.getIsActive()
        );
    }
}
