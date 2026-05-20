package com.example.nhom4_ctdt2.service;

import com.example.nhom4_ctdt2.exception.ResourceNotFoundException;
import com.example.nhom4_ctdt2.model.dto.CourseRequest;
import com.example.nhom4_ctdt2.model.dto.CourseResponse;
import com.example.nhom4_ctdt2.model.entity.Course;
import com.example.nhom4_ctdt2.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class CourseService {

    private final CourseRepository courseRepository;
    private final DepartmentService departmentService;
    private final ReferenceMapper referenceMapper;

    public CourseService(CourseRepository courseRepository, DepartmentService departmentService, ReferenceMapper referenceMapper) {
        this.courseRepository = courseRepository;
        this.departmentService = departmentService;
        this.referenceMapper = referenceMapper;
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> findAll() {
        return courseRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public CourseResponse findById(UUID id) {
        return toResponse(getCourse(id));
    }

    public CourseResponse create(CourseRequest request) {
        Course entity = new Course();
        entity.setId(UUID.randomUUID());
        mapRequest(entity, request);
        return toResponse(courseRepository.save(entity));
    }

    public CourseResponse update(UUID id, CourseRequest request) {
        Course entity = getCourse(id);
        mapRequest(entity, request);
        return toResponse(courseRepository.save(entity));
    }

    public void delete(UUID id) {
        courseRepository.delete(getCourse(id));
    }

    public Course getCourse(UUID id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found: " + id));
    }

    public List<Course> findAllEntities() {
        return courseRepository.findAll();
    }

    private CourseResponse toResponse(Course entity) {
        return new CourseResponse(
                entity.getId(),
                entity.getCode(),
                entity.getName(),
                entity.getNameEn(),
                entity.getCredits(),
                entity.getCourseType(),
                entity.getTheoryHours(),
                entity.getPracticeHours(),
                entity.getSelfStudyHours(),
                entity.getInternshipCredits(),
                entity.getDescription(),
                entity.getCreatedAt(),
                entity.getUpdatedAt(),
                entity.getCreatedBy(),
                entity.getUpdatedBy(),
                entity.getDeletedAt(),
                entity.getDeletedBy(),
                entity.getIsActive(),
                referenceMapper.toReference(entity.getDepartment())
        );
    }

    private void mapRequest(Course entity, CourseRequest request) {
        entity.setDepartment(departmentService.getDepartment(request.getDepartmentId()));
        entity.setCode(request.getCode());
        entity.setName(request.getName());
        entity.setNameEn(request.getNameEn());
        entity.setCredits(request.getCredits());
        entity.setCourseType(request.getCourseType());
        entity.setTheoryHours(request.getTheoryHours());
        entity.setPracticeHours(request.getPracticeHours());
        entity.setSelfStudyHours(request.getSelfStudyHours());
        entity.setInternshipCredits(request.getInternshipCredits());
        entity.setDescription(request.getDescription());
        entity.setCreatedAt(request.getCreatedAt());
        entity.setUpdatedAt(request.getUpdatedAt());
        entity.setCreatedBy(request.getCreatedBy());
        entity.setUpdatedBy(request.getUpdatedBy());
        entity.setDeletedAt(request.getDeletedAt());
        entity.setDeletedBy(request.getDeletedBy());
        entity.setIsActive(request.getIsActive());
    }
}
