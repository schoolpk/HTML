// ===== common.js: lõi dùng chung cho MỌI trang (nạp trước mọi file JS khác) =====
// Gồm: khóa localStorage, tiện ích DOM/định dạng, thông báo, quyền admin, sản phẩm, giỏ hàng,
// giao diện sáng/tối, nút chuyển trang (data-go) và nạp danh sách sản phẩm từ images/products.js.
//
// Mỗi sản phẩm là một đối tượng có mã (id) riêng, không đổi:
//   { id, icon, name, price, sold, rating, badge, badgeClass, category, image }
// Sản phẩm CHỈ lấy từ trang quản trị (khóa changSpaProducts); không có dữ liệu mẫu tự nạp.
var CSB = (function () {
    "use strict";

    // Mọi khóa localStorage/sessionStorage dùng chung nằm ở đây để không gõ sai chữ.
    var KEYS = {
        products: "changSpaProducts",
        seedVersion: "changSpaSeedVersion",
        cart: "changSpaCart",
        orders: "changSpaOrders",
        contacts: "changSpaContacts",
        reviews: "changSpaReviews",
        view: "changSpaView",
        theme: "changSpaTheme",
        admin: "changSpaAdminAuthenticated" // sessionStorage
    };

    var CATEGORY_ICONS = {
        "Tất cả": "🛍️",
        "Dưỡng da mặt": "🧴",
        "Trang điểm": "💄",
        "Chăm sóc cơ thể": "🌿"
    };

    // ---------- Đọc / ghi localStorage ----------
    function read(key, fallback) {
        try {
            var value = JSON.parse(localStorage.getItem(key));
            return value === null || value === undefined ? fallback : value;
        } catch (e) { return fallback; }
    }

    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }

    // ---------- Tiện ích DOM / định dạng ----------
    function $(id) { return document.getElementById(id); }

    // Tạo phần tử; nội dung luôn gán bằng textContent nên dữ liệu người dùng nhập không bị hiểu thành HTML.
    function make(tag, className, text) {
        var el = document.createElement(tag);
        if (className) { el.className = className; }
        if (text !== undefined) { el.textContent = text; }
        return el;
    }

    function formatPrice(n) { return (Number(n) || 0).toLocaleString("vi-VN") + "đ"; }

    // dd/mm/yyyy hh:mm ("" nếu ngày không hợp lệ)
    function formatTime(iso) {
        var date = new Date(iso);
        if (isNaN(date)) { return ""; }
        function pad(number) { return (number < 10 ? "0" : "") + number; }
        return pad(date.getDate()) + "/" + pad(date.getMonth() + 1) + "/" + date.getFullYear() + " " +
            pad(date.getHours()) + ":" + pad(date.getMinutes());
    }

    // "Sữa rửa mặt Đào!" -> "sua-rua-mat-dao"
    function slugify(text) {
        return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d")
            .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    }

    // Ảnh sản phẩm: có link ảnh thì hiện ảnh (lỗi tải ảnh thì quay về emoji), không thì hiện emoji.
    function setProductImage(container, product, alt, lazy) {
        var emoji = product.icon || "✨";
        if (!product.image) { container.appendChild(document.createTextNode(emoji)); return; }
        var image = document.createElement("img");
        image.src = product.image;
        image.alt = alt || product.name || "Ảnh sản phẩm";
        if (lazy) { image.loading = "lazy"; }
        image.onerror = function () {
            image.remove();
            container.insertBefore(document.createTextNode(emoji), container.firstChild);
        };
        container.appendChild(image);
    }

    // ---------- Thông báo ----------
    var toastTimer;
    function toast(message) {
        var el = $("system-toast") || $("toast");
        if (!el) {
            el = make("div", "system-toast");
            el.id = "system-toast";
            el.setAttribute("role", "status");
            document.body.appendChild(el);
        }
        el.textContent = message;
        el.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
    }

    // ---------- Quyền admin (cờ ở sessionStorage, đặt khi đăng nhập admin ở trang chủ) ----------
    function isAdmin() {
        try { return sessionStorage.getItem(KEYS.admin) === "true"; } catch (e) { return false; }
    }
    function setAdmin() {
        try { sessionStorage.setItem(KEYS.admin, "true"); } catch (e) { }
    }
    function adminLogout() {
        try { sessionStorage.removeItem(KEYS.admin); } catch (e) { }
        window.location.href = "index.html";
    }
    // Trang quản trị gọi hàm này đầu tiên: không phải admin thì về trang chủ và mở popup đăng nhập.
    function guardAdmin() {
        if (isAdmin()) { return true; }
        window.location.replace("index.html#login");
        return false;
    }

    // ---------- Sản phẩm ----------
    function newProductId() { return "sp-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }

    // Chuẩn hóa một sản phẩm về dạng đối tượng. Nhận cả dạng mảng cũ
    // [emoji, tên, giá, đã bán, đánh giá, nhãn, màu nhãn, danh mục, ảnh] (và dạng cũ hơn thiếu emoji).
    // Sản phẩm cũ chưa có mã được gán mã cố định tạo từ tên + danh mục (giống nhau trên mọi máy).
    function normalizeProduct(raw, usedIds) {
        var p = raw;
        if (Array.isArray(raw)) {
            var a = raw.length === 8 ? [""].concat(raw) : raw;
            p = { icon: a[0], name: a[1], price: a[2], sold: a[3], rating: a[4], badge: a[5], badgeClass: a[6], category: a[7], image: a[8] };
        }
        if (!p || typeof p !== "object" || !String(p.name || "").trim()) { return null; }

        var product = {
            id: String(p.id || ""),
            icon: String(p.icon || ""),
            name: String(p.name).trim(),
            price: Number(p.price) || 0,
            sold: Number(p.sold) || 0,
            rating: Number(p.rating) || 0,
            badge: String(p.badge || ""),
            badgeClass: String(p.badgeClass || ""),
            category: String(p.category || "Khác").trim() || "Khác",
            image: String(p.image || "")
        };
        if (!product.id) {
            var base = "sp-" + (slugify(product.name + " " + product.category) || "san-pham");
            var id = base;
            for (var n = 2; usedIds[id]; n++) { id = base + "-" + n; }
            product.id = id;
        }
        return product;
    }

    function normalizeProducts(list) {
        var used = {};
        var out = [];
        list.forEach(function (raw) {
            var product = normalizeProduct(raw, used);
            if (!product) { return; }
            // Trùng mã (dữ liệu hỏng hoặc sao chép tay): tạo mã mới cho bản sau.
            if (used[product.id]) { product.id = newProductId(); }
            used[product.id] = true;
            out.push(product);
        });
        return out;
    }

    // Danh sách sản phẩm (luôn là đối tượng có mã). Dữ liệu dạng cũ được chuyển đổi và lưu lại một lần.
    function getProducts() {
        var raw = read(KEYS.products, []);
        if (!Array.isArray(raw)) { return []; }
        var list = normalizeProducts(raw);
        if (JSON.stringify(list) !== JSON.stringify(raw)) { write(KEYS.products, list); }
        return list;
    }

    function saveProducts(list) { return write(KEYS.products, list); }

    function getProduct(id) {
        return getProducts().filter(function (p) { return p.id === id; })[0];
    }

    // Dọn sản phẩm mẫu cũ (do bản trước tự nạp): chỉ xóa mục khớp đúng tên mẫu, có emoji và không có ảnh.
    function purgeSamples() {
        var NAMES = ["Sữa rửa mặt trà xanh", "Serum Vitamin C", "Kem dưỡng ẩm hoa hồng", "Kem chống nắng SPF50", "Toner cấp ẩm diếp cá", "Mặt nạ đất sét", "Son lì cam đất", "Phấn má hồng", "Mascara chống trôi", "Kẻ mày tự nhiên", "Sữa tắm thảo mộc", "Dưỡng thể bơ hạt mỡ", "Muối tắm thư giãn"];
        var data = read(KEYS.products, null);
        if (!Array.isArray(data)) { return; }
        var kept = data.filter(function (raw) {
            var p = normalizeProduct(raw, {});
            return !(p && p.icon && !p.image && NAMES.indexOf(p.name) >= 0);
        });
        if (kept.length !== data.length) { write(KEYS.products, kept); }
    }

    // Nạp sản phẩm từ images/products.js (do dashboard tự ghi) khi file có phiên bản mới.
    function seedProducts() {
        if (typeof CHANGSPA_SEED === "undefined" || !Array.isArray(CHANGSPA_SEED.products)) { return; }
        if (CHANGSPA_SEED.version === "0") { return; }
        if (localStorage.getItem(KEYS.seedVersion) === String(CHANGSPA_SEED.version)) { return; }
        write(KEYS.products, normalizeProducts(CHANGSPA_SEED.products));
        localStorage.setItem(KEYS.seedVersion, String(CHANGSPA_SEED.version));
    }

    try { purgeSamples(); seedProducts(); } catch (e) { }

    // ---------- Giỏ hàng ----------
    // Mỗi mục: { id, name, price (giá lúc thêm, chỉ để so sánh), qty }
    // Mục cũ (chưa có id) được gán id nếu tìm được sản phẩm khớp theo khóa "tên|danh mục" hoặc theo tên.
    function legacyMatch(item, products) {
        return products.filter(function (p) {
            return item.key ? p.name + "|" + p.category === item.key : p.name === item.name;
        })[0];
    }

    function getCart() {
        var cart = read(KEYS.cart, []);
        if (!Array.isArray(cart)) { return []; }
        var changed = false;
        var products = null;
        cart.forEach(function (item) {
            if (item.id) { return; }
            products = products || getProducts();
            var match = legacyMatch(item, products);
            if (match) { item.id = match.id; delete item.key; delete item.emoji; changed = true; }
        });
        if (changed) { write(KEYS.cart, cart); }
        return cart;
    }
    function saveCart(cart) { write(KEYS.cart, cart); updateBadge(); }
    function updateBadge() {
        var n = getCart().reduce(function (s, i) { return s + i.qty; }, 0);
        document.querySelectorAll(".cart-count").forEach(function (b) { b.textContent = n; });
    }

    // Sản phẩm hiện tại ứng với một mục trong giỏ (undefined nếu đã bị xóa).
    function findProduct(item) {
        return item.id ? getProduct(item.id) : legacyMatch(item, getProducts());
    }

    // Thêm sản phẩm vào giỏ (qty mặc định 1): nếu đã có thì cộng dồn số lượng
    function addToCart(product, qty) {
        qty = qty || 1;
        var cart = getCart();
        var found = cart.filter(function (i) { return i.id === product.id; })[0];
        if (found) { found.qty += qty; } else { cart.push({ id: product.id, name: product.name, price: product.price, qty: qty }); }
        saveCart(cart);
        toast("Đã thêm “" + product.name + "” vào giỏ hàng 🛒");
    }

    // ---------- Giao diện sáng/tối ----------
    // Lưu dạng chuỗi thường ("light" | "dark"). Chưa chọn thì theo cài đặt của hệ điều hành (CSS prefers-color-scheme).
    function applyTheme(theme) { if (theme) { document.documentElement.setAttribute("data-theme", theme); } }
    function isDark() {
        var current = document.documentElement.getAttribute("data-theme");
        return current === "dark" || (!current && matchMedia("(prefers-color-scheme: dark)").matches);
    }
    try { applyTheme(localStorage.getItem(KEYS.theme) || ""); } catch (e) { }

    function initTheme() {
        var button = $("theme-toggle");
        if (!button) { return; }
        function refresh() {
            button.textContent = isDark() ? "☀️ Sáng" : "🌙 Tối";
            button.setAttribute("aria-pressed", String(isDark()));
        }
        button.addEventListener("click", function () {
            var next = isDark() ? "light" : "dark";
            applyTheme(next);
            try { localStorage.setItem(KEYS.theme, next); } catch (e) { }
            refresh();
        });
        refresh();
    }

    // ---------- Dải quảng cáo đầu trang (thay thanh "Miễn phí vận chuyển · COD" cũ) ----------
    // Các ảnh sản phẩm trong thư mục images/ nối đuôi nhau từ trái sang phải và chạy liên tục (rê chuột thì dừng).
    // Ảnh lấy từ danh sách sản phẩm vì trình duyệt không liệt kê được nội dung thư mục.
    // Dải rộng hết trang, cao bằng header. Chưa có ảnh nào thì giữ nguyên thanh thông điệp cũ.
    function initTopBanner() {
        var bar = document.querySelector(".ad");
        var header = document.querySelector("header");
        if (!bar || !header) { return; }

        var ads = getProducts().filter(function (p) { return /^images\//.test(p.image); });
        if (!ads.length) { return; }

        var GAP = 10;     // khoảng cách giữa các ảnh (px)
        var PAD = 6;      // đệm trên/dưới dải (px)
        var SPEED = 45;   // tốc độ chạy (px/giây)
        var still = matchMedia("(prefers-reduced-motion: reduce)").matches; // không chạy, cho cuộn tay

        var track = make("div", "ad-track");
        bar.textContent = "";
        bar.classList.add("is-marquee");
        if (still) { bar.classList.add("is-static"); }
        bar.setAttribute("role", "region");
        bar.setAttribute("aria-label", "Quảng cáo sản phẩm");
        bar.appendChild(track);

        function tile(p, size, interactive) {
            var link = make("a", "ad-tile");
            link.href = "chitiet.html?id=" + encodeURIComponent(p.id);
            link.style.width = link.style.height = size + "px";
            var image = make("img");
            image.src = p.image;
            image.alt = "";
            var caption = make("span", "ad-cap");
            caption.appendChild(make("b", "", p.name));
            caption.appendChild(make("small", "", formatPrice(p.price)));
            link.appendChild(image);
            link.appendChild(caption);
            if (interactive) {
                link.setAttribute("aria-label", p.name + ", " + formatPrice(p.price));
            } else {
                // Các bản lặp chỉ để vòng chạy liền mạch: không cho focus và ẩn khỏi trình đọc màn hình.
                link.setAttribute("aria-hidden", "true");
                link.tabIndex = -1;
                link.inert = true;
            }
            return link;
        }

        var lastKey = "";
        function layout() {
            var height = header.offsetHeight || 127;
            var size = Math.max(64, height - PAD * 2);
            var setWidth = ads.length * (size + GAP);
            var viewport = bar.clientWidth || window.innerWidth;
            var copies = still ? 1 : Math.ceil(viewport / setWidth) + 1;
            var key = height + "|" + copies;
            if (key === lastKey) { return; }
            lastKey = key;

            bar.style.height = height + "px";
            track.textContent = "";
            for (var c = 0; c < copies; c++) {
                ads.forEach(function (p) { track.appendChild(tile(p, size, c === 0)); });
            }
            track.style.setProperty("--ad-shift", -setWidth + "px");
            track.style.setProperty("--ad-time", (setWidth / SPEED) + "s");
        }
        layout();

        var resizeTimer;
        window.addEventListener("resize", function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(layout, 150);
        });
        if (window.ResizeObserver) { new ResizeObserver(layout).observe(header); }
    }

        // Nút có data-go="trang.html#neo" chuyển trang khi bấm.
    document.addEventListener("click", function (event) {
        var button = event.target.closest("[data-go]");
        if (button) { window.location.href = button.getAttribute("data-go"); }
    });

    document.addEventListener("DOMContentLoaded", function () { updateBadge(); initTheme(); initTopBanner(); });

    return {
        KEYS: KEYS, CATEGORY_ICONS: CATEGORY_ICONS,
        read: read, write: write, $: $, make: make, formatPrice: formatPrice, formatTime: formatTime, slugify: slugify,
        setProductImage: setProductImage, toast: toast,
        isAdmin: isAdmin, setAdmin: setAdmin, adminLogout: adminLogout, guardAdmin: guardAdmin,
        newProductId: newProductId, normalizeProducts: normalizeProducts, getProducts: getProducts, getProduct: getProduct, saveProducts: saveProducts,
        findProduct: findProduct, getCart: getCart, saveCart: saveCart, addToCart: addToCart
    };
})();
