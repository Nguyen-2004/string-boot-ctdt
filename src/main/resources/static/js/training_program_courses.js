async function loadCourseOptions(selectId, selectedId = "", includeEmpty = false) {
    await loadReferenceOptions(selectId, "/api/courses", selectedId, includeEmpty);
}

async function loadTrainingProgramOptions(selectId, selectedId = "") {
    await loadReferenceOptions(selectId, "/api/training-programs", selectedId);
}

function syncSemesterDerivedFields() {
    const select = document.getElementById("tpcSemesterId");
    const option = select.options[select.selectedIndex];
    if (!option || !option.value) {
        return;
    }

    if (!document.getElementById("tpcAcademicYear").value) {
        document.getElementById("tpcAcademicYear").value = option.dataset.year || "";
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    const module = new CrudModule({
        apiUrl: "/api/training-program-courses",
        entityLabel: "Training Program Course",
        modalId: "trainingProgramCourseModal",
        modalTitleId: "trainingProgramCourseModalTitle",
        formId: "trainingProgramCourseForm",
        detailModalId: "trainingProgramCourseDetailModal",
        detailTitleId: "trainingProgramCourseDetailTitle",
        detailBodyId: "trainingProgramCourseDetailBody",
        tableBodyId: "trainingProgramCoursesTableBody",
        searchInputId: "trainingProgramCoursesSearch",
        filterId: "trainingProgramCoursesFilter",
        pageInfoId: "trainingProgramCoursesPageInfo",
        prevPageBtnId: "trainingProgramCoursesPrevPage",
        nextPageBtnId: "trainingProgramCoursesNextPage",
        openCreateBtnId: "openTrainingProgramCourseModalBtn",
        loadingOverlayId: "trainingProgramCoursesLoading",
        colspan: 9,
        populateSelects: async (item) => {
            await Promise.all([
                loadTrainingProgramOptions("tpcTrainingProgramId", item?.trainingProgram?.id),
                loadCourseOptions("tpcCourseId", item?.course?.id),
                loadCourseOptions("tpcPrerequisiteCourseId", item?.prerequisiteCourse?.id, true),
                loadSemesterOptions("tpcSemesterId", item?.semesterId, true)
            ]);
        },
        searchFields: (item) => [item.trainingProgram?.name, item.course?.name, item.courseCode, item.courseName, item.academicYear, item.groupCode],
        filterPredicate: (item, value) => String(item.isActive) === value,
        detailTitleSuffix: (item) => `${item.trainingProgram?.name || ""} / ${item.course?.name || item.courseName || ""}`,
        renderDetail: (item) => renderDetailGrid([
            {label: "ID", value: item.id, note: "Khóa chính duy nhất của bản ghi gán học phần vào chương trình."},
            {label: "Training Program", value: item.trainingProgram?.name, note: "Chương trình đào tạo chứa học phần này."},
            {label: "Training Program Code", value: item.trainingProgram?.code, note: "Mã chương trình đào tạo liên kết."},
            {label: "Course", value: item.course?.name || item.courseName, note: "Học phần được gán vào chương trình đào tạo."},
            {label: "Course Code", value: item.course?.code || item.courseCode, note: "Mã học phần snapshot tại thời điểm gán."},
            {label: "Course Name", value: item.courseName, note: "Tên học phần snapshot để lưu giữ lịch sử nếu tên gốc thay đổi."},
            {label: "Semester ID", value: item.semesterId, note: "Định danh học kỳ dùng để liên kết tới dữ liệu học kỳ."},
            {label: "Semester Code", value: item.semesterCode, note: "Mã học kỳ hiển thị nhanh trên giao diện và báo cáo."},
            {label: "Academic Year", value: item.academicYear, note: "Năm học áp dụng học phần trong chương trình."},
            {label: "Is Required", value: formatBooleanText(item.isRequired), note: "Cho biết học phần là bắt buộc hay tự chọn."},
            {label: "Group Code", value: item.groupCode, note: "Nhóm học phần hoặc cụm phân loại nội bộ trong chương trình."},
            {label: "Credits", value: item.credits, note: "Số tín chỉ áp dụng cho học phần trong chương trình."},
            {label: "Prerequisite Course", value: item.prerequisiteCourse?.name, note: "Học phần tiên quyết cần hoàn thành trước nếu có."},
            {label: "Prerequisite Required", value: formatBooleanText(item.isPrerequisiteRequired), note: "Xác định điều kiện tiên quyết có bắt buộc áp dụng hay không."},
            {label: "Note", value: item.note, note: "Ghi chú nghiệp vụ bổ sung cho học phần trong chương trình."},
            {label: "Sort Order", value: item.sortOrder, note: "Thứ tự hiển thị hoặc sắp xếp học phần trong chương trình."},
            {label: "Business Status", value: item.status, note: "Trạng thái nghiệp vụ của bản ghi gán học phần."},
            {label: "Is Active", value: formatBooleanText(item.isActive), note: "Cờ kỹ thuật cho biết bản ghi còn hoạt động trong hệ thống hay không."},
            {label: "Created At", value: formatDateTime(item.createdAt), note: "Thời điểm tạo dữ liệu."},
            {label: "Updated At", value: formatDateTime(item.updatedAt), note: "Thời điểm cập nhật gần nhất."}
        ]),
        renderRow: (item, index) => `
            <tr class="clickable-row" data-detail-id="${item.id}">
                <td>${index}</td>
                <td>${escapeHtml(item.trainingProgram?.name || "")}</td>
                <td>
                    <div class="fw-semibold">${escapeHtml(item.course?.name || item.courseName || "")}</div>
                    <div class="text-muted small">${escapeHtml(item.course?.code || item.courseCode || "")}</div>
                </td>
                <td>${escapeHtml(item.academicYear || "")}</td>
                <td>${escapeHtml(item.semesterCode || "")}</td>
                <td>${item.credits ?? ""}</td>
                <td>${item.isRequired ? '<span class="badge bg-primary">Required</span>' : '<span class="badge bg-warning text-dark">Optional</span>'}</td>
                <td>${formatBooleanBadge(item.isActive)}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-dark me-1" data-action="edit" data-id="${item.id}"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${item.id}" data-name="${escapeHtml(item.trainingProgram?.name || "")} / ${escapeHtml(item.course?.name || item.courseName || "")}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `,
        fillForm: (item) => {
            document.getElementById("tpcTrainingProgramId").value = item.trainingProgram?.id || "";
            document.getElementById("tpcCourseId").value = item.course?.id || "";
            document.getElementById("tpcCourseCode").value = item.courseCode || "";
            document.getElementById("tpcCourseName").value = item.courseName || "";
            document.getElementById("tpcSemesterId").value = item.semesterId || "";
            document.getElementById("tpcAcademicYear").value = item.academicYear || "";
            document.getElementById("tpcIsRequired").value = String(item.isRequired ?? true);
            document.getElementById("tpcGroupCode").value = item.groupCode || "";
            document.getElementById("tpcCredits").value = item.credits || "";
            document.getElementById("tpcPrerequisiteCourseId").value = item.prerequisiteCourse?.id || "";
            document.getElementById("tpcIsPrerequisiteRequired").value = item.isPrerequisiteRequired == null ? "" : String(item.isPrerequisiteRequired);
            document.getElementById("tpcNote").value = item.note || "";
            document.getElementById("tpcSortOrder").value = item.sortOrder || "";
            document.getElementById("tpcStatus").value = item.status || "";
            document.getElementById("tpcIsActive").value = String(item.isActive ?? true);
        },
        buildPayload: () => ({
            trainingProgramId: document.getElementById("tpcTrainingProgramId").value,
            courseId: document.getElementById("tpcCourseId").value,
            courseCode: document.getElementById("tpcCourseCode").value.trim() || null,
            courseName: document.getElementById("tpcCourseName").value.trim() || null,
            semesterId: uuidOrNull("tpcSemesterId"),
            semesterCode: document.getElementById("tpcSemesterId").selectedOptions[0]?.dataset.code || null,
            academicYear: document.getElementById("tpcAcademicYear").value.trim() || null,
            isRequired: document.getElementById("tpcIsRequired").value === "true",
            groupCode: document.getElementById("tpcGroupCode").value.trim() || null,
            credits: numberOrNull("tpcCredits"),
            prerequisiteCourseId: document.getElementById("tpcPrerequisiteCourseId").value || null,
            isPrerequisiteRequired: booleanOrNull("tpcIsPrerequisiteRequired"),
            note: document.getElementById("tpcNote").value.trim() || null,
            sortOrder: intOrNull("tpcSortOrder"),
            status: document.getElementById("tpcStatus").value.trim() || null,
            isActive: document.getElementById("tpcIsActive").value === "true"
        })
    });

    document.getElementById("tpcCourseId").addEventListener("change", async (event) => {
        const id = event.target.value;
        if (!id) {
            document.getElementById("tpcCourseCode").value = "";
            document.getElementById("tpcCourseName").value = "";
            document.getElementById("tpcCredits").value = "";
            return;
        }
        try {
            const course = await apiRequest(`/api/courses/${id}`);
            document.getElementById("tpcCourseCode").value = course.code || "";
            document.getElementById("tpcCourseName").value = course.name || "";
            document.getElementById("tpcCredits").value = course.credits || "";
        } catch (error) {
            showToast(error.message, "danger");
        }
    });

    document.getElementById("tpcSemesterId").addEventListener("change", () => {
        syncSemesterDerivedFields();
    });

    await module.init();
});
