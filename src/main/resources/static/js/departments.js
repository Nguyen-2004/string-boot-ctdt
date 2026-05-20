document.addEventListener("DOMContentLoaded", async () => {
    const module = new CrudModule({
        apiUrl: "/api/departments",
        entityLabel: "Department",
        modalId: "departmentModal",
        modalTitleId: "departmentModalTitle",
        formId: "departmentForm",
        detailModalId: "departmentDetailModal",
        detailTitleId: "departmentDetailTitle",
        detailBodyId: "departmentDetailBody",
        tableBodyId: "departmentsTableBody",
        searchInputId: "departmentsSearch",
        filterId: "departmentsFilter",
        pageInfoId: "departmentsPageInfo",
        prevPageBtnId: "departmentsPrevPage",
        nextPageBtnId: "departmentsNextPage",
        openCreateBtnId: "openDepartmentModalBtn",
        loadingOverlayId: "departmentsLoading",
        colspan: 8,
        searchFields: (item) => [item.code, item.name, item.description],
        filterPredicate: (item, value) => String(item.isActive) === value,
        detailTitleSuffix: (item) => item.name || item.code || "",
        renderDetail: (item) => renderDetailGrid([
            {label: "ID", value: item.id, note: "Khóa chính duy nhất của khoa/phòng ban trong hệ thống."},
            {label: "Code", value: item.code, note: "Mã ngắn dùng để định danh khoa trong báo cáo và biểu mẫu."},
            {label: "Name", value: item.name, note: "Tên hiển thị chính thức của khoa/phòng ban."},
            {label: "Description", value: item.description, note: "Mô tả ngắn về chức năng hoặc thông tin bổ sung của khoa."},
            {label: "Established Date", value: formatDate(item.establishedDate), note: "Ngày thành lập hoặc thời điểm khoa bắt đầu hoạt động."},
            {label: "Is Active", value: formatBooleanText(item.isActive), note: "Cho biết bản ghi còn được sử dụng trong hệ thống hay không."},
            {label: "Created At", value: formatDateTime(item.createdAt), note: "Thời điểm bản ghi được tạo lần đầu."},
            {label: "Updated At", value: formatDateTime(item.updatedAt), note: "Thời điểm cập nhật gần nhất."},
            {label: "Created By", value: item.createdBy, note: "Người dùng hoặc tiến trình đã tạo dữ liệu."},
            {label: "Updated By", value: item.updatedBy, note: "Người dùng hoặc tiến trình cập nhật gần nhất."},
            {label: "Deleted At", value: formatDateTime(item.deletedAt), note: "Thời điểm xóa mềm nếu hệ thống áp dụng soft delete."},
            {label: "Deleted By", value: item.deletedBy, note: "Người dùng hoặc tiến trình thực hiện xóa mềm."}
        ]),
        renderRow: (item, index) => `
            <tr class="clickable-row" data-detail-id="${item.id}">
                <td>${index}</td>
                <td><span class="badge badge-soft">${escapeHtml(item.code)}</span></td>
                <td>${escapeHtml(item.name)}</td>
                <td>${escapeHtml(item.description || "")}</td>
                <td>${formatDate(item.establishedDate)}</td>
                <td>${formatBooleanBadge(item.isActive)}</td>
                <td>${formatDateTime(item.updatedAt)}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-primary me-1" data-action="edit" data-id="${item.id}"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${item.id}" data-name="${escapeHtml(item.name)}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `,
        fillForm: (item) => {
            document.getElementById("departmentCode").value = item.code || "";
            document.getElementById("departmentName").value = item.name || "";
            document.getElementById("departmentDescription").value = item.description || "";
            document.getElementById("departmentEstablishedDate").value = item.establishedDate || "";
            document.getElementById("departmentIsActive").value = String(item.isActive ?? true);
        },
        buildPayload: () => ({
            code: document.getElementById("departmentCode").value.trim(),
            name: document.getElementById("departmentName").value.trim(),
            description: document.getElementById("departmentDescription").value.trim() || null,
            establishedDate: document.getElementById("departmentEstablishedDate").value || null,
            isActive: document.getElementById("departmentIsActive").value === "true"
        })
    });
    await module.init();
});
