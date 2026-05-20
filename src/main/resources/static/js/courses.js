document.addEventListener("DOMContentLoaded", async () => {
    const module = new CrudModule({
        apiUrl: "/api/courses",
        entityLabel: "Course",
        modalId: "courseModal",
        modalTitleId: "courseModalTitle",
        formId: "courseForm",
        detailModalId: "courseDetailModal",
        detailTitleId: "courseDetailTitle",
        detailBodyId: "courseDetailBody",
        tableBodyId: "coursesTableBody",
        searchInputId: "coursesSearch",
        filterId: "coursesFilter",
        pageInfoId: "coursesPageInfo",
        prevPageBtnId: "coursesPrevPage",
        nextPageBtnId: "coursesNextPage",
        openCreateBtnId: "openCourseModalBtn",
        loadingOverlayId: "coursesLoading",
        colspan: 8,
        populateSelects: async (item) => loadDepartmentOptions("courseDepartmentId", item?.department?.id),
        searchFields: (item) => [item.code, item.name, item.nameEn, item.courseType, item.department?.name],
        filterPredicate: (item, value) => String(item.isActive) === value,
        detailTitleSuffix: (item) => item.name || item.code || "",
        renderDetail: (item) => renderDetailGrid([
            {label: "ID", value: item.id, note: "Khóa chính duy nhất của học phần."},
            {label: "Department", value: item.department?.name, note: "Khoa chịu trách nhiệm quản lý và mở học phần."},
            {label: "Department Code", value: item.department?.code, note: "Mã khoa liên kết với học phần."},
            {label: "Code", value: item.code, note: "Mã học phần dùng cho đăng ký học và liên kết chương trình đào tạo."},
            {label: "Name", value: item.name, note: "Tên học phần bằng tiếng Việt."},
            {label: "English Name", value: item.nameEn, note: "Tên học phần bằng tiếng Anh."},
            {label: "Credits", value: item.credits, note: "Số tín chỉ của học phần."},
            {label: "Course Type", value: item.courseType, note: "Phân loại học phần, ví dụ bắt buộc hoặc tự chọn."},
            {label: "Theory Hours", value: item.theoryHours, note: "Số giờ lý thuyết của học phần."},
            {label: "Practice Hours", value: item.practiceHours, note: "Số giờ thực hành hoặc bài tập có hướng dẫn."},
            {label: "Self Study Hours", value: item.selfStudyHours, note: "Số giờ tự học dự kiến của sinh viên."},
            {label: "Internship Credits", value: item.internshipCredits, note: "Tín chỉ thực tập nếu học phần có thành phần thực tập."},
            {label: "Description", value: item.description, note: "Mô tả nội dung, mục tiêu hoặc phạm vi học phần."},
            {label: "Is Active", value: formatBooleanText(item.isActive), note: "Cho biết học phần còn được sử dụng trong hệ thống hay không."},
            {label: "Created At", value: formatDateTime(item.createdAt), note: "Thời điểm tạo dữ liệu."},
            {label: "Updated At", value: formatDateTime(item.updatedAt), note: "Thời điểm cập nhật gần nhất."},
            {label: "Created By", value: item.createdBy, note: "Người dùng hoặc tiến trình đã tạo bản ghi."},
            {label: "Updated By", value: item.updatedBy, note: "Người dùng hoặc tiến trình cập nhật gần nhất."}
        ]),
        renderRow: (item, index) => `
            <tr class="clickable-row" data-detail-id="${item.id}">
                <td>${index}</td>
                <td><span class="badge badge-soft">${escapeHtml(item.code || "")}</span></td>
                <td>
                    <div class="fw-semibold">${escapeHtml(item.name || "")}</div>
                    <div class="text-muted small">${escapeHtml(item.nameEn || "")}</div>
                </td>
                <td>${escapeHtml(item.department?.name || "")}</td>
                <td>${item.credits ?? ""}</td>
                <td>${escapeHtml(item.courseType || "")}</td>
                <td>${formatBooleanBadge(item.isActive)}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-info me-1" data-action="edit" data-id="${item.id}"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${item.id}" data-name="${escapeHtml(item.name || "")}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `,
        fillForm: (item) => {
            document.getElementById("courseDepartmentId").value = item.department?.id || "";
            document.getElementById("courseCode").value = item.code || "";
            document.getElementById("courseName").value = item.name || "";
            document.getElementById("courseNameEn").value = item.nameEn || "";
            document.getElementById("courseCredits").value = item.credits || "";
            document.getElementById("courseType").value = item.courseType || "";
            document.getElementById("courseTheoryHours").value = item.theoryHours || "";
            document.getElementById("coursePracticeHours").value = item.practiceHours || "";
            document.getElementById("courseSelfStudyHours").value = item.selfStudyHours || "";
            document.getElementById("courseInternshipCredits").value = item.internshipCredits || "";
            document.getElementById("courseDescription").value = item.description || "";
            document.getElementById("courseIsActive").value = String(item.isActive ?? true);
        },
        buildPayload: () => ({
            departmentId: document.getElementById("courseDepartmentId").value,
            code: document.getElementById("courseCode").value.trim() || null,
            name: document.getElementById("courseName").value.trim() || null,
            nameEn: document.getElementById("courseNameEn").value.trim() || null,
            credits: numberOrNull("courseCredits"),
            courseType: document.getElementById("courseType").value.trim() || null,
            theoryHours: numberOrNull("courseTheoryHours"),
            practiceHours: numberOrNull("coursePracticeHours"),
            selfStudyHours: numberOrNull("courseSelfStudyHours"),
            internshipCredits: numberOrNull("courseInternshipCredits"),
            description: document.getElementById("courseDescription").value.trim() || null,
            isActive: document.getElementById("courseIsActive").value === "true"
        })
    });
    await module.init();
});
