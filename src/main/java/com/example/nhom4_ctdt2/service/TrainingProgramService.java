package com.example.nhom4_ctdt2.service;

import com.example.nhom4_ctdt2.exception.ResourceNotFoundException;
import com.example.nhom4_ctdt2.model.dto.TrainingProgramRequest;
import com.example.nhom4_ctdt2.model.dto.TrainingProgramResponse;
import com.example.nhom4_ctdt2.model.entity.TrainingProgram;
import com.example.nhom4_ctdt2.repository.TrainingProgramRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class TrainingProgramService {

    private final TrainingProgramRepository trainingProgramRepository;
    private final MajorService majorService;
    private final DepartmentService departmentService;
    private final ReferenceMapper referenceMapper;

    public TrainingProgramService(
            TrainingProgramRepository trainingProgramRepository,
            MajorService majorService,
            DepartmentService departmentService,
            ReferenceMapper referenceMapper
    ) {
        this.trainingProgramRepository = trainingProgramRepository;
        this.majorService = majorService;
        this.departmentService = departmentService;
        this.referenceMapper = referenceMapper;
    }

    @Transactional(readOnly = true)
    public List<TrainingProgramResponse> findAll() {
        return trainingProgramRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public TrainingProgramResponse findById(UUID id) {
        return toResponse(getTrainingProgram(id));
    }

    public TrainingProgramResponse create(TrainingProgramRequest request) {
        TrainingProgram entity = new TrainingProgram();
        entity.setId(UUID.randomUUID());
        mapRequest(entity, request);
        return toResponse(trainingProgramRepository.save(entity));
    }

    public TrainingProgramResponse update(UUID id, TrainingProgramRequest request) {
        TrainingProgram entity = getTrainingProgram(id);
        mapRequest(entity, request);
        return toResponse(trainingProgramRepository.save(entity));
    }

    public void delete(UUID id) {
        trainingProgramRepository.delete(getTrainingProgram(id));
    }

    public TrainingProgram getTrainingProgram(UUID id) {
        return trainingProgramRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Training program not found: " + id));
    }

    private TrainingProgramResponse toResponse(TrainingProgram entity) {
        return new TrainingProgramResponse(
                entity.getId(),
                entity.getCode(),
                entity.getName(),
                entity.getNameEn(),
                entity.getDegreeLevel(),
                entity.getEducationType(),
                entity.getTotalCredits(),
                entity.getRequiredCredits(),
                entity.getElectiveCredits(),
                entity.getInternshipCredits(),
                entity.getThesisCredits(),
                entity.getAdmissionYear(),
                entity.getDurationYears(),
                entity.getMaxDurationYears(),
                entity.getEffectiveDate(),
                entity.getExpiryDate(),
                entity.getDescription(),
                entity.getObjectives(),
                entity.getLearningOutcomes(),
                entity.getVersion(),
                entity.getStatus(),
                entity.getCreatedAt(),
                entity.getUpdatedAt(),
                entity.getCreatedBy(),
                entity.getUpdatedBy(),
                entity.getDeletedAt(),
                entity.getDeletedBy(),
                entity.getIsActive(),
                referenceMapper.toReference(entity.getMajor()),
                referenceMapper.toReference(entity.getDepartment())
        );
    }

    private void mapRequest(TrainingProgram entity, TrainingProgramRequest request) {
        entity.setCode(request.getCode());
        entity.setName(request.getName());
        entity.setNameEn(request.getNameEn());
        entity.setMajor(majorService.getMajor(request.getMajorId()));
        entity.setDepartment(departmentService.getDepartment(request.getDepartmentId()));
        entity.setDegreeLevel(request.getDegreeLevel());
        entity.setEducationType(request.getEducationType());
        entity.setTotalCredits(request.getTotalCredits());
        entity.setRequiredCredits(request.getRequiredCredits());
        entity.setElectiveCredits(request.getElectiveCredits());
        entity.setInternshipCredits(request.getInternshipCredits());
        entity.setThesisCredits(request.getThesisCredits());
        entity.setAdmissionYear(request.getAdmissionYear());
        entity.setDurationYears(request.getDurationYears());
        entity.setMaxDurationYears(request.getMaxDurationYears());
        entity.setEffectiveDate(request.getEffectiveDate());
        entity.setExpiryDate(request.getExpiryDate());
        entity.setDescription(request.getDescription());
        entity.setObjectives(request.getObjectives());
        entity.setLearningOutcomes(request.getLearningOutcomes());
        entity.setVersion(request.getVersion());
        entity.setStatus(request.getStatus());
        entity.setCreatedAt(request.getCreatedAt());
        entity.setUpdatedAt(request.getUpdatedAt());
        entity.setCreatedBy(request.getCreatedBy());
        entity.setUpdatedBy(request.getUpdatedBy());
        entity.setDeletedAt(request.getDeletedAt());
        entity.setDeletedBy(request.getDeletedBy());
        entity.setIsActive(request.getIsActive());
    }
}
