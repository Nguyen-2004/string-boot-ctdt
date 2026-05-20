async function loadMajorOptions(selectId, selectedId = "") {
    await loadReferenceOptions(selectId, "/api/majors", selectedId);
}

document.addEventListener("DOMContentLoaded", async () => {
    const module = new CrudModule({
        apiUrl: "/api/training-programs",
        entityLabel: "Training Program",
        modalId: "trainingProgramModal",
        modalTitleId: "trainingProgramModalTitle",
        formId: "trainingProgramForm",
        detailModalId: "trainingProgramDetailModal",
        detailTitleId: "trainingProgramDetailTitle",
        detailBodyId: "trainingProgramDetailBody",
        tableBodyId: "trainingProgramsTableBody",
        searchInputId: "trainingProgramsSearch",
        filterId: "trainingProgramsFilter",
        pageInfoId: "trainingProgramsPageInfo",
        prevPageBtnId: "trainingProgramsPrevPage",
        nextPageBtnId: "trainingProgramsNextPage",
        openCreateBtnId: "openTrainingProgramModalBtn",
        loadingOverlayId: "trainingProgramsLoading",
        colspan: 8,
        populateSelects: async (item) => {
            await Promise.all([
                loadMajorOptions("trainingProgramMajorId", item?.major?.id),
                loadDepartmentOptions("trainingProgramDepartmentId", item?.department?.id)
            ]);
        },
        searchFields: (item) => [item.code, item.name, item.nameEn, item.major?.name, item.department?.name, item.status],
        filterPredicate: (item, value) => String(item.isActive) === value,
        detailTitleSuffix: (item) => item.name || item.code || "",
        renderDetail: (item) => renderDetailGrid([
            {label: "ID", value: item.id, note: "Khóa chính duy nhất của chương trình đào tạo."},
            {label: "Code", value: item.code, note: "Mã chương trình đào tạo dùng để quản trị và đối soát dữ liệu."},
            {label: "Name", value: item.name, note: "Tên chương trình đào tạo bằng tiếng Việt."},
            {label: "English Name", value: item.nameEn, note: "Tên chương trình đào tạo bằng tiếng Anh."},
            {label: "Major", value: item.major?.name, note: "Ngành mà chương trình đào tạo này thuộc về."},
            {label: "Department", value: item.department?.name, note: "Khoa quản lý chương trình đào tạo."},
            {label: "Degree Level", value: item.degreeLevel, note: "Bậc đào tạo, ví dụ đại học hoặc cao học."},
            {label: "Education Type", value: item.educationType, note: "Loại hình đào tạo, ví dụ chính quy hoặc liên thông."},
            {label: "Total Credits", value: item.totalCredits, note: "Tổng số tín chỉ cần hoàn thành cho toàn bộ chương trình."},
            {label: "Required Credits", value: item.requiredCredits, note: "Số tín chỉ bắt buộc."},
            {label: "Elective Credits", value: item.electiveCredits, note: "Số tín chỉ tự chọn."},
            {label: "Internship Credits", value: item.internshipCredits, note: "Số tín chỉ dành cho thực tập."},
            {label: "Thesis Credits", value: item.thesisCredits, note: "Số tín chỉ dành cho khóa luận hoặc đồ án."},
            {label: "Admission Year", value: formatDate(item.admissionYear), note: "Năm tuyển sinh hoặc khóa áp dụng."},
            {label: "Duration Years", value: item.durationYears, note: "Thời lượng chuẩn của chương trình tính theo năm."},
            {label: "Max Duration Years", value: item.maxDurationYears, note: "Thời gian tối đa sinh viên được phép hoàn thành chương trình."},
            {label: "Effective Date", value: formatDate(item.effectiveDate), note: "Ngày chương trình bắt đầu có hiệu lực."},
            {label: "Expiry Date", value: formatDate(item.expiryDate), note: "Ngày chương trình hết hiệu lực hoặc dừng áp dụng."},
            {label: "Description", value: item.description, note: "Mô tả khái quát về chương trình đào tạo."},
            {label: "Objectives", value: item.objectives, note: "Mục tiêu đào tạo mà chương trình hướng tới."},
            {label: "Learning Outcomes", value: item.learningOutcomes, note: "Chuẩn đầu ra sinh viên cần đạt được."},
            {label: "Version", value: item.version, note: "Phiên bản chương trình để theo dõi lịch sử thay đổi."},
            {label: "Business Status", value: item.status, note: "Trạng thái nghiệp vụ của chương trình như draft, active hoặc archived."},
            {label: "Is Active", value: formatBooleanText(item.isActive), note: "Cờ kỹ thuật cho biết bản ghi có còn được vận hành trong hệ thống hay không."},
            {label: "Created At", value: formatDateTime(item.createdAt), note: "Thời điểm tạo dữ liệu."},
            {label: "Updated At", value: formatDateTime(item.updatedAt), note: "Thời điểm cập nhật gần nhất."}
        ]),
        renderRow: (item, index) => `
            <tr class="clickable-row" data-detail-id="${item.id}">
                <td>${index}</td>
                <td><span class="badge badge-soft">${escapeHtml(item.code || "")}</span></td>
                <td>
                    <div class="fw-semibold">${escapeHtml(item.name || "")}</div>
                    <div class="text-muted small">${escapeHtml(item.nameEn || "")}</div>
                </td>
                <td>${escapeHtml(item.major?.name || "")}</td>
                <td>${escapeHtml(item.department?.name || "")}</td>
                <td>${item.totalCredits ?? ""}</td>
                <td>${formatBooleanBadge(item.isActive)}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-primary me-1" data-action="edit" data-id="${item.id}"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${item.id}" data-name="${escapeHtml(item.name || "")}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `,
        fillForm: (item) => {
            document.getElementById("trainingProgramCode").value = item.code || "";
            document.getElementById("trainingProgramName").value = item.name || "";
            document.getElementById("trainingProgramNameEn").value = item.nameEn || "";
            document.getElementById("trainingProgramMajorId").value = item.major?.id || "";
            document.getElementById("trainingProgramDepartmentId").value = item.department?.id || "";
            document.getElementById("trainingProgramDegreeLevel").value = item.degreeLevel || "";
            document.getElementById("trainingProgramEducationType").value = item.educationType || "";
            document.getElementById("trainingProgramTotalCredits").value = item.totalCredits || "";
            document.getElementById("trainingProgramRequiredCredits").value = item.requiredCredits || "";
            document.getElementById("trainingProgramElectiveCredits").value = item.electiveCredits || "";
            document.getElementById("trainingProgramInternshipCredits").value = item.internshipCredits || "";
            document.getElementById("trainingProgramThesisCredits").value = item.thesisCredits || "";
            document.getElementById("trainingProgramAdmissionYear").value = item.admissionYear || "";
            document.getElementById("trainingProgramDurationYears").value = item.durationYears || "";
            document.getElementById("trainingProgramMaxDurationYears").value = item.maxDurationYears || "";
            document.getElementById("trainingProgramEffectiveDate").value = item.effectiveDate || "";
            document.getElementById("trainingProgramExpiryDate").value = item.expiryDate || "";
            document.getElementById("trainingProgramDescription").value = item.description || "";
            document.getElementById("trainingProgramObjectives").value = item.objectives || "";
            document.getElementById("trainingProgramLearningOutcomes").value = item.learningOutcomes || "";
            document.getElementById("trainingProgramVersion").value = item.version || "";
            document.getElementById("trainingProgramStatus").value = item.status || "";
            document.getElementById("trainingProgramIsActive").value = String(item.isActive ?? true);
        },
        buildPayload: () => ({
            code: document.getElementById("trainingProgramCode").value.trim() || null,
            name: document.getElementById("trainingProgramName").value.trim() || null,
            nameEn: document.getElementById("trainingProgramNameEn").value.trim() || null,
            majorId: document.getElementById("trainingProgramMajorId").value,
            departmentId: document.getElementById("trainingProgramDepartmentId").value,
            degreeLevel: document.getElementById("trainingProgramDegreeLevel").value.trim() || null,
            educationType: document.getElementById("trainingProgramEducationType").value.trim() || null,
            totalCredits: numberOrNull("trainingProgramTotalCredits"),
            requiredCredits: numberOrNull("trainingProgramRequiredCredits"),
            electiveCredits: numberOrNull("trainingProgramElectiveCredits"),
            internshipCredits: numberOrNull("trainingProgramInternshipCredits"),
            thesisCredits: numberOrNull("trainingProgramThesisCredits"),
            admissionYear: document.getElementById("trainingProgramAdmissionYear").value || null,
            durationYears: numberOrNull("trainingProgramDurationYears"),
            maxDurationYears: numberOrNull("trainingProgramMaxDurationYears"),
            effectiveDate: document.getElementById("trainingProgramEffectiveDate").value || null,
            expiryDate: document.getElementById("trainingProgramExpiryDate").value || null,
            description: document.getElementById("trainingProgramDescription").value.trim() || null,
            objectives: document.getElementById("trainingProgramObjectives").value.trim() || null,
            learningOutcomes: document.getElementById("trainingProgramLearningOutcomes").value.trim() || null,
            version: document.getElementById("trainingProgramVersion").value.trim() || null,
            status: document.getElementById("trainingProgramStatus").value.trim() || null,
            isActive: document.getElementById("trainingProgramIsActive").value === "true"
        })
    });
    await module.init();
});
