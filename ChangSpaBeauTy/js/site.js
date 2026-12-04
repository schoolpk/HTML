// ===== SITE.JS: CÁC CHỨC NĂNG DÙNG CHUNG WEBSITE =====
// Chế độ sáng/tối lưu ở khóa changSpaTheme dưới dạng chuỗi thường ("light" | "dark"); common.js dùng cùng định dạng.
(function () {
    var toastTimer = null;

    // Hiển thị thông báo
    window.siteToast = function (message) {
        var toast = document.getElementById("system-toast") ||
                    document.getElementById("toast");

        if (!toast) {
            alert(message);
            return;
        }

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);
    };

    // Xử lý nút chuyển trang
    document.addEventListener("click", function (event) {
        var button = event.target.closest("[data-go]");

        if (button) {
            window.location.href = button.getAttribute("data-go");
        }
    });

    // Chuyển chế độ sáng / tối
    var themeButton = document.getElementById("theme-toggle");
    var savedTheme = localStorage.getItem("changSpaTheme") || "light";

    document.documentElement.setAttribute("data-theme", savedTheme);

    function updateThemeButton() {
        var theme = document.documentElement.getAttribute("data-theme");

        themeButton.textContent = theme === "dark" ? "☀️ Sáng" : "🌙 Tối";
        themeButton.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }

    if (themeButton) {
        updateThemeButton();

        themeButton.addEventListener("click", function () {
            var currentTheme = document.documentElement.getAttribute("data-theme");
            var newTheme = currentTheme === "dark" ? "light" : "dark";

            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("changSpaTheme", newTheme);
            updateThemeButton();
        });
    }
})();
