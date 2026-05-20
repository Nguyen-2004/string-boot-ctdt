document.addEventListener("DOMContentLoaded", async () => {
    try {
        const stats = await apiRequest("/api/dashboard/stats");
        document.getElementById("departmentsCount").textContent = stats.departments;
        document.getElementById("majorsCount").textContent = stats.majors;
        document.getElementById("coursesCount").textContent = stats.courses;
        document.getElementById("programCoursesCount").textContent = stats.trainingProgramCourses;
    } catch (error) {
        showToast(error.message, "danger");
    }
});
