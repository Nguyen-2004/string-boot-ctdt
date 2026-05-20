package com.example.nhom4_ctdt2.model.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record CourseResponse(
        UUID id,
        String code,
        String name,
        String nameEn,
        BigDecimal credits,
        String courseType,
        BigDecimal theoryHours,
        BigDecimal practiceHours,
        BigDecimal selfStudyHours,
        BigDecimal internshipCredits,
        String description,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        UUID createdBy,
        UUID updatedBy,
        LocalDateTime deletedAt,
        UUID deletedBy,
        Boolean isActive,
        ReferenceDto department
) {
}
