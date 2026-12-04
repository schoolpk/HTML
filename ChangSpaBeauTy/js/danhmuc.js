// ===== Trang Danh mục: lọc, tìm kiếm, sắp xếp, đổi kiểu hiển thị và phân trang =====
(function () {
    "use strict";

    var PER_PAGE = 6;
    var $ = function (id) { return document.getElementById(id); };
    var params = new URLSearchParams(window.location.search);
    var cat = params.get("cat") || "Tất cả";
    var all = CSB.getProducts().map(function (product, index) {
        return { p: product, id: index };
    }).filter(function (item) {
        return Array.isArray(item.p) && item.p.length >= 8;
    });
    var page = 1;
    var view = CSB.read("changSpaView", "grid") === "list" ? "list" : "grid";

    var categoryIcons = {
        "Tất cả": "🛍️",
        "Dưỡng da mặt": "🧴",
        "Trang điểm": "💄",
        "Chăm sóc cơ thể": "🌿"
    };

    function make(tag, className, text) {
        var el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined) el.textContent = text;
        return el;
    }

    function safeNumber(value) {
        var n = Number(value);
        return Number.isFinite(n) ? n : 0;
    }

    function getCategories() {
        var result = ["Tất cả"];
        all.forEach(function (item) {
            var name = String(item.p[7] || "Khác").trim();
            if (name && result.indexOf(name) === -1) result.push(name);
        });
        return result;
    }

    var categories = getCategories();
    if (categories.indexOf(cat) === -1) cat = "Tất cả";

    function renderCategories() {
        var box = $("catlist");
        box.textContent = "";

        categories.forEach(function (name) {
            var link = make("a");
            link.href = name === "Tất cả"
                ? "danhmuc.html"
                : "danhmuc.html?cat=" + encodeURIComponent(name);
            if (name === cat) {
                link.classList.add("on");
                link.setAttribute("aria-current", "page");
            }

            var label = make("span", "cat-name",
                (categoryIcons[name] || "•") + " " + name);
            var count = make("span", "cat-count", String(
                name === "Tất cả"
                    ? all.length
                    : all.filter(function (item) { return item.p[7] === name; }).length
            ));
            link.append(label, count);
            box.appendChild(link);
        });
    }

    function filteredProducts() {
        var query = $("q").value.trim().toLocaleLowerCase("vi");
        var range = $("price").value.split("-");
        var min = range[0] === "" ? 0 : safeNumber(range[0]);
        var max = range[1] === "" ? Infinity : safeNumber(range[1]);

        var result = all.filter(function (item) {
            var product = item.p;
            var name = String(product[1] || "").toLocaleLowerCase("vi");
            var category = String(product[7] || "");
            var matchesCategory = cat === "Tất cả" || category === cat;
            var matchesQuery = !query || name.indexOf(query) !== -1 ||
                category.toLocaleLowerCase("vi").indexOf(query) !== -1;
            var price = safeNumber(product[2]);
            return matchesCategory && matchesQuery && price >= min && price <= max;
        });

        var sort = $("sort").value;
        if (sort === "best") result.sort(function (a, b) { return safeNumber(b.p[3]) - safeNumber(a.p[3]); });
        if (sort === "rate") result.sort(function (a, b) { return safeNumber(b.p[4]) - safeNumber(a.p[4]); });
        if (sort === "asc") result.sort(function (a, b) { return safeNumber(a.p[2]) - safeNumber(b.p[2]); });
        if (sort === "desc") result.sort(function (a, b) { return safeNumber(b.p[2]) - safeNumber(a.p[2]); });
        return result;
    }

    function productCard(item) {
        var product = item.p;
        var card = make("article", "pc");

        if (product[5]) {
            card.appendChild(make("span", "badge " + (product[6] || ""), product[5]));
        }

        var imageWrap = make("div", "em");
        if (product[8]) {
            var image = document.createElement("img");
            image.src = product[8];
            image.alt = product[1] || "Ảnh sản phẩm";
            image.loading = "lazy";
            image.onerror = function () {
                image.remove();
                imageWrap.textContent = product[0] || "✨";
            };
            imageWrap.appendChild(image);
        } else {
            imageWrap.textContent = product[0] || "✨";
        }

        var body = make("div", "body");
        var name = make("a", "nm", product[1] || "Sản phẩm");
        name.href = "chitiet.html?id=" + item.id;

        var meta = make("div", "meta",
            "⭐ " + safeNumber(product[4]).toFixed(1) +
            " · Đã bán " + safeNumber(product[3]).toLocaleString("vi-VN"));

        var price = make("div", "pr", CSB.formatPrice(product[2]));
        var actions = make("div", "row");

        var detail = make("a", "btn light small", "Xem chi tiết");
        detail.href = name.href;

        var add = make("button", "btn small", "🛒 Thêm");
        add.type = "button";
        add.setAttribute("aria-label", "Thêm " + (product[1] || "sản phẩm") + " vào giỏ");
        add.addEventListener("click", function () {
            CSB.addToCart(product);
        });

        actions.append(detail, add);
        body.append(name, meta, price, actions);
        card.append(imageWrap, body);
        return card;
    }

    function renderPager(totalPages) {
        var pager = $("pager");
        pager.textContent = "";
        if (totalPages <= 1) return;

        function addButton(label, target, disabled, current) {
            var button = make("button", current ? "on" : "", label);
            button.type = "button";
            button.disabled = !!disabled;
            if (current) button.setAttribute("aria-current", "page");
            button.addEventListener("click", function () {
                page = target;
                render();
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
            pager.appendChild(button);
        }

        addButton("‹", page - 1, page === 1, false);
        for (var i = 1; i <= totalPages; i++) {
            addButton(String(i), i, false, i === page);
        }
        addButton("›", page + 1, page === totalPages, false);
    }

    function render() {
        var products = filteredProducts();
        var totalPages = Math.max(1, Math.ceil(products.length / PER_PAGE));
        if (page > totalPages) page = totalPages;

        $("count").textContent = "Tìm thấy " + products.length + " sản phẩm";
        var grid = $("list");
        grid.textContent = "";
        grid.className = "pgrid" + (view === "list" ? " list" : "");

        $("view").textContent = view === "list" ? "▦ Dạng lưới" : "☰ Dạng danh sách";
        $("view").setAttribute("aria-pressed", String(view === "list"));

        var visible = products.slice((page - 1) * PER_PAGE, page * PER_PAGE);
        if (!visible.length) {
            grid.appendChild(make("p", "empty", all.length === 0
                ? "Chưa có sản phẩm nào. Quản trị viên hãy thêm sản phẩm ở trang quản trị."
                : "Không tìm thấy sản phẩm phù hợp. Hãy thử đổi từ khóa hoặc bộ lọc."));
        } else {
            visible.forEach(function (item) { grid.appendChild(productCard(item)); });
        }

        renderPager(totalPages);
    }

    renderCategories();
    $("crumb-cat").textContent = cat;
    $("title").textContent = cat === "Tất cả" ? "Tất cả sản phẩm" : cat;
    document.title = $("title").textContent + " – ChangSpaBeauTy";

    ["q", "sort", "price"].forEach(function (id) {
        $(id).addEventListener(id === "q" ? "input" : "change", function () {
            page = 1;
            render();
        });
    });

    $("view").addEventListener("click", function () {
        view = view === "list" ? "grid" : "list";
        CSB.write("changSpaView", view);
        render();
    });

    render();
})();
