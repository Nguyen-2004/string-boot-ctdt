package com.example.nhom4_ctdt2.repository;

import com.example.nhom4_ctdt2.model.entity.TrainingProgramCourse;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TrainingProgramCourseRepository extends JpaRepository<TrainingProgramCourse, UUID> {

    @Override
    @EntityGraph(attributePaths = {"trainingProgram", "course", "prerequisiteCourse"})
    List<TrainingProgramCourse> findAll();

    @Override
    @EntityGraph(attributePaths = {"trainingProgram", "course", "prerequisiteCourse"})
    Optional<TrainingProgramCourse> findById(UUID id);
}
