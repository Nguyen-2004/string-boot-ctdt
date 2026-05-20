package com.example.nhom4_ctdt2.model.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

public record SemesterResponse(
        UUID id,
        String code,
        String name,
        UUID schoolYearId,
        String schoolYearName,
        LocalDate startDate,
        LocalDate endDate,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        UUID createdBy,
        UUID updatedBy,
        LocalDateTime deletedAt,
        UUID deletedBy,
        Boolean isActive
) {
}
