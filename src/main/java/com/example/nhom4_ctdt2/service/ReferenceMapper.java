package com.example.nhom4_ctdt2.service;

import com.example.nhom4_ctdt2.model.dto.ReferenceDto;
import com.example.nhom4_ctdt2.model.entity.Course;
import com.example.nhom4_ctdt2.model.entity.Department;
import com.example.nhom4_ctdt2.model.entity.Major;
import com.example.nhom4_ctdt2.model.entity.TrainingProgram;
import org.springframework.stereotype.Component;

@Component
public class ReferenceMapper {

    public ReferenceDto toReference(Department department) {
        return department == null ? null : new ReferenceDto(department.getId(), department.getCode(), department.getName());
    }

    public ReferenceDto toReference(Major major) {
        return major == null ? null : new ReferenceDto(major.getId(), major.getCode(), major.getName());
    }

    public ReferenceDto toReference(Course course) {
        return course == null ? null : new ReferenceDto(course.getId(), course.getCode(), course.getName());
    }

    public ReferenceDto toReference(TrainingProgram trainingProgram) {
        return trainingProgram == null
                ? null
                : new ReferenceDto(trainingProgram.getId(), trainingProgram.getCode(), trainingProgram.getName());
    }
}
