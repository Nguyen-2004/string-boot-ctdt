package com.example.nhom4_ctdt2.repository;

import com.example.nhom4_ctdt2.model.entity.Course;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CourseRepository extends JpaRepository<Course, UUID> {

    @Override
    @EntityGraph(attributePaths = "department")
    List<Course> findAll();

    @Override
    @EntityGraph(attributePaths = "department")
    Optional<Course> findById(UUID id);
}
