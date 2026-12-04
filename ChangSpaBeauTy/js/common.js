// ===== Tiện ích dùng chung cho trang Danh mục / Chi tiết: giỏ hàng, giao diện sáng/tối, thông báo =====
// Sản phẩm CHỈ lấy từ trang quản trị (khóa changSpaProducts); không còn dữ liệu mẫu tự nạp.
var CSB = (function () {
    var PRODUCT_KEY = "changSpaProducts", CART_KEY = "changSpaCart", THEME_KEY = "changSpaTheme";
    // Mỗi sản phẩm: [emoji, tên, giá, đã bán, đánh giá, nhãn, màu nhãn, danh mục, link ảnh] (giống trang chủ và trang quản trị)
    var COUPONS = {
        WELCOME10: { type: "pct", value: 10, text: "Giảm 10% cho đơn đầu tiên" },
        SPA20: { type: "pct", value: 20, text: "Giảm 20% cho đơn từ 500.000đ", min: 500000 },
        FREESHIP: { type: "ship", value: 0, text: "Miễn phí vận chuyển" }
    };
    function read(key, fallback) { try { var v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; } catch (e) { return fallback; } }
    function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } }
    function formatPrice(n) { return (Number(n) || 0).toLocaleString("vi-VN") + "đ"; }
    var toastTimer;
    function toast(message) {
        var el = document.getElementById("system-toast");
        if (!el) { el = document.createElement("div"); el.id = "system-toast"; el.className = "system-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
        el.textContent = message; el.classList.add("show");
        clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
    }
    function getCart() { var c = read(CART_KEY, []); return Array.isArray(c) ? c : []; }
    function saveCart(cart) { write(CART_KEY, cart); updateBadge(); }
    function updateBadge() {
        var n = getCart().reduce(function (s, i) { return s + i.qty; }, 0);
        document.querySelectorAll(".cart-count").forEach(function (b) { b.textContent = n; });
    }
    // Thêm sản phẩm vào giỏ (qty mặc định 1): nếu đã có thì cộng dồn số lượng
    function addToCart(product, qty) {
        qty = qty || 1;
        var cart = getCart(), found = cart.filter(function (i) { return i.name === product[1]; })[0];
        if (found) { found.qty += qty; } else { cart.push({ emoji: product[0] || "", name: product[1], price: product[2], qty: qty }); }
        saveCart(cart); toast("Đã thêm “" + product[1] + "” vào giỏ hàng 🛒");
    }

    // Giao diện sáng/tối: lưu dạng chuỗi thường ("light" | "dark"), cùng định dạng với site.js
    function getTheme() { try { return localStorage.getItem(THEME_KEY) || ""; } catch (e) { return ""; } }
    function applyTheme(t) { if (t) { document.documentElement.setAttribute("data-theme", t); } }
    applyTheme(getTheme());
    function initTheme() {
        var btn = document.getElementById("theme-toggle"); if (!btn) { return; }
        function isDark() { var c = document.documentElement.getAttribute("data-theme"); return c === "dark" || (!c && matchMedia("(prefers-color-scheme:dark)").matches); }
        function label() { btn.textContent = isDark() ? "☀️ Sáng" : "🌙 Tối"; }
        btn.addEventListener("click", function () {
            var next = isDark() ? "light" : "dark";
            applyTheme(next);
            try { localStorage.setItem(THEME_KEY, next); } catch (e) { }
            label();
        });
        label();
    }
    document.addEventListener("DOMContentLoaded", function () { updateBadge(); initTheme(); });
    return { read: read, write: write, formatPrice: formatPrice, toast: toast, getCart: getCart, saveCart: saveCart, addToCart: addToCart,
             getProducts: function () { var p = read(PRODUCT_KEY, []); return Array.isArray(p) ? p : []; }, COUPONS: COUPONS };
})();
