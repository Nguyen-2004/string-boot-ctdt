package com.example.nhom4_ctdt2.service;

import com.example.nhom4_ctdt2.exception.ResourceNotFoundException;
import com.example.nhom4_ctdt2.model.dto.TrainingProgramCourseRequest;
import com.example.nhom4_ctdt2.model.dto.TrainingProgramCourseResponse;
import com.example.nhom4_ctdt2.model.entity.TrainingProgramCourse;
import com.example.nhom4_ctdt2.repository.TrainingProgramCourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class TrainingProgramCourseService {

    private final TrainingProgramCourseRepository trainingProgramCourseRepository;
    private final TrainingProgramService trainingProgramService;
    private final CourseService courseService;
    private final ReferenceMapper referenceMapper;

    public TrainingProgramCourseService(
            TrainingProgramCourseRepository trainingProgramCourseRepository,
            TrainingProgramService trainingProgramService,
            CourseService courseService,
            ReferenceMapper referenceMapper
    ) {
        this.trainingProgramCourseRepository = trainingProgramCourseRepository;
        this.trainingProgramService = trainingProgramService;
        this.courseService = courseService;
        this.referenceMapper = referenceMapper;
    }

    @Transactional(readOnly = true)
    public List<TrainingProgramCourseResponse> findAll() {
        return trainingProgramCourseRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public TrainingProgramCourseResponse findById(UUID id) {
        return toResponse(getTrainingProgramCourse(id));
    }

    public TrainingProgramCourseResponse create(TrainingProgramCourseRequest request) {
        TrainingProgramCourse entity = new TrainingProgramCourse();
        entity.setId(UUID.randomUUID());
        mapRequest(entity, request);
        return toResponse(trainingProgramCourseRepository.save(entity));
    }

    public TrainingProgramCourseResponse update(UUID id, TrainingProgramCourseRequest request) {
        TrainingProgramCourse entity = getTrainingProgramCourse(id);
        mapRequest(entity, request);
        return toResponse(trainingProgramCourseRepository.save(entity));
    }

    public void delete(UUID id) {
        trainingProgramCourseRepository.delete(getTrainingProgramCourse(id));
    }

    public TrainingProgramCourse getTrainingProgramCourse(UUID id) {
        return trainingProgramCourseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Training program course not found: " + id));
    }

    private TrainingProgramCourseResponse toResponse(TrainingProgramCourse entity) {
        return new TrainingProgramCourseResponse(
                entity.getId(),
                entity.getCourseCode(),
                entity.getCourseName(),
                entity.getSemesterId(),
                entity.getSemesterCode(),
                entity.getAcademicYear(),
                entity.getIsRequired(),
                entity.getGroupCode(),
                entity.getCredits(),
                entity.getIsPrerequisiteRequired(),
                entity.getNote(),
                entity.getSortOrder(),
                entity.getStatus(),
                entity.getCreatedAt(),
                entity.getUpdatedAt(),
                entity.getCreatedBy(),
                entity.getUpdatedBy(),
                entity.getDeletedAt(),
                entity.getDeletedBy(),
                entity.getIsActive(),
                referenceMapper.toReference(entity.getTrainingProgram()),
                referenceMapper.toReference(entity.getCourse()),
                referenceMapper.toReference(entity.getPrerequisiteCourse())
        );
    }

    private void mapRequest(TrainingProgramCourse entity, TrainingProgramCourseRequest request) {
        entity.setTrainingProgram(trainingProgramService.getTrainingProgram(request.getTrainingProgramId()));
        entity.setCourse(courseService.getCourse(request.getCourseId()));
        entity.setCourseCode(request.getCourseCode());
        entity.setCourseName(request.getCourseName());
        entity.setSemesterId(request.getSemesterId());
        entity.setSemesterCode(request.getSemesterCode());
        entity.setAcademicYear(request.getAcademicYear());
        entity.setIsRequired(request.getIsRequired());
        entity.setGroupCode(request.getGroupCode());
        entity.setCredits(request.getCredits());
        entity.setPrerequisiteCourse(request.getPrerequisiteCourseId() == null
                ? null
                : courseService.getCourse(request.getPrerequisiteCourseId()));
        entity.setIsPrerequisiteRequired(request.getIsPrerequisiteRequired());
        entity.setNote(request.getNote());
        entity.setSortOrder(request.getSortOrder());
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
