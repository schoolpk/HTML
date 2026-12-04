// ===== Tiện ích dùng chung cho các trang mới: giỏ hàng, giao diện sáng/tối, thông báo =====
var CSB = (function () {
    var PRODUCT_KEY = "changSpaProducts", CART_KEY = "changSpaCart", THEME_KEY = "changSpaTheme";
    // Mỗi sản phẩm: [emoji, tên, giá, đã bán, đánh giá, nhãn, màu nhãn, danh mục, link ảnh] (giống trang chủ và trang quản trị)
    var SAMPLE = [
        ["🧴", "Sữa rửa mặt trà xanh", 129000, 2400, 4.8, "-20%", "hot", "Dưỡng da mặt", ""],
        ["💧", "Serum Vitamin C", 289000, 1800, 4.9, "Hot", "hot", "Dưỡng da mặt", ""],
        ["🌸", "Kem dưỡng ẩm hoa hồng", 199000, 950, 4.7, "Mới", "new", "Dưỡng da mặt", ""],
        ["☀️", "Kem chống nắng SPF50", 175000, 3100, 4.8, "-15%", "hot", "Dưỡng da mặt", ""],
        ["💦", "Toner cấp ẩm diếp cá", 149000, 1200, 4.6, "", "", "Dưỡng da mặt", ""],
        ["🧖", "Mặt nạ đất sét", 119000, 870, 4.5, "Mới", "new", "Dưỡng da mặt", ""],
        ["💄", "Son lì cam đất", 159000, 4200, 4.9, "Hot", "hot", "Trang điểm", ""],
        ["🎀", "Phấn má hồng", 119000, 780, 4.6, "-10%", "hot", "Trang điểm", ""],
        ["👁️", "Mascara chống trôi", 149000, 1300, 4.7, "Mới", "new", "Trang điểm", ""],
        ["✏️", "Kẻ mày tự nhiên", 79000, 2600, 4.5, "", "", "Trang điểm", ""],
        ["🧼", "Sữa tắm thảo mộc", 99000, 2100, 4.6, "", "", "Chăm sóc cơ thể", ""],
        ["🌿", "Dưỡng thể bơ hạt mỡ", 179000, 1500, 4.8, "-25%", "hot", "Chăm sóc cơ thể", ""],
        ["🕯️", "Muối tắm thư giãn", 89000, 640, 4.5, "Mới", "new", "Chăm sóc cơ thể", ""]
    ];
    var COUPONS = {
        WELCOME10: { type: "pct", value: 10, text: "Giảm 10% cho đơn đầu tiên" },
        SPA20: { type: "pct", value: 20, text: "Giảm 20% cho đơn từ 500.000đ", min: 500000 },
        FREESHIP: { type: "ship", value: 0, text: "Miễn phí vận chuyển" }
    };
    function read(key, fallback) { try { var v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; } catch (e) { return fallback; } }
    function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } }
    // Lần đầu mở (chưa có dữ liệu) thì nạp sản phẩm mẫu để trang không bị trống
    if (localStorage.getItem(PRODUCT_KEY) === null) { write(PRODUCT_KEY, SAMPLE); }
    function formatPrice(n) { return (Number(n) || 0).toLocaleString("vi-VN") + "đ"; }
    var toastTimer;
    function toast(message) {
        var el = document.getElementById("system-toast");
        if (!el) { el = document.createElement("div"); el.id = "system-toast"; el.className = "system-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
        el.textContent = message; el.classList.add("show");
        clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
    }
    function getCart() { return read(CART_KEY, []); }
    function saveCart(cart) { write(CART_KEY, cart); updateBadge(); }
    function updateBadge() {
        var n = getCart().reduce(function (s, i) { return s + i.qty; }, 0);
        document.querySelectorAll(".cart-count").forEach(function (b) { b.textContent = n; });
    }
    // Thêm sản phẩm vào giỏ (qty mặc định 1): nếu đã có thì cộng dồn số lượng
    function addToCart(product, qty) {
        qty = qty || 1;
        var cart = getCart(), found = cart.filter(function (i) { return i.name === product[1]; })[0];
        if (found) { found.qty += qty; } else { cart.push({ emoji: product[0] || "✨", name: product[1], price: product[2], qty: qty }); }
        saveCart(cart); toast("Đã thêm “" + product[1] + "” vào giỏ hàng 🛒");
    }
    function applyTheme(t) { if (t) { document.documentElement.setAttribute("data-theme", t); } }
    applyTheme(read(THEME_KEY, ""));
    function initTheme() {
        var btn = document.getElementById("theme-toggle"); if (!btn) { return; }
        function isDark() { var c = document.documentElement.getAttribute("data-theme"); return c === "dark" || (!c && matchMedia("(prefers-color-scheme:dark)").matches); }
        function label() { btn.textContent = isDark() ? "☀️ Sáng" : "🌙 Tối"; }
        btn.addEventListener("click", function () { var next = isDark() ? "light" : "dark"; applyTheme(next); write(THEME_KEY, next); label(); });
        label();
    }
    document.addEventListener("DOMContentLoaded", function () { updateBadge(); initTheme(); });
    return { read: read, write: write, formatPrice: formatPrice, toast: toast, getCart: getCart, saveCart: saveCart, addToCart: addToCart,
             getProducts: function () { return read(PRODUCT_KEY, []); }, COUPONS: COUPONS };
})();
