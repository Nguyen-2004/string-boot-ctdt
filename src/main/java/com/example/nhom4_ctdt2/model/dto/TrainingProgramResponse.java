package com.example.nhom4_ctdt2.model.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

public record TrainingProgramResponse(
        UUID id,
        String code,
        String name,
        String nameEn,
        String degreeLevel,
        String educationType,
        BigDecimal totalCredits,
        BigDecimal requiredCredits,
        BigDecimal electiveCredits,
        BigDecimal internshipCredits,
        BigDecimal thesisCredits,
        LocalDate admissionYear,
        BigDecimal durationYears,
        BigDecimal maxDurationYears,
        LocalDate effectiveDate,
        LocalDate expiryDate,
        String description,
        String objectives,
        String learningOutcomes,
        String version,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        UUID createdBy,
        UUID updatedBy,
        LocalDateTime deletedAt,
        UUID deletedBy,
        Boolean isActive,
        ReferenceDto major,
        ReferenceDto department
) {
}
