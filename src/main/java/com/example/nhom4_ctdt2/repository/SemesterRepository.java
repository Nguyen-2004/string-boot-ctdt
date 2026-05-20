package com.example.nhom4_ctdt2.repository;

import com.example.nhom4_ctdt2.model.entity.Semester;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface SemesterRepository extends JpaRepository<Semester, UUID> {
}
