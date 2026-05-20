package com.example.nhom4_ctdt2.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {

    @GetMapping("/departments")
    public String departments() {
        return "departments/index";
    }

    @GetMapping("/majors")
    public String majors() {
        return "majors/index";
    }

    @GetMapping("/courses")
    public String courses() {
        return "courses/index";
    }

    @GetMapping("/training-programs")
    public String trainingPrograms() {
        return "training_programs/index";
    }

    @GetMapping("/training-program-courses")
    public String trainingProgramCourses() {
        return "training_program_courses/index";
    }
}
