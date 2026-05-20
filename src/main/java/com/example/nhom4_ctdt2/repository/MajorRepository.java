package com.example.nhom4_ctdt2.repository;

import com.example.nhom4_ctdt2.model.entity.Major;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface MajorRepository extends JpaRepository<Major, UUID> {

    @Override
    @EntityGraph(attributePaths = "department")
    List<Major> findAll();

    @Override
    @EntityGraph(attributePaths = "department")
    Optional<Major> findById(UUID id);
}
