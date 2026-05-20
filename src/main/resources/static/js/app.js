class CrudModule {
    constructor(config) {
        this.config = {...config, pageSize: config.pageSize || 8};
        this.state = {
            items: [],
            filteredItems: [],
            currentPage: 1,
            editingId: null,
            deletingId: null
        };
        this.modal = new bootstrap.Modal(document.getElementById(this.config.modalId));
        this.deleteModal = new bootstrap.Modal(document.getElementById(this.config.deleteModalId || "confirmDeleteModal"));
        this.detailModal = this.config.detailModalId ? new bootstrap.Modal(document.getElementById(this.config.detailModalId)) : null;
        this.form = document.getElementById(this.config.formId);
        this.tableBody = document.getElementById(this.config.tableBodyId);
        this.searchInput = document.getElementById(this.config.searchInputId);
        this.filterInput = this.config.filterId ? document.getElementById(this.config.filterId) : null;
        this.pageInfo = document.getElementById(this.config.pageInfoId);
        this.prevPageBtn = document.getElementById(this.config.prevPageBtnId);
        this.nextPageBtn = document.getElementById(this.config.nextPageBtnId);
        this.loadingOverlay = document.getElementById(this.config.loadingOverlayId);
        this.bindEvents();
    }

    bindEvents() {
        document.getElementById(this.config.openCreateBtnId)?.addEventListener("click", async () => {
            this.state.editingId = null;
            this.form.reset();
            await this.beforeOpenCreate();
            this.modal.show();
        });

        this.form.addEventListener("submit", async (event) => {
            event.preventDefault();
            await this.submitForm();
        });

        this.searchInput?.addEventListener("input", () => {
            this.state.currentPage = 1;
            this.applyFilters();
        });

        this.filterInput?.addEventListener("change", () => {
            this.state.currentPage = 1;
            this.applyFilters();
        });

        this.prevPageBtn?.addEventListener("click", () => {
            if (this.state.currentPage > 1) {
                this.state.currentPage -= 1;
                this.renderTable();
            }
        });

        this.nextPageBtn?.addEventListener("click", () => {
            const totalPages = this.getTotalPages();
            if (this.state.currentPage < totalPages) {
                this.state.currentPage += 1;
                this.renderTable();
            }
        });

        document.getElementById(this.config.confirmDeleteBtnId || "confirmDeleteBtn")?.addEventListener("click", async () => {
            if (!this.state.deletingId) {
                return;
            }
            await this.deleteItem(this.state.deletingId);
        });
    }

    async init() {
        await this.loadItems();
    }

    async beforeOpenCreate() {
        await this.populateSelects();
        this.setModalTitle(`Add ${this.config.entityLabel}`);
    }

    async populateSelects(item = null) {
        if (typeof this.config.populateSelects === "function") {
            await this.config.populateSelects(item);
        }
    }

    async loadItems() {
        this.setLoading(true);
        try {
            this.state.items = await apiRequest(this.config.apiUrl);
            this.applyFilters();
        } catch (error) {
            showToast(error.message, "danger");
        } finally {
            this.setLoading(false);
        }
    }

    applyFilters() {
        const keyword = (this.searchInput?.value || "").toLowerCase().trim();
        const filterValue = this.filterInput?.value || "";

        this.state.filteredItems = this.state.items.filter((item) => {
            const matchesSearch = !keyword || this.config.searchFields(item).some((value) =>
                String(value || "").toLowerCase().includes(keyword)
            );

            const matchesFilter = !filterValue || this.config.filterPredicate(item, filterValue);
            return matchesSearch && matchesFilter;
        });

        this.renderTable();
    }

    renderTable() {
        const totalPages = this.getTotalPages();
        if (this.state.currentPage > totalPages) {
            this.state.currentPage = totalPages;
        }

        const startIndex = (this.state.currentPage - 1) * this.config.pageSize;
        const pageItems = this.state.filteredItems.slice(startIndex, startIndex + this.config.pageSize);

        if (!pageItems.length) {
            this.tableBody.innerHTML = `<tr><td colspan="${this.config.colspan}" class="table-empty">No data found.</td></tr>`;
        } else {
            this.tableBody.innerHTML = pageItems.map((item, index) =>
                this.config.renderRow(item, startIndex + index + 1)
            ).join("");
        }

        this.pageInfo.textContent = `Page ${this.state.currentPage}/${totalPages} • ${this.state.filteredItems.length} records`;
        this.prevPageBtn.disabled = this.state.currentPage === 1;
        this.nextPageBtn.disabled = this.state.currentPage >= totalPages;
        this.bindRowActions();
    }

    bindRowActions() {
        this.tableBody.querySelectorAll("[data-action='edit']").forEach((button) => {
            button.addEventListener("click", async () => {
                button.closest("tr")?.classList.remove("table-active");
                const item = this.state.items.find(({id}) => id === button.dataset.id);
                if (!item) {
                    return;
                }
                this.state.editingId = item.id;
                this.form.reset();
                await this.populateSelects(item);
                this.config.fillForm(item);
                this.setModalTitle(`Edit ${this.config.entityLabel}`);
                this.modal.show();
            });
        });

        this.tableBody.querySelectorAll("[data-action='delete']").forEach((button) => {
            button.addEventListener("click", () => {
                button.closest("tr")?.classList.remove("table-active");
                this.state.deletingId = button.dataset.id;
                document.getElementById("deleteTargetName").textContent = button.dataset.name;
                this.deleteModal.show();
            });
        });

        this.tableBody.querySelectorAll("tr[data-detail-id]").forEach((row) => {
            row.addEventListener("click", (event) => {
                if (event.target.closest("button")) {
                    return;
                }
                const item = this.state.items.find(({id}) => id === row.dataset.detailId);
                if (!item) {
                    return;
                }
                this.showDetail(item);
            });
        });
    }

    async submitForm() {
        const payload = this.config.buildPayload();
        const method = this.state.editingId ? "PUT" : "POST";
        const url = this.state.editingId ? `${this.config.apiUrl}/${this.state.editingId}` : this.config.apiUrl;

        try {
            await apiRequest(url, {
                method,
                body: JSON.stringify(payload)
            });
            this.modal.hide();
            await this.loadItems();
            showToast(`${this.config.entityLabel} saved successfully.`);
        } catch (error) {
            showToast(error.message, "danger");
        }
    }

    async deleteItem(id) {
        try {
            await apiRequest(`${this.config.apiUrl}/${id}`, {method: "DELETE"});
            this.deleteModal.hide();
            this.state.deletingId = null;
            await this.loadItems();
            showToast(`${this.config.entityLabel} deleted successfully.`);
        } catch (error) {
            showToast(error.message, "danger");
        }
    }

    getTotalPages() {
        return Math.max(1, Math.ceil(this.state.filteredItems.length / this.config.pageSize));
    }

    setModalTitle(title) {
        document.getElementById(this.config.modalTitleId).textContent = title;
    }

    setLoading(show) {
        this.loadingOverlay?.classList.toggle("show", show);
    }

    showDetail(item) {
        if (!this.detailModal || typeof this.config.renderDetail !== "function") {
            return;
        }

        document.getElementById(this.config.detailTitleId).textContent =
            `${this.config.entityLabel} Details${this.config.detailTitleSuffix ? ` - ${this.config.detailTitleSuffix(item)}` : ""}`;
        document.getElementById(this.config.detailBodyId).innerHTML = this.config.renderDetail(item);
        this.detailModal.show();
    }
}

async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        headers: {
            "Content-Type": "application/json"
        },
        ...options
    });

    if (response.status === 204) {
        return null;
    }

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await response.json() : await response.text();

    if (!response.ok) {
        throw new Error(data.message || data || "Request failed");
    }

    return data;
}

function formatDate(value) {
    return value ? dayjs(value).format("DD/MM/YYYY") : "";
}

function formatDateTime(value) {
    return value ? dayjs(value).format("DD/MM/YYYY HH:mm") : "";
}

function formatBooleanBadge(value) {
    return value
            ? '<span class="badge bg-success">Active</span>'
            : '<span class="badge bg-secondary">Inactive</span>';
}

function formatBooleanText(value) {
    if (value === null || value === undefined) {
        return "";
    }
    return value ? "Yes" : "No";
}

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function formatDetailValue(value) {
    if (value === null || value === undefined || value === "") {
        return '<span class="text-muted">Not provided</span>';
    }
    return escapeHtml(value);
}

function renderDetailGrid(fields) {
    return `<div class="detail-grid">${fields.map((field) => `
        <div class="detail-item">
            <div class="detail-label">${escapeHtml(field.label)}</div>
            <div class="detail-value">${formatDetailValue(field.value)}</div>
            <div class="detail-note">${escapeHtml(field.note)}</div>
        </div>
    `).join("")}</div>`;
}

function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    const id = `toast-${Date.now()}`;
    const bgClass = type === "danger" ? "text-bg-danger" : "text-bg-success";
    container.insertAdjacentHTML("beforeend", `
        <div id="${id}" class="toast align-items-center ${bgClass} border-0" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body">${escapeHtml(message)}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `);
    const toastEl = document.getElementById(id);
    const toast = new bootstrap.Toast(toastEl, {delay: 3000});
    toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
    toast.show();
}

function numberOrNull(inputId) {
    const value = document.getElementById(inputId).value;
    return value === "" ? null : Number(value);
}

function intOrNull(inputId) {
    const value = document.getElementById(inputId).value;
    return value === "" ? null : parseInt(value, 10);
}

function booleanOrNull(inputId) {
    const value = document.getElementById(inputId).value;
    return value === "" ? null : value === "true";
}

function uuidOrNull(inputId) {
    const value = document.getElementById(inputId).value.trim();
    return value || null;
}

async function loadReferenceOptions(selectId, apiUrl, selectedId = "", includeEmpty = false) {
    const items = await apiRequest(apiUrl);
    const select = document.getElementById(selectId);
    const emptyOption = includeEmpty ? '<option value="">None</option>' : "";
    select.innerHTML = emptyOption + items.map((item) =>
        `<option value="${item.id}" ${item.id === selectedId ? "selected" : ""}>${escapeHtml(item.code || "")} - ${escapeHtml(item.name || "")}</option>`
    ).join("");
}

async function loadDepartmentOptions(selectId, selectedId = "") {
    await loadReferenceOptions(selectId, "/api/departments", selectedId);
}

async function loadSemesterOptions(selectId, selectedId = "", includeEmpty = false) {
    const semesters = await apiRequest("/api/semesters");
    const select = document.getElementById(selectId);
    const emptyOption = includeEmpty ? '<option value="">Select semester</option>' : "";
    select.innerHTML = emptyOption + semesters.map((item) => {
        const code = item.code || "";
        const name = item.name || "";
        const year = item.schoolYearName ? ` - ${item.schoolYearName}` : "";
        return `<option value="${item.id}" data-code="${escapeHtml(code)}" data-year="${escapeHtml(item.schoolYearName || "")}" ${item.id === selectedId ? "selected" : ""}>${escapeHtml(code)} - ${escapeHtml(name)}${escapeHtml(year)}</option>`;
    }).join("");
}

function setSidebarActive() {
    const currentPath = window.location.pathname;
    document.querySelectorAll("[data-nav-path]").forEach((link) => {
        if (currentPath === link.dataset.navPath) {
            link.classList.add("active");
        }
    });
}

document.addEventListener("DOMContentLoaded", setSidebarActive);
