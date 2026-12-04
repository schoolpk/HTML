// ===== nguoi-dung.js: trang người dùng (hồ sơ, đổi mật khẩu, liên hệ đã gửi) =====
var CONTACT_KEY = "changSpaContacts";
var me = Auth.current();

var topicNames = {
    "tu-van": "Tư vấn sản phẩm",
    "don-hang": "Đơn hàng & giao hàng",
    "doi-tra": "Đổi trả & bảo hành",
    "quang-cao": "Đặt quảng cáo / hợp tác",
    "khac": "Khác"
};

function $(id) { return document.getElementById(id); }

// Chưa đăng nhập thì chuyển sang trang Tài khoản.
if (!me) {
    window.location.replace("tai-khoan.html#login");
} else {
    $("app").hidden = false;
    renderAll();
}

// Đọc danh sách liên hệ đã gửi của người dùng hiện tại (theo email).
function myContacts() {
    var all = [];

    try {
        all = JSON.parse(localStorage.getItem(CONTACT_KEY)) || [];
    } catch (error) {
        all = [];
    }

    return all.filter(function (item) {
        return item.email && item.email.toLowerCase() === me.email;
    });
}

// Tính phần trăm hoàn thiện hồ sơ dựa trên 5 trường thông tin.
function profilePercent() {
    var fields = [me.name, me.email, me.phone, me.birthday, me.gender, me.address];
    var filled = fields.filter(function (value) { return value; }).length;

    return Math.round(filled / fields.length * 100);
}

// Vẽ lại toàn bộ giao diện từ dữ liệu người dùng hiện tại.
function renderAll() {
    var percent = profilePercent();
    var contacts = myContacts();

    $("avatar").textContent = me.name.trim().charAt(0).toUpperCase();
    $("side-name").textContent = me.name;
    $("side-email").textContent = me.email;
    $("welcome").textContent = "Xin chào, " + me.name + " 🌸";
    $("stat-joined").textContent = new Date(me.joined).toLocaleDateString("vi-VN");
    $("stat-contacts").textContent = contacts.length;
    $("stat-percent").textContent = percent + "%";
    $("progress-bar").style.width = percent + "%";

    $("p-name").value = me.name;
    $("p-email").value = me.email;
    $("p-phone").value = me.phone;
    $("p-birthday").value = me.birthday;
    $("p-gender").value = me.gender;
    $("p-address").value = me.address;
    $("contact-email").textContent = me.email;

    var list = $("contact-list");

    list.innerHTML = "";
    $("contact-empty").hidden = contacts.length > 0;

    contacts.slice().reverse().forEach(function (item) {
        var row = document.createElement("li");
        var head = document.createElement("div");
        var code = document.createElement("b");
        var time = document.createElement("span");
        var topic = document.createElement("span");
        var text = document.createElement("p");

        head.className = "us-item-head";
        topic.className = "chip";
        code.textContent = item.id;
        time.textContent = new Date(item.time).toLocaleString("vi-VN");
        topic.textContent = topicNames[item.topic] || "Khác";
        text.textContent = item.message;
        head.appendChild(code);
        head.appendChild(topic);
        head.appendChild(time);
        row.appendChild(head);
        row.appendChild(text);
        list.appendChild(row);
    });
}

// Chuyển giữa các mục ở thanh bên.
function showPanel(name) {
    ["profile", "password", "contacts"].forEach(function (panel) {
        $("panel-" + panel).hidden = panel !== name;
    });

    document.querySelectorAll(".us-tab[data-panel]").forEach(function (button) {
        button.classList.toggle("on", button.getAttribute("data-panel") === name);
    });
}

document.querySelectorAll(".us-tab[data-panel]").forEach(function (button) {
    button.onclick = function () { showPanel(button.getAttribute("data-panel")); };
});

$("logout-btn").onclick = function () {
    Auth.logout();
    window.location.href = "index.html";
};

// Lưu hồ sơ cá nhân sau khi kiểm tra dữ liệu.
$("profile-form").addEventListener("submit", function (event) {
    event.preventDefault();

    var name = $("p-name").value.trim();
    var phone = $("p-phone").value.trim();
    var birthday = $("p-birthday").value;
    var message = $("msg-profile");

    message.textContent = "";

    if (name.length < 2) {
        message.textContent = "Họ tên phải có ít nhất 2 ký tự.";
        $("p-name").focus();
        return;
    }

    if (phone && !/^(0|\+84)\d{9}$/.test(phone.replace(/[\s.\-]/g, ""))) {
        message.textContent = "Số điện thoại không hợp lệ (ví dụ: 0912345678).";
        $("p-phone").focus();
        return;
    }

    if (birthday && new Date(birthday) > new Date()) {
        message.textContent = "Ngày sinh không được ở tương lai.";
        $("p-birthday").focus();
        return;
    }

    var result = Auth.update({
        name: name,
        phone: phone,
        birthday: birthday,
        gender: $("p-gender").value,
        address: $("p-address").value
    });

    if (!result.ok) {
        message.textContent = result.error;
        return;
    }

    me = result.user;
    renderAll();
    window.siteToast("Đã lưu thông tin cá nhân ✨");
});

// Đổi mật khẩu.
$("password-form").addEventListener("submit", function (event) {
    event.preventDefault();

    var message = $("msg-password");
    var newPassword = $("w-new").value;

    message.textContent = "";

    if (newPassword !== $("w-confirm").value) {
        message.textContent = "Mật khẩu xác nhận không khớp.";
        $("w-confirm").focus();
        return;
    }

    var result = Auth.changePassword($("w-old").value, newPassword);

    if (!result.ok) {
        message.textContent = result.error;
        return;
    }

    $("password-form").reset();
    window.siteToast("Đổi mật khẩu thành công 🔒");
});

// Xóa tài khoản sau khi người dùng xác nhận.
$("delete-btn").onclick = function () {
    if (window.confirm("Bạn chắc chắn muốn xóa tài khoản? Thao tác này không thể hoàn tác.")) {
        Auth.remove();
        window.location.href = "index.html";
    }
};