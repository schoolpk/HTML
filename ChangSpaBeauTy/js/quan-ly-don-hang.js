// ===== Trang quản lý đơn hàng (admin): đọc đơn do giohang.js ghi vào localStorage =====
var ORDERS_KEY = "changSpaOrders";
var SESSION_KEY = "changSpaAdminAuthenticated"; // cùng cờ với Dashboard
var STATUSES = ["Chờ xác nhận", "Đang giao", "Hoàn thành", "Đã hủy"];
var toastTimer;
var openedId = null;

function $(id) { return document.getElementById(id); }

// Nội dung luôn gán bằng textContent để dữ liệu khách nhập không bị hiểu thành HTML.
function make(tagName, className, text) {
    var element = document.createElement(tagName);
    if (className) { element.className = className; }
    if (text !== undefined) { element.textContent = text; }
    return element;
}

function formatPrice(price) {
    return (Number(price) || 0).toLocaleString("vi-VN") + "đ";
}

function formatTime(iso) {
    var date = new Date(iso);
    if (isNaN(date)) { return ""; }
    function pad(number) { return (number < 10 ? "0" : "") + number; }
    return pad(date.getDate()) + "/" + pad(date.getMonth() + 1) + "/" + date.getFullYear() + " " + pad(date.getHours()) + ":" + pad(date.getMinutes());
}

function showToast(message) {
    var toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("show"); }, 2400);
}

function isAdmin() {
    try { return sessionStorage.getItem(SESSION_KEY) === "true"; } catch (error) { return false; }
}

$("logout-btn").addEventListener("click", function () {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (error) { }
    window.location.href = "index.html";
});

// ===== Đọc / ghi đơn hàng (đơn cũ chưa có trạng thái thì coi là "Chờ xác nhận") =====
function readOrders() {
    var data = [];
    try { data = JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; } catch (error) { return []; }
    if (!Array.isArray(data)) { return []; }

    return data.filter(function (order) { return order && typeof order === "object"; }).map(function (order) {
        return {
            id: String(order.id || ""),
            email: String(order.email || ""),
            name: String(order.name || ""),
            phone: String(order.phone || ""),
            address: String(order.address || ""),
            items: Array.isArray(order.items) ? order.items : [],
            total: Number(order.total) || 0,
            createdAt: order.createdAt || "",
            status: STATUSES.indexOf(order.status) >= 0 ? order.status : STATUSES[0]
        };
    });
}

function writeOrders(list) {
    try { localStorage.setItem(ORDERS_KEY, JSON.stringify(list)); return true; } catch (error) { return false; }
}

function updateStatus(id, status) {
    var list = readOrders();
    for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) {
            list[i].status = status;
            return writeOrders(list);
        }
    }
    return false;
}

function removeOrder(id) {
    var list = readOrders();
    var rest = list.filter(function (order) { return order.id !== id; });
    return rest.length !== list.length && writeOrders(rest);
}

// ===== Bộ lọc =====
function fillStatusFilter() {
    var current = $("filter-status").value;
    $("filter-status").innerHTML = "";
    $("filter-status").appendChild(new Option("Tất cả trạng thái", ""));
    STATUSES.forEach(function (name) { $("filter-status").appendChild(new Option(name, name)); });
    $("filter-status").value = STATUSES.indexOf(current) >= 0 ? current : "";
}

function getFiltered(all) {
    var keyword = $("search").value.trim().toLowerCase();
    var status = $("filter-status").value;

    return all.filter(function (order) {
        var haystack = (order.id + " " + order.name + " " + order.email + " " + order.phone).toLowerCase();
        return (!keyword || haystack.indexOf(keyword) >= 0) && (!status || order.status === status);
    }).sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
    });
}

// ===== Hiển thị =====
function render() {
    var all = readOrders();

    var counts = {};
    STATUSES.forEach(function (name) { counts[name] = 0; });
    var revenue = 0;
    all.forEach(function (order) {
        counts[order.status]++;
        if (order.status === "Hoàn thành") { revenue += order.total; }
    });
    $("stat-total").textContent = all.length;
    $("stat-new").textContent = counts["Chờ xác nhận"];
    $("stat-doing").textContent = counts["Đang giao"];
    $("stat-revenue").textContent = formatPrice(revenue);

    fillStatusFilter();

    var rows = getFiltered(all);
    $("empty").hidden = rows.length > 0;
    $("empty").textContent = all.length === 0
        ? "Chưa có đơn hàng nào. Hãy đặt thử một đơn ở trang Giỏ hàng (cần đăng nhập tài khoản khách)."
        : "Không có đơn phù hợp với bộ lọc.";

    $("tbody").innerHTML = "";
    rows.forEach(function (order) {
        var tr = document.createElement("tr");

        var tdCustomer = make("td");
        tdCustomer.appendChild(make("b", "", order.name));
        tdCustomer.appendChild(make("span", "qm-sub", order.email + " · " + order.phone));

        var tdStatus = make("td");
        tdStatus.appendChild(make("span", "qm-status s" + STATUSES.indexOf(order.status), order.status));

        var viewButton = make("button", "qm-btn light small", "Xem / xử lý");
        viewButton.type = "button";
        viewButton.setAttribute("aria-label", "Xem đơn " + order.id);
        viewButton.onclick = function () { openDetail(order.id); };
        var tdAction = make("td");
        tdAction.appendChild(viewButton);

        tr.appendChild(make("td", "", order.id));
        tr.appendChild(tdCustomer);
        tr.appendChild(make("td", "", formatPrice(order.total)));
        tr.appendChild(make("td", "", formatTime(order.createdAt)));
        tr.appendChild(tdStatus);
        tr.appendChild(tdAction);
        $("tbody").appendChild(tr);
    });
}

$("search").addEventListener("input", render);
$("filter-status").addEventListener("change", render);
$("clear-btn").addEventListener("click", function () {
    $("search").value = "";
    $("filter-status").value = "";
    render();
});

// ===== Chi tiết / đổi trạng thái / xóa =====
function findOrder(id) {
    return readOrders().filter(function (order) { return order.id === id; })[0];
}

function openDetail(id) {
    var order = findOrder(id);
    if (!order) { return; }
    openedId = id;

    $("d-id").textContent = order.id;
    $("d-name").textContent = order.name;
    $("d-phone").textContent = order.phone;
    $("d-email").textContent = order.email;
    $("d-address").textContent = order.address;
    $("d-time").textContent = formatTime(order.createdAt);
    $("d-total").textContent = formatPrice(order.total);

    $("d-items").innerHTML = "";
    order.items.forEach(function (item) {
        var qty = Number(item.qty) || 0;
        var tr = document.createElement("tr");
        tr.appendChild(make("td", "", String(item.name || "")));
        tr.appendChild(make("td", "", String(qty)));
        tr.appendChild(make("td", "", formatPrice((Number(item.price) || 0) * qty)));
        $("d-items").appendChild(tr);
    });

    $("d-status").innerHTML = "";
    STATUSES.forEach(function (name) { $("d-status").appendChild(new Option(name, name)); });
    $("d-status").value = order.status;

    $("detail").showModal();
}

$("d-close").addEventListener("click", function () { $("detail").close(); });

$("d-save").addEventListener("click", function () {
    if (!updateStatus(openedId, $("d-status").value)) { showToast("Không lưu được thay đổi."); return; }
    $("detail").close();
    render();
    showToast("Đã cập nhật trạng thái đơn.");
});

$("d-delete").addEventListener("click", function () {
    var order = findOrder(openedId);
    if (!order) { return; }
    if (!confirm("Xóa đơn " + order.id + " của “" + order.name + "”? Thao tác này không hoàn tác được.")) { return; }
    removeOrder(openedId);
    $("detail").close();
    render();
    showToast("Đã xóa đơn hàng.");
});

// Cập nhật khi có đơn mới ở tab khác.
window.addEventListener("storage", function (event) {
    if (event.key === ORDERS_KEY) { render(); }
});

// ===== Chạy khi mở trang =====
if (isAdmin()) {
    $("app").hidden = false;
    render();
} else {
    window.location.replace("index.html#login");
}
