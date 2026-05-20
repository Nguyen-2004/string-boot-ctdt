package com.example.nhom4_ctdt2.model.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record TrainingProgramCourseResponse(
        UUID id,
        String courseCode,
        String courseName,
        UUID semesterId,
        String semesterCode,
        String academicYear,
        Boolean isRequired,
        String groupCode,
        BigDecimal credits,
        Boolean isPrerequisiteRequired,
        String note,
        Integer sortOrder,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        UUID createdBy,
        UUID updatedBy,
        LocalDateTime deletedAt,
        UUID deletedBy,
        Boolean isActive,
        ReferenceDto trainingProgram,
        ReferenceDto course,
        ReferenceDto prerequisiteCourse
) {
}
