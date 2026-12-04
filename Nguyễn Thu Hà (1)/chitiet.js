// ===== Trang Chi tiết sản phẩm: thông tin, giỏ hàng, đánh giá và sản phẩm liên quan =====
(function () {
    "use strict";

    var $ = function (id) { return document.getElementById(id); };
    var products = CSB.getProducts();
    var rawId = new URLSearchParams(window.location.search).get("id");
    var id = rawId !== null && /^\d+$/.test(rawId) ? Number(rawId) : -1;
    var product = id >= 0 ? products[id] : null;

    if (!Array.isArray(product) || product.length < 8) {
        $("detail-box").hidden = true;
        $("not-found").hidden = false;
        return;
    }

    var name = String(product[1] || "Sản phẩm");
    var category = String(product[7] || "Khác");
    var price = Number(product[2]) || 0;
    var rating = Math.max(0, Math.min(5, Number(product[4]) || 0));
    var sold = Math.max(0, Number(product[3]) || 0);

    // Nội dung giới thiệu mẫu theo danh mục của dự án.
    var CATEGORY_INFO = {
        "Dưỡng da mặt": [
            "Làm sạch và cấp ẩm dịu nhẹ, giúp da sáng khỏe và mềm mịn mỗi ngày.",
            "Chiết xuất thiên nhiên, glycerin, vitamin E, nước tinh khiết.",
            "Dùng sáng và tối sau bước làm sạch, thoa đều lên da và vỗ nhẹ cho thấm."
        ],
        "Trang điểm": [
            "Chất sản phẩm lên màu chuẩn, bền màu cả ngày và không gây khô.",
            "Sáp tự nhiên, dầu hạt nho, vitamin E, bột màu khoáng.",
            "Thoa lên vùng cần trang điểm, tán đều bằng cọ hoặc đầu ngón tay. Tẩy trang kỹ cuối ngày."
        ],
        "Chăm sóc cơ thể": [
            "Nuôi dưỡng làn da toàn thân, mang lại cảm giác thư giãn như tại spa.",
            "Bơ hạt mỡ, tinh dầu thảo mộc, muối khoáng, vitamin B5.",
            "Dùng sau khi tắm khi da còn hơi ẩm, massage nhẹ nhàng đến khi thấm hoàn toàn."
        ]
    };
    var info = CATEGORY_INFO[category] || [
        "Sản phẩm làm đẹp từ thiên nhiên, an toàn cho mọi loại da.",
        "Thông tin thành phần đang được cập nhật.",
        "Đọc kỹ hướng dẫn trên bao bì trước khi sử dụng."
    ];

    function stars(value) {
        var rounded = Math.max(0, Math.min(5, Math.round(value)));
        return "★".repeat(rounded) + "☆".repeat(5 - rounded);
    }

    function appendProductImage(container, item) {
        if (item[8]) {
            var image = document.createElement("img");
            image.src = item[8];
            image.alt = item[1] || "Ảnh sản phẩm";
            image.onerror = function () {
                image.remove();
                container.textContent = item[0] || "✨";
            };
            container.appendChild(image);
        } else {
            container.textContent = item[0] || "✨";
        }
    }

    // Thông tin cơ bản và đường dẫn điều hướng.
    document.title = name + " – ChangSpaBeauTy";
    $("crumb-cat").textContent = category;
    $("crumb-cat").href = "danhmuc.html?cat=" + encodeURIComponent(category);
    $("crumb-name").textContent = name;
    $("d-name").textContent = name;
    $("d-chip").textContent = category;
    $("d-sold").textContent = "Đã bán " + sold.toLocaleString("vi-VN");

    appendProductImage($("photo"), product);
    if (product[5]) {
        var badge = document.createElement("span");
        badge.className = "badge " + (product[6] || "");
        badge.textContent = product[5];
        $("photo").appendChild(badge);
    }

    // Giá bán và giá gốc tính từ nhãn giảm giá, nếu có.
    $("d-price").textContent = CSB.formatPrice(price);
    var discountMatch = /^-(\d+)%$/.exec(String(product[5] || ""));
    if (discountMatch) {
        var discount = Number(discountMatch[1]);
        if (discount > 0 && discount < 100) {
            var oldPrice = Math.round(price / (1 - discount / 100) / 1000) * 1000;
            var old = document.createElement("s");
            old.textContent = CSB.formatPrice(oldPrice);
            $("d-price").appendChild(old);
        }
    }

    $("t-desc").textContent = info[0];
    $("t-ing").textContent = info[1];
    $("t-use").textContent = info[2];

    // Chọn số lượng, thêm giỏ và mua ngay.
    var quantity = 1;
    var quantityLabel = $("qty-n");

    $("qty-minus").addEventListener("click", function () {
        quantity = Math.max(1, quantity - 1);
        quantityLabel.textContent = quantity;
    });
    $("qty-plus").addEventListener("click", function () {
        if (quantity < 20) {
            quantity += 1;
            quantityLabel.textContent = quantity;
        } else {
            CSB.toast("Tối đa 20 sản phẩm mỗi lần thêm.");
        }
    });
    $("add").addEventListener("click", function () {
        CSB.addToCart(product, quantity);
    });
    $("buy").addEventListener("click", function () {
        CSB.addToCart(product, quantity);
        window.location.href = "giohang.html";
    });

    // Chuyển tab nội dung.
    document.querySelectorAll(".tabbar button[data-tab]").forEach(function (button) {
        button.addEventListener("click", function () {
            document.querySelectorAll(".tabbar button").forEach(function (tab) {
                var active = tab === button;
                tab.classList.toggle("on", active);
                tab.setAttribute("aria-selected", String(active));
            });
            document.querySelectorAll(".panel").forEach(function (panel) {
                panel.classList.toggle("on", panel.id === button.dataset.tab);
            });
        });
    });

    // Đánh giá được lưu riêng theo tên sản phẩm trên trình duyệt.
    var REVIEW_KEY = "changSpaReviews";

    function getReviews() {
        var stored = CSB.read(REVIEW_KEY, {});
        return stored && Array.isArray(stored[name]) ? stored[name] : [];
    }

    function renderReviews() {
        var list = getReviews();
        var box = $("review-list");
        box.textContent = "";
        $("tab-review").textContent = "Đánh giá (" + list.length + ")";

        var average = list.length
            ? list.reduce(function (sum, review) { return sum + Number(review.stars || 0); }, 0) / list.length
            : rating;
        $("d-stars").textContent = stars(average);
        $("d-rate").textContent = average.toFixed(1) +
            (list.length ? " · " + list.length + " đánh giá" : " · Chưa có đánh giá mới");

        if (!list.length) {
            box.textContent = "Chưa có đánh giá nào. Hãy là người đầu tiên!";
            return;
        }

        list.slice().reverse().forEach(function (review) {
            var item = document.createElement("article");
            item.className = "review";
            var heading = document.createElement("b");
            heading.textContent = String(review.name || "Khách hàng") + " ";
            var score = document.createElement("span");
            score.className = "stars";
            score.textContent = stars(Number(review.stars) || 0);
            var date = document.createElement("small");
            date.textContent = " · " + String(review.date || "");
            var content = document.createElement("p");
            content.textContent = String(review.text || "");
            item.append(heading, score, date, content);
            box.appendChild(item);
        });
    }

    $("review-form").addEventListener("submit", function (event) {
        event.preventDefault();
        var reviewerName = $("r-name").value.trim();
        var reviewText = $("r-text").value.trim();
        var score = Number($("r-stars").value);
        var error = $("r-err");

        if (reviewerName.length < 2) {
            error.textContent = "Vui lòng nhập tên (ít nhất 2 ký tự).";
            $("r-name").focus();
            return;
        }
        if (reviewText.length < 10) {
            error.textContent = "Nội dung đánh giá cần ít nhất 10 ký tự.";
            $("r-text").focus();
            return;
        }

        var stored = CSB.read(REVIEW_KEY, {});
        if (!stored || typeof stored !== "object" || Array.isArray(stored)) stored = {};
        if (!Array.isArray(stored[name])) stored[name] = [];
        stored[name].push({
            name: reviewerName,
            stars: Math.max(1, Math.min(5, score)),
            text: reviewText,
            date: new Date().toLocaleDateString("vi-VN")
        });

        if (!CSB.write(REVIEW_KEY, stored)) {
            error.textContent = "Không thể lưu đánh giá trên trình duyệt này. Vui lòng thử lại.";
            return;
        }

        error.textContent = "";
        event.target.reset();
        renderReviews();
        CSB.toast("Cảm ơn bạn đã đánh giá! 🌸");
    });

    renderReviews();

    // Hiển thị tối đa bốn sản phẩm khác trong cùng danh mục.
    var relatedBox = $("related");
    var related = products.map(function (item, index) {
        return { p: item, id: index };
    }).filter(function (item) {
        return item.id !== id && Array.isArray(item.p) && item.p[7] === category;
    }).slice(0, 4);

    related.forEach(function (item) {
        var card = document.createElement("article");
        card.className = "pc";
        var image = document.createElement("div");
        image.className = "em";
        appendProductImage(image, item.p);

        var link = document.createElement("a");
        link.className = "nm";
        link.href = "chitiet.html?id=" + item.id;
        link.textContent = item.p[1] || "Sản phẩm";

        var productPrice = document.createElement("div");
        productPrice.className = "pr";
        productPrice.textContent = CSB.formatPrice(item.p[2]);

        card.append(image, link, productPrice);
        relatedBox.appendChild(card);
    });

    if (!related.length) $("related-box").hidden = true;
})();
