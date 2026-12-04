// Kiểm tra đủ file dữ liệu cần thiết; nếu thiếu thì báo rõ cho người dùng thay vì để trang im lặng.
(function () {
    var missing = [];
    if (typeof ContactStore === "undefined") { missing.push("lien-he-data.js"); }
    if (missing.length === 0) { return; }
    var box = document.createElement("div");
    box.setAttribute("role", "alert");
    box.style.cssText = "margin:16px;padding:14px 18px;border-radius:14px;background:#fff3cd;color:#664d03;font:700 14px Nunito,Arial,sans-serif";
    box.textContent = "Thiếu file: " + missing.join(", ") + ". Hãy đặt cùng thư mục với trang này rồi tải lại.";
    document.body.insertBefore(box, document.body.firstChild);
})();

// ===== Trang quản lý tin nhắn: dùng ContactStore (lien-he-data.js) =====
var SESSION_KEY = "changSpaAdminAuthenticated"; // cùng cờ với Dashboard
var toastTimer;
var openedId = null; // id tin nhắn đang xem trong hộp thoại

function $(id) { return document.getElementById(id); }

// Tạo phần tử; nội dung luôn gán bằng textContent để dữ liệu khách gửi không bị hiểu thành HTML.
function make(tagName, className, text) {
    var element = document.createElement(tagName);
    if (className) { element.className = className; }
    if (text !== undefined) { element.textContent = text; }
    return element;
}

function showToast(message) {
    var toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("show"); }, 2400);
}

// Định dạng thời gian: dd/mm/yyyy hh:mm
function formatTime(iso) {
    var date = new Date(iso);
    if (isNaN(date)) { return ""; }
    function pad(number) { return (number < 10 ? "0" : "") + number; }
    return pad(date.getDate()) + "/" + pad(date.getMonth() + 1) + "/" + date.getFullYear() + " " + pad(date.getHours()) + ":" + pad(date.getMinutes());
}

// ===== Kiểm tra đăng nhập admin (đăng nhập ở trang chủ, giống Dashboard) =====
function isAdmin() {
    try { return sessionStorage.getItem(SESSION_KEY) === "true"; } catch (error) { return false; }
}

$("logout-btn").addEventListener("click", function () {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (error) { }
    window.location.href = "index.html";
});

// ===== Bộ lọc =====
function fillSelect(select, firstLabel, values) {
    var current = select.value;
    select.innerHTML = "";
    select.appendChild(new Option(firstLabel, ""));
    values.forEach(function (value) { select.appendChild(new Option(value, value)); });
    select.value = values.indexOf(current) >= 0 ? current : "";
}

// Danh sách đã lọc, tin mới nhất trước.
function getFiltered(all) {
    var keyword = $("search").value.trim().toLowerCase();
    var status = $("filter-status").value;
    var topic = $("filter-topic").value;

    return all.filter(function (record) {
        var haystack = (record.name + " " + record.email + " " + record.phone + " " + record.company).toLowerCase();
        return (!keyword || haystack.indexOf(keyword) >= 0) &&
               (!status || record.status === status) &&
               (!topic || record.topic === topic);
    }).sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
    });
}

// ===== Hiển thị =====
function render() {
    var all = ContactStore.readAll();

    // Thống kê
    var counts = {};
    ContactStore.STATUSES.forEach(function (name) { counts[name] = 0; });
    all.forEach(function (record) { counts[record.status]++; });
    $("stat-total").textContent = all.length;
    $("stat-new").textContent = counts["Chưa xử lý"];
    $("stat-doing").textContent = counts["Đang xử lý"];
    $("stat-done").textContent = counts["Đã xử lý"];

    // Danh sách chủ đề lấy từ dữ liệu thực tế
    var topics = [];
    all.forEach(function (record) {
        if (record.topic && topics.indexOf(record.topic) === -1) { topics.push(record.topic); }
    });
    fillSelect($("filter-topic"), "Tất cả chủ đề", topics.sort());
    fillSelect($("filter-status"), "Tất cả trạng thái", ContactStore.STATUSES);

    var rows = getFiltered(all);
    $("empty").hidden = rows.length > 0;
    $("empty").textContent = all.length === 0
        ? "Chưa có tin nhắn nào. Hãy gửi thử một tin ở trang Liên hệ."
        : "Không có tin nhắn phù hợp với bộ lọc.";

    $("tbody").innerHTML = "";
    rows.forEach(function (record) {
        var tr = document.createElement("tr");

        var tdCustomer = make("td");
        tdCustomer.appendChild(make("b", "", record.name));
        tdCustomer.appendChild(make("span", "qm-sub", record.email + " · " + record.phone));

        var tdStatus = make("td");
        tdStatus.appendChild(make("span", "qm-status s" + ContactStore.STATUSES.indexOf(record.status), record.status));

        var viewButton = make("button", "qm-btn light small", "Xem / xử lý");
        viewButton.type = "button";
        viewButton.setAttribute("aria-label", "Xem tin nhắn của " + record.name);
        viewButton.onclick = function () { openDetail(record.id); };
        var tdAction = make("td");
        tdAction.appendChild(viewButton);

        tr.appendChild(tdCustomer);
        tr.appendChild(make("td", "", record.topic));
        tr.appendChild(make("td", "", formatTime(record.createdAt)));
        tr.appendChild(tdStatus);
        tr.appendChild(tdAction);
        $("tbody").appendChild(tr);
    });
}

$("search").addEventListener("input", render);
$("filter-status").addEventListener("change", render);
$("filter-topic").addEventListener("change", render);
$("clear-btn").addEventListener("click", function () {
    $("search").value = "";
    $("filter-status").value = "";
    $("filter-topic").value = "";
    render();
});

// ===== Chi tiết / đổi trạng thái / ghi chú / xóa =====
function findRecord(id) {
    return ContactStore.readAll().filter(function (record) { return record.id === id; })[0];
}

function openDetail(id) {
    var record = findRecord(id);
    if (!record) { return; }
    openedId = id;

    $("d-name").textContent = record.name;
    $("d-phone").textContent = record.phone;
    $("d-email").textContent = record.email;
    $("d-topic").textContent = record.topic;
    $("d-time").textContent = formatTime(record.createdAt);
    $("d-message").textContent = record.message;
    $("d-ptype").textContent = record.partnerType || "không có";
    $("d-company").textContent = record.company || "không có";
    $("d-link").textContent = record.link || "không có";
    $("d-partner").hidden = record.topic !== ContactStore.PARTNER_TOPIC; // chỉ hiện với tin hợp tác

    $("d-status").innerHTML = "";
    ContactStore.STATUSES.forEach(function (name) { $("d-status").appendChild(new Option(name, name)); });
    $("d-status").value = record.status;
    $("d-note").value = record.adminNote;

    $("detail").showModal();
}

$("d-close").addEventListener("click", function () { $("detail").close(); });

$("d-save").addEventListener("click", function () {
    var saved = ContactStore.update(openedId, { status: $("d-status").value, adminNote: $("d-note").value.trim() });
    if (!saved) { showToast("Không lưu được thay đổi."); return; }
    $("detail").close();
    render();
    showToast("Đã lưu thay đổi.");
});

$("d-delete").addEventListener("click", function () {
    var record = findRecord(openedId);
    if (!record) { return; }
    if (!confirm("Xóa tin nhắn của “" + record.name + "”? Thao tác này không hoàn tác được.")) { return; }
    ContactStore.remove(openedId);
    $("detail").close();
    render();
    showToast("Đã xóa tin nhắn.");
});

// ===== Xuất CSV =====
// Escape một ô CSV; chặn ô bắt đầu bằng = + - @ để Excel không hiểu là công thức.
function csvCell(value) {
    var text = String(value === undefined || value === null ? "" : value);
    if (/^[=+\-@\t\r]/.test(text)) { text = "'" + text; }
    return '"' + text.replace(/"/g, '""') + '"';
}

$("export-btn").addEventListener("click", function () {
    var rows = getFiltered(ContactStore.readAll()); // xuất đúng danh sách đang lọc
    if (rows.length === 0) { showToast("Không có dữ liệu để xuất."); return; }

    var lines = [["ID", "Họ tên", "Điện thoại", "Email", "Chủ đề", "Nội dung", "Thời gian", "Trạng thái", "Ghi chú", "Nhóm hợp tác", "Đơn vị", "Website/Kênh"]];
    rows.forEach(function (r) {
        lines.push([r.id, r.name, r.phone, r.email, r.topic, r.message, formatTime(r.createdAt), r.status, r.adminNote, r.partnerType, r.company, r.link]);
    });
    var csv = lines.map(function (line) { return line.map(csvCell).join(","); }).join("\r\n");

    var blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }); // BOM để Excel đọc được tiếng Việt
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "tin-nhan-lien-he.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
    showToast("Đã xuất " + rows.length + " tin nhắn.");
});

// Cập nhật khi có tin mới gửi từ tab khác
window.addEventListener("storage", function (event) {
    if (event.key === "changSpaContacts") { render(); }
});

// ===== Chạy khi mở trang =====
if (isAdmin()) {
    $("app").hidden = false;
    render();
} else {
    window.location.replace("index.html#dang-nhap");
}
