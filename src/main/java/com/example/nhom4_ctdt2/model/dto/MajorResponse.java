package com.example.nhom4_ctdt2.model.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record MajorResponse(
        UUID id,
        String code,
        String name,
        String description,
        String effectiveDate,
        String expiryDate,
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
