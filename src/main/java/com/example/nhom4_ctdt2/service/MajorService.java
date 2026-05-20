package com.example.nhom4_ctdt2.service;

import com.example.nhom4_ctdt2.exception.ResourceNotFoundException;
import com.example.nhom4_ctdt2.model.dto.MajorRequest;
import com.example.nhom4_ctdt2.model.dto.MajorResponse;
import com.example.nhom4_ctdt2.model.entity.Major;
import com.example.nhom4_ctdt2.repository.MajorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class MajorService {

    private final MajorRepository majorRepository;
    private final DepartmentService departmentService;
    private final ReferenceMapper referenceMapper;

    public MajorService(MajorRepository majorRepository, DepartmentService departmentService, ReferenceMapper referenceMapper) {
        this.majorRepository = majorRepository;
        this.departmentService = departmentService;
        this.referenceMapper = referenceMapper;
    }

    @Transactional(readOnly = true)
    public List<MajorResponse> findAll() {
        return majorRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public MajorResponse findById(UUID id) {
        return toResponse(getMajor(id));
    }

    public MajorResponse create(MajorRequest request) {
        Major entity = new Major();
        entity.setId(UUID.randomUUID());
        mapRequest(entity, request);
        return toResponse(majorRepository.save(entity));
    }

    public MajorResponse update(UUID id, MajorRequest request) {
        Major entity = getMajor(id);
        mapRequest(entity, request);
        return toResponse(majorRepository.save(entity));
    }

    public void delete(UUID id) {
        majorRepository.delete(getMajor(id));
    }

    public Major getMajor(UUID id) {
        return majorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Major not found: " + id));
    }

    private MajorResponse toResponse(Major entity) {
        return new MajorResponse(
                entity.getId(),
                entity.getCode(),
                entity.getName(),
                entity.getDescription(),
                entity.getEffectiveDate(),
                entity.getExpiryDate(),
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

    private void mapRequest(Major entity, MajorRequest request) {
        entity.setDepartment(departmentService.getDepartment(request.getDepartmentId()));
        entity.setCode(request.getCode());
        entity.setName(request.getName());
        entity.setDescription(request.getDescription());
        entity.setEffectiveDate(request.getEffectiveDate());
        entity.setExpiryDate(request.getExpiryDate());
        entity.setCreatedAt(request.getCreatedAt());
        entity.setUpdatedAt(request.getUpdatedAt());
        entity.setCreatedBy(request.getCreatedBy());
        entity.setUpdatedBy(request.getUpdatedBy());
        entity.setDeletedAt(request.getDeletedAt());
        entity.setDeletedBy(request.getDeletedBy());
        entity.setIsActive(request.getIsActive());
    }
}
