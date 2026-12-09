// ===== Trang Danh mục: lọc, tìm kiếm, sắp xếp, đổi kiểu hiển thị và phân trang =====
(function () {
    "use strict";

    var PER_PAGE = 6;
    var $ = CSB.$;
    var make = CSB.make;
    var params = new URLSearchParams(window.location.search);
    var cat = params.get("cat") || "Tất cả";
    var all = CSB.getProducts().map(function (product) {
        return { p: product, id: product.id };
    });
    var page = 1;
    var view = CSB.read(CSB.KEYS.view, "grid") === "list" ? "list" : "grid";

    var categoryIcons = CSB.CATEGORY_ICONS;

    function safeNumber(value) {
        var n = Number(value);
        return Number.isFinite(n) ? n : 0;
    }

    function getCategories() {
        var result = ["Tất cả"];
        all.forEach(function (item) {
            var name = String(item.p.category || "Khác").trim();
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
                    : all.filter(function (item) { return item.p.category === name; }).length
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
            var name = String(product.name || "").toLocaleLowerCase("vi");
            var category = String(product.category || "");
            var matchesCategory = cat === "Tất cả" || category === cat;
            var matchesQuery = !query || name.indexOf(query) !== -1 ||
                category.toLocaleLowerCase("vi").indexOf(query) !== -1;
            var price = safeNumber(product.price);
            return matchesCategory && matchesQuery && price >= min && price <= max;
        });

        var sort = $("sort").value;
        if (sort === "best") result.sort(function (a, b) { return safeNumber(b.p.sold) - safeNumber(a.p.sold); });
        if (sort === "rate") result.sort(function (a, b) { return safeNumber(b.p.rating) - safeNumber(a.p.rating); });
        if (sort === "asc") result.sort(function (a, b) { return safeNumber(a.p.price) - safeNumber(b.p.price); });
        if (sort === "desc") result.sort(function (a, b) { return safeNumber(b.p.price) - safeNumber(a.p.price); });
        return result;
    }

    function productCard(item) {
        var product = item.p;
        var card = make("article", "pc");

        if (product.badge) {
            card.appendChild(make("span", "badge " + (product.badgeClass || ""), product.badge));
        }

        var imageWrap = make("div", "em");
        CSB.setProductImage(imageWrap, product, product.name, true);

        var body = make("div", "body");
        var name = make("a", "nm", product.name || "Sản phẩm");
        name.href = "chitiet.html?id=" + encodeURIComponent(item.id);

        var meta = make("div", "meta",
            "⭐ " + safeNumber(product.rating).toFixed(1) +
            " · Đã bán " + safeNumber(product.sold).toLocaleString("vi-VN"));

        var price = make("div", "pr", CSB.formatPrice(product.price));
        var actions = make("div", "row");

        var detail = make("a", "btn light small", "Xem chi tiết");
        detail.href = name.href;

        var add = make("button", "btn small", "🛒 Thêm");
        add.type = "button";
        add.setAttribute("aria-label", "Thêm " + (product.name || "sản phẩm") + " vào giỏ");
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
        CSB.write(CSB.KEYS.view, view);
        render();
    });

    render();
})();
