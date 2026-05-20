package com.example.nhom4_ctdt2.model.dto;

public record DashboardStatsResponse(
        long departments,
        long majors,
        long courses,
        long trainingPrograms,
        long trainingProgramCourses
) {
}
