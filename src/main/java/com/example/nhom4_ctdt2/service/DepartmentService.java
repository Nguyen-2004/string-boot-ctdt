package com.example.nhom4_ctdt2.service;

import com.example.nhom4_ctdt2.exception.ResourceNotFoundException;
import com.example.nhom4_ctdt2.model.dto.DepartmentRequest;
import com.example.nhom4_ctdt2.model.dto.DepartmentResponse;
import com.example.nhom4_ctdt2.model.entity.Department;
import com.example.nhom4_ctdt2.repository.DepartmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @Transactional(readOnly = true)
    public List<DepartmentResponse> findAll() {
        return departmentRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public DepartmentResponse findById(UUID id) {
        return toResponse(getDepartment(id));
    }

    public DepartmentResponse create(DepartmentRequest request) {
        Department entity = new Department();
        entity.setId(UUID.randomUUID());
        mapRequest(entity, request);
        return toResponse(departmentRepository.save(entity));
    }

    public DepartmentResponse update(UUID id, DepartmentRequest request) {
        Department entity = getDepartment(id);
        mapRequest(entity, request);
        return toResponse(departmentRepository.save(entity));
    }

    public void delete(UUID id) {
        departmentRepository.delete(getDepartment(id));
    }

    public Department getDepartment(UUID id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found: " + id));
    }

    public DepartmentResponse toResponse(Department entity) {
        return new DepartmentResponse(
                entity.getId(),
                entity.getCode(),
                entity.getName(),
                entity.getDescription(),
                entity.getEstablishedDate(),
                entity.getCreatedAt(),
                entity.getUpdatedAt(),
                entity.getCreatedBy(),
                entity.getUpdatedBy(),
                entity.getDeletedAt(),
                entity.getDeletedBy(),
                entity.getIsActive()
        );
    }

    private void mapRequest(Department entity, DepartmentRequest request) {
        entity.setCode(request.getCode());
        entity.setName(request.getName());
        entity.setDescription(request.getDescription());
        entity.setEstablishedDate(request.getEstablishedDate());
        entity.setCreatedAt(request.getCreatedAt());
        entity.setUpdatedAt(request.getUpdatedAt());
        entity.setCreatedBy(request.getCreatedBy());
        entity.setUpdatedBy(request.getUpdatedBy());
        entity.setDeletedAt(request.getDeletedAt());
        entity.setDeletedBy(request.getDeletedBy());
        entity.setIsActive(request.getIsActive());
    }
}
