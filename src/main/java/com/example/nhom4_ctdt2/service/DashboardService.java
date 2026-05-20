package com.example.nhom4_ctdt2.service;

import com.example.nhom4_ctdt2.model.dto.DashboardStatsResponse;
import com.example.nhom4_ctdt2.repository.CourseRepository;
import com.example.nhom4_ctdt2.repository.DepartmentRepository;
import com.example.nhom4_ctdt2.repository.MajorRepository;
import com.example.nhom4_ctdt2.repository.TrainingProgramCourseRepository;
import com.example.nhom4_ctdt2.repository.TrainingProgramRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class DashboardService {

    private final DepartmentRepository departmentRepository;
    private final MajorRepository majorRepository;
    private final CourseRepository courseRepository;
    private final TrainingProgramRepository trainingProgramRepository;
    private final TrainingProgramCourseRepository trainingProgramCourseRepository;

    public DashboardService(
            DepartmentRepository departmentRepository,
            MajorRepository majorRepository,
            CourseRepository courseRepository,
            TrainingProgramRepository trainingProgramRepository,
            TrainingProgramCourseRepository trainingProgramCourseRepository
    ) {
        this.departmentRepository = departmentRepository;
        this.majorRepository = majorRepository;
        this.courseRepository = courseRepository;
        this.trainingProgramRepository = trainingProgramRepository;
        this.trainingProgramCourseRepository = trainingProgramCourseRepository;
    }

    public DashboardStatsResponse getStats() {
        return new DashboardStatsResponse(
                departmentRepository.count(),
                majorRepository.count(),
                courseRepository.count(),
                trainingProgramRepository.count(),
                trainingProgramCourseRepository.count()
        );
    }
}
