package com.example.nhom4_ctdt2.repository;

import com.example.nhom4_ctdt2.model.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DepartmentRepository extends JpaRepository<Department, UUID> {
}
