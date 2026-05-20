async function loadDepartmentOptions(selectId, selectedId = "") {
    await loadReferenceOptions(selectId, "/api/departments", selectedId);
}

document.addEventListener("DOMContentLoaded", async () => {
    const module = new CrudModule({
        apiUrl: "/api/majors",
        entityLabel: "Major",
        modalId: "majorModal",
        modalTitleId: "majorModalTitle",
        formId: "majorForm",
        detailModalId: "majorDetailModal",
        detailTitleId: "majorDetailTitle",
        detailBodyId: "majorDetailBody",
        tableBodyId: "majorsTableBody",
        searchInputId: "majorsSearch",
        filterId: "majorsFilter",
        pageInfoId: "majorsPageInfo",
        prevPageBtnId: "majorsPrevPage",
        nextPageBtnId: "majorsNextPage",
        openCreateBtnId: "openMajorModalBtn",
        loadingOverlayId: "majorsLoading",
        colspan: 8,
        populateSelects: async (item) => loadDepartmentOptions("majorDepartmentId", item?.department?.id),
        searchFields: (item) => [item.code, item.name, item.department?.name, item.description],
        filterPredicate: (item, value) => String(item.isActive) === value,
        detailTitleSuffix: (item) => item.name || item.code || "",
        renderDetail: (item) => renderDetailGrid([
            {label: "ID", value: item.id, note: "Khóa chính duy nhất của ngành đào tạo."},
            {label: "Department", value: item.department?.name, note: "Khoa quản lý hoặc phụ trách ngành này."},
            {label: "Department Code", value: item.department?.code, note: "Mã khoa liên kết để tra cứu nhanh."},
            {label: "Code", value: item.code, note: "Mã ngành dùng trong hồ sơ, báo cáo và cấu hình chương trình."},
            {label: "Name", value: item.name, note: "Tên chính thức của ngành đào tạo."},
            {label: "Description", value: item.description, note: "Thông tin mô tả thêm về ngành, định hướng hoặc phạm vi."},
            {label: "Effective Date", value: item.effectiveDate, note: "Ngày bắt đầu có hiệu lực của ngành. DB hiện lưu dưới dạng chuỗi."},
            {label: "Expiry Date", value: item.expiryDate, note: "Ngày hết hiệu lực hoặc ngừng áp dụng của ngành. DB hiện lưu dưới dạng chuỗi."},
            {label: "Is Active", value: formatBooleanText(item.isActive), note: "Cờ bật/tắt để xác định ngành còn được dùng trong hệ thống hay không."},
            {label: "Created At", value: formatDateTime(item.createdAt), note: "Thời điểm tạo bản ghi."},
            {label: "Updated At", value: formatDateTime(item.updatedAt), note: "Thời điểm cập nhật gần nhất."},
            {label: "Created By", value: item.createdBy, note: "Tài khoản hoặc tiến trình tạo dữ liệu."},
            {label: "Updated By", value: item.updatedBy, note: "Tài khoản hoặc tiến trình cập nhật dữ liệu."},
            {label: "Deleted At", value: formatDateTime(item.deletedAt), note: "Thời điểm xóa mềm nếu có."},
            {label: "Deleted By", value: item.deletedBy, note: "Người dùng hoặc tiến trình xóa mềm bản ghi."}
        ]),
        renderRow: (item, index) => `
            <tr class="clickable-row" data-detail-id="${item.id}">
                <td>${index}</td>
                <td><span class="badge badge-soft">${escapeHtml(item.code || "")}</span></td>
                <td>${escapeHtml(item.name || "")}</td>
                <td>${escapeHtml(item.department?.name || "")}</td>
                <td>${escapeHtml(item.effectiveDate || "")}</td>
                <td>${escapeHtml(item.expiryDate || "")}</td>
                <td>${formatBooleanBadge(item.isActive)}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-success me-1" data-action="edit" data-id="${item.id}"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${item.id}" data-name="${escapeHtml(item.name || "")}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `,
        fillForm: (item) => {
            document.getElementById("majorDepartmentId").value = item.department?.id || "";
            document.getElementById("majorCode").value = item.code || "";
            document.getElementById("majorName").value = item.name || "";
            document.getElementById("majorDescription").value = item.description || "";
            document.getElementById("majorEffectiveDate").value = item.effectiveDate || "";
            document.getElementById("majorExpiryDate").value = item.expiryDate || "";
            document.getElementById("majorIsActive").value = String(item.isActive ?? true);
        },
        buildPayload: () => ({
            departmentId: document.getElementById("majorDepartmentId").value,
            code: document.getElementById("majorCode").value.trim() || null,
            name: document.getElementById("majorName").value.trim() || null,
            description: document.getElementById("majorDescription").value.trim() || null,
            effectiveDate: document.getElementById("majorEffectiveDate").value || null,
            expiryDate: document.getElementById("majorExpiryDate").value || null,
            isActive: document.getElementById("majorIsActive").value === "true"
        })
    });
    await module.init();
});
