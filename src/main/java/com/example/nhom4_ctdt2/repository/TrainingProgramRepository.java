package com.example.nhom4_ctdt2.repository;

import com.example.nhom4_ctdt2.model.entity.TrainingProgram;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TrainingProgramRepository extends JpaRepository<TrainingProgram, UUID> {

    @Override
    @EntityGraph(attributePaths = {"major", "department"})
    List<TrainingProgram> findAll();

    @Override
    @EntityGraph(attributePaths = {"major", "department"})
    Optional<TrainingProgram> findById(UUID id);
}
