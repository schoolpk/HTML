// ===== tai-khoan.js: đăng nhập / đăng ký trên trang Tài khoản =====
var ADMIN_SESSION_KEY = "changSpaAdminAuthenticated";
var tabLogin = document.getElementById("tab-login");
var tabRegister = document.getElementById("tab-register");
var formLogin = document.getElementById("form-login");
var formRegister = document.getElementById("form-register");

// Đã đăng nhập rồi thì chuyển thẳng sang trang người dùng.
if (Auth.current()) {
    window.location.replace("nguoi-dung.html");
}

// Chuyển giữa tab đăng nhập và đăng ký, đồng bộ với phần # trên địa chỉ.
function showTab(name) {
    var isLogin = name !== "register";

    tabLogin.classList.toggle("active", isLogin);
    tabRegister.classList.toggle("active", !isLogin);
    tabLogin.setAttribute("aria-selected", String(isLogin));
    tabRegister.setAttribute("aria-selected", String(!isLogin));
    formLogin.classList.toggle("active", isLogin);
    formRegister.classList.toggle("active", !isLogin);
    document.querySelectorAll(".ac-msg").forEach(function (message) { message.textContent = ""; });
    history.replaceState(null, "", "#" + (isLogin ? "login" : "register"));
}

tabLogin.onclick = function () { showTab("login"); };
tabRegister.onclick = function () { showTab("register"); };

document.querySelectorAll("[data-tab]").forEach(function (button) {
    button.onclick = function () { showTab(button.getAttribute("data-tab")); };
});

showTab(window.location.hash === "#register" ? "register" : "login");

// Nút con mắt: hiện hoặc ẩn mật khẩu.
document.querySelectorAll("[data-eye]").forEach(function (button) {
    button.onclick = function () {
        var input = document.getElementById(button.getAttribute("data-eye"));

        input.type = input.type === "password" ? "text" : "password";
    };
});

// Hiển thị thông báo lỗi trong biểu mẫu và đưa con trỏ về ô liên quan.
function showError(messageId, text, inputId) {
    document.getElementById(messageId).textContent = text;

    if (inputId) {
        document.getElementById(inputId).focus();
    }
}

// Thanh đo độ mạnh mật khẩu khi đăng ký.
var strengthLabels = ["Rất yếu", "Yếu", "Trung bình", "Khá mạnh", "Mạnh"];
var strengthColors = ["#e0526b", "#e0526b", "#FF9F43", "#5BC98D", "#2fa86a"];

document.getElementById("r-pass").addEventListener("input", function (event) {
    var password = event.target.value;
    var score = password ? Auth.strength(password) : -1;
    var bar = document.getElementById("meter-bar");

    bar.style.width = score < 0 ? "0" : ((score + 1) * 20) + "%";
    bar.style.background = score < 0 ? "" : strengthColors[score];
    document.getElementById("meter-text").textContent =
        "Độ mạnh mật khẩu: " + (score < 0 ? "chưa nhập" : strengthLabels[score]);
});

// Xử lý đăng nhập: tài khoản quản trị chuyển sang dashboard, người dùng thường sang trang người dùng.
formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("l-email").value.trim();
    var password = document.getElementById("l-pass").value;

    if (!Auth.isEmail(email)) {
        showError("msg-login", "Vui lòng nhập email hợp lệ.", "l-email");
        return;
    }

    if (!password) {
        showError("msg-login", "Vui lòng nhập mật khẩu.", "l-pass");
        return;
    }

    if (email.toLowerCase() === "admin@gmail.com") {
        if (password !== "123456") {
            showError("msg-login", "Email hoặc mật khẩu quản trị không đúng.", "l-pass");
            return;
        }

        sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
        window.location.href = "dashboard.html";
        return;
    }

    var result = Auth.login(email, password);

    if (!result.ok) {
        showError("msg-login", result.error, "l-pass");
        return;
    }

    window.siteToast("Đăng nhập thành công! Chào " + result.user.name + " ✨");
    window.setTimeout(function () { window.location.href = "nguoi-dung.html"; }, 700);
});

// Xử lý đăng ký: kiểm tra từng ô, tạo tài khoản rồi chuyển sang trang người dùng.
formRegister.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("r-name").value;
    var email = document.getElementById("r-email").value;
    var password = document.getElementById("r-pass").value;
    var confirm = document.getElementById("r-confirm").value;

    if (name.trim().length < 2) {
        showError("msg-register", "Họ tên phải có ít nhất 2 ký tự.", "r-name");
        return;
    }

    if (!Auth.isEmail(email.trim())) {
        showError("msg-register", "Email không hợp lệ.", "r-email");
        return;
    }

    if (email.trim().toLowerCase() === "admin@gmail.com") {
        showError("msg-register", "Email này đã được đăng ký.", "r-email");
        return;
    }

    if (password.length < 6) {
        showError("msg-register", "Mật khẩu phải có ít nhất 6 ký tự.", "r-pass");
        return;
    }

    if (password !== confirm) {
        showError("msg-register", "Mật khẩu xác nhận không khớp.", "r-confirm");
        return;
    }

    var result = Auth.register(name, email, password);

    if (!result.ok) {
        showError("msg-register", result.error, "r-email");
        return;
    }

    window.siteToast("Đăng ký thành công! Chào mừng bạn 🌸");
    window.setTimeout(function () { window.location.href = "nguoi-dung.html"; }, 700);
});