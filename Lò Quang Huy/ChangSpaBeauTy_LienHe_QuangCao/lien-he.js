// Kiểm tra đủ file dữ liệu cần thiết; nếu thiếu thì báo rõ cho người dùng thay vì để trang im lặng.
(function () {
    var missing = [];
    if (typeof ContactStore === "undefined") { missing.push("lien-he-data.js"); }
    if (typeof AdsConfig === "undefined") { missing.push("quang-cao-data.js"); }
    if (typeof VoucherWallet === "undefined") { missing.push("voucher-wallet.js"); }
    if (missing.length === 0) { return; }
    var box = document.createElement("div");
    box.setAttribute("role", "alert");
    box.style.cssText = "margin:16px;padding:14px 18px;border-radius:14px;background:#fff3cd;color:#664d03;font:700 14px Nunito,Arial,sans-serif";
    box.textContent = "Thiếu file: " + missing.join(", ") + ". Hãy đặt cùng thư mục với trang này rồi tải lại.";
    document.body.insertBefore(box, document.body.firstChild);
})();

// ===== Cài đặt: khớp với trang chủ và trang quản trị =====
var PRODUCTS_KEY = "changSpaProducts";     // danh sách sản phẩm (dùng chung với trang chủ)
var CONTACTS_KEY = "changSpaContacts";     // tin nhắn khách gửi từ biểu mẫu liên hệ
var toastTimer;

function $(id) { return document.getElementById(id); }

// Tạo một phần tử HTML với class và nội dung văn bản nếu được truyền vào.
function make(tagName, className, text) {
    var element = document.createElement(tagName);
    if (className) { element.className = className; }
    if (text !== undefined) { element.textContent = text; }
    return element;
}

function formatPrice(price) {
    return (Number(price) || 0).toLocaleString("vi-VN") + "đ";
}

// Hiển thị thông báo tạm thời ở đầu trang.
function showToast(message) {
    var toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
        toast.classList.remove("show");
    }, 2600);
}

// ===== Nút Đăng nhập / Đăng ký: mở popup ở trang chủ =====
$("go-login").addEventListener("click", function () {
    window.location.href = "index.html#dang-nhap";
});
$("go-register").addEventListener("click", function () {
    window.location.href = "index.html#dang-ky";
});

// ===== Chức năng 1: Trình chiếu quảng cáo tự động (Slideshow) =====
// Banner còn hiệu lực hay không (không có startsAt/endsAt = luôn hiệu lực).
function getState(item, now) {
    if (item.startsAt && now < new Date(item.startsAt)) { return "upcoming"; }
    if (item.endsAt && now > new Date(item.endsAt)) { return "expired"; }
    return "active";
}

// Dựng các slide từ AdsConfig.banners (chỉ banner đang hiệu lực); luôn có ít nhất 1 slide.
function buildSlides() {
    var now = new Date();
    var banners = AdsConfig.banners.filter(function (banner) { return getState(banner, now) === "active"; });
    if (banners.length === 0) {
        banners = [{ kicker: "CHANGSPABEAUTY", title: "Chăm sóc vẻ đẹp tự nhiên", text: "Khám phá sản phẩm làm đẹp thuần chất từ thiên nhiên.", icon: "✨", ctaText: "Xem sản phẩm", ctaHref: "index.html#sp" }];
    }

    banners.forEach(function (banner, index) {
        var slide = make("article", "lh-slide s" + (index % 3 + 1));
        slide.setAttribute("aria-label", "Quảng cáo " + (index + 1) + " trên " + banners.length);

        var text = make("div", "lh-slide-text");
        text.appendChild(make("p", "lh-kicker", banner.kicker));
        text.appendChild(make("h2", "", banner.title));
        text.appendChild(make("p", "", banner.text));
        var cta = make("a", "lh-cta", banner.ctaText);
        cta.href = banner.ctaHref;
        text.appendChild(cta);
        slide.appendChild(text);

        if (banner.image) {
            var picture = make("img", "lh-slide-img");
            picture.src = banner.image;
            picture.alt = "";
            slide.appendChild(picture);
        } else {
            var icon = make("div", "lh-slide-icon", banner.icon);
            icon.setAttribute("aria-hidden", "true");
            slide.appendChild(icon);
        }
        $("slider-track").appendChild(slide);
    });
}
buildSlides();

var slideTrack = $("slider-track");
var slideCount = slideTrack.children.length;
var slideIndex = 0;
var slideTimer = null;
var dotButtons = [];

// Tạo các nút chấm tròn tương ứng với từng slide.
function buildDots() {
    for (var i = 0; i < slideCount; i++) {
        (function (position) {
            var dot = make("button", "lh-dot");
            dot.type = "button";
            dot.setAttribute("aria-label", "Quảng cáo " + (position + 1));
            dot.addEventListener("click", function () {
                goToSlide(position);
                startSlider();
            });
            $("slider-dots").appendChild(dot);
            dotButtons.push(dot);
        })(i);
    }
}

// Chuyển đến slide có vị trí chỉ định (quay vòng khi vượt quá đầu/cuối).
function goToSlide(position) {
    slideIndex = (position + slideCount) % slideCount;
    slideTrack.style.transform = "translateX(" + (-slideIndex * 100) + "%)";

    for (var i = 0; i < slideCount; i++) {
        var active = i === slideIndex;
        dotButtons[i].classList.toggle("on", active);
        if (active) { dotButtons[i].setAttribute("aria-current", "true"); } else { dotButtons[i].removeAttribute("aria-current"); }
        slideTrack.children[i].setAttribute("aria-hidden", String(!active));
        slideTrack.children[i].inert = !active; // slide đang ẩn không nhận focus bàn phím (tránh làm khung banner bị trượt lệch)
    }
}

function stopSlider() {
    window.clearInterval(slideTimer);
    slideTimer = null;
}

// Tự chuyển slide sau 5 giây, trừ khi người dùng bật chế độ giảm chuyển động.
function startSlider() {
    stopSlider();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
    slideTimer = window.setInterval(function () {
        goToSlide(slideIndex + 1);
    }, 5000);
}

buildDots();
goToSlide(0);
startSlider();

$("slider-prev").addEventListener("click", function () { goToSlide(slideIndex - 1); startSlider(); });
$("slider-next").addEventListener("click", function () { goToSlide(slideIndex + 1); startSlider(); });

// Tạm dừng khi rê chuột hoặc đang focus bàn phím trong khung quảng cáo.
$("slider").addEventListener("mouseenter", stopSlider);
$("slider").addEventListener("mouseleave", startSlider);
$("slider").addEventListener("focusin", stopSlider);
$("slider").addEventListener("focusout", startSlider);

// ===== Chức năng 2: Hiển thị sản phẩm ưu đãi từ localStorage =====
function loadProducts() {
    try {
        var data = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
        if (Array.isArray(data)) { return data; }
    } catch (error) {
        // dữ liệu hỏng thì coi như chưa có sản phẩm
    }
    return [];
}

// Vẽ các thẻ sản phẩm có nhãn (product[5]); cấu trúc mảng giống trang chủ.
function renderPromos() {
    var grid = $("promo-grid");
    var all = loadProducts().filter(function (product) { return Array.isArray(product); });
    var labeled = all.filter(function (product) { return product[5]; });
    var bestSellers = all.filter(function (product) { return !product[5]; }).sort(function (a, b) {
        return (Number(b[3]) || 0) - (Number(a[3]) || 0);
    });
    var promos = labeled.concat(bestSellers).slice(0, 8); // sản phẩm có nhãn trước, rồi đến bán chạy

    grid.innerHTML = "";
    $("promo-empty").hidden = promos.length > 0;

    promos.forEach(function (product, index) {
        var card = make("a", "lh-promo");
        card.href = "index.html#sp";
        card.setAttribute("aria-label", product[1] + ", " + formatPrice(product[2]) + (product[5] ? ", nhãn " + product[5] : ""));

        var picture = make("div", "pi c" + (index % 4));
        if (product[8]) {
            var image = make("img", "product-image");
            image.src = product[8];
            image.alt = product[1];
            image.onerror = function () { // ảnh hỏng thì quay về emoji
                image.remove();
                picture.insertBefore(document.createTextNode(product[0] || "✨"), picture.firstChild);
            };
            picture.appendChild(image);
        } else {
            picture.appendChild(document.createTextNode(product[0] || "✨"));
        }
        if (product[5]) {
            picture.appendChild(make("span", "badge " + (product[6] || ""), product[5]));
        }

        var info = make("div", "pf");
        info.appendChild(make("div", "pn", product[1]));
        info.appendChild(make("div", "pr", formatPrice(product[2])));
        info.appendChild(make("div", "mu", product[5] ? product[7] : "🔥 Bán chạy · đã bán " + (Number(product[3]) || 0).toLocaleString("vi-VN")));

        card.appendChild(picture);
        card.appendChild(info);
        grid.appendChild(card);
    });
}

renderPromos();

// Cập nhật khi quản trị viên sửa sản phẩm ở tab khác.
window.addEventListener("storage", function (event) {
    if (event.key === PRODUCTS_KEY) { renderPromos(); }
});
window.addEventListener("focus", renderPromos);

// ===== Chức năng 3: Kiểm tra dữ liệu biểu mẫu liên hệ =====
var form = $("lien-he-form");
var fields = ["name", "phone", "email", "topic", "message"];

// Trả về chuỗi lỗi, hoặc "" nếu hợp lệ.
function validateField(name, value) {
    value = value.trim();

    if (name === "name") {
        if (value.length < 2) { return "Vui lòng nhập họ và tên (ít nhất 2 ký tự)."; }
    }
    if (name === "phone") {
        var digits = value.replace(/[\s.\-]/g, "");
        if (!/^(0|\+84)\d{9}$/.test(digits)) {
            return "Số điện thoại không hợp lệ (ví dụ 0123 456 789).";
        }
    }
    if (name === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
            return "Email không hợp lệ (ví dụ name@example.com).";
        }
    }
    if (name === "topic") {
        if (!value) { return "Vui lòng chọn chủ đề."; }
    }
    if (name === "message") {
        if (value.length < 10) { return "Nội dung cần ít nhất 10 ký tự."; }
    }
    return "";
}

// Hiện hoặc xóa thông báo lỗi dưới một ô nhập.
function showFieldError(name, message) {
    var input = $("c-" + name);
    $("err-" + name).textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
}

// Kiểm tra lại từng ô ngay khi rời khỏi ô (và khi sửa nếu đang báo lỗi).
fields.forEach(function (name) {
    var input = $("c-" + name);
    input.addEventListener("blur", function () {
        showFieldError(name, validateField(name, input.value));
    });
    input.addEventListener("input", function () {
        if (input.classList.contains("invalid")) {
            showFieldError(name, validateField(name, input.value));
        }
    });
});

// Đếm số ký tự của nội dung.
$("c-message").addEventListener("input", function () {
    $("count-message").textContent = this.value.length + "/500";
});

// ===== Chức năng 4: Lưu tin nhắn bằng localStorage (qua ContactStore) + thông báo =====
var isSubmitting = false; // chặn gửi lặp khi bấm nút nhiều lần
var submitButton = form.querySelector("button[type=submit]");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (isSubmitting) { return; }

    var firstInvalid = null;
    fields.forEach(function (name) {
        var message = validateField(name, $("c-" + name).value);
        showFieldError(name, message);
        if (message && !firstInvalid) { firstInvalid = $("c-" + name); }
    });

    if (firstInvalid) {
        firstInvalid.focus();
        showToast("Vui lòng kiểm tra lại thông tin đã nhập.");
        return;
    }

    isSubmitting = true;
    submitButton.disabled = true;

    var record = ContactStore.add({
        name: $("c-name").value.trim(),
        phone: $("c-phone").value.trim(),
        email: $("c-email").value.trim(),
        topic: $("c-topic").value,
        message: $("c-message").value.trim(),
        // Thông tin hợp tác chỉ lưu khi chủ đề là "Hợp tác quảng cáo"
        partnerType: isPartnerTopic() ? $("c-ptype").value : "",
        company: isPartnerTopic() ? $("c-company").value.trim() : "",
        link: isPartnerTopic() ? $("c-link").value.trim() : ""
    });

    if (!record) {
        showToast("Không lưu được tin nhắn vào trình duyệt. Vui lòng thử lại.");
    } else {
        form.reset();
        togglePartnerFields();
        $("count-message").textContent = "0/500";
        fields.forEach(function (name) { showFieldError(name, ""); });
        showToast("Đã ghi nhận tin nhắn của bạn 🌸"); // chỉ lưu trong trình duyệt, chưa gửi email thật
    }

    window.setTimeout(function () {
        isSubmitting = false;
        submitButton.disabled = false;
    }, 800);
});

// ===== Chức năng 5: Hiển thị / ẩn câu trả lời (FAQ) =====
document.querySelectorAll(".lh-faq-q").forEach(function (button) {
    button.addEventListener("click", function () {
        var answer = $(button.getAttribute("aria-controls"));
        var open = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!open));
        answer.hidden = open;
    });
});

// ===== Chức năng 6: Mã ưu đãi (đọc từ AdsConfig) + sao chép mã =====
// Sao chép mã vào bộ nhớ tạm; nếu trình duyệt không hỗ trợ thì dùng cách dự phòng.
function copyCode(code) {
    function done() { showToast("Đã sao chép mã " + code + " ✨"); }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(code).then(done, function () { showToast("Mã của bạn: " + code); });
        return;
    }
    var temp = make("textarea");
    temp.value = code;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try { document.execCommand("copy"); done(); } catch (error) { showToast("Mã của bạn: " + code); }
    temp.remove();
}

function formatDate(iso) { return new Date(iso).toLocaleDateString("vi-VN"); }

// Dòng mô tả thời gian áp dụng của một voucher.
function periodText(voucher) {
    if (voucher.startsAt && voucher.endsAt) { return "Áp dụng: " + formatDate(voucher.startsAt) + " – " + formatDate(voucher.endsAt); }
    if (voucher.endsAt) { return "Áp dụng đến hết " + formatDate(voucher.endsAt); }
    return "Áp dụng thường xuyên";
}

// Vẽ các thẻ voucher; voucher hết hạn hoặc chưa bắt đầu được đánh dấu và khóa nút sao chép.
function renderVouchers() {
    var now = new Date();
    $("voucher-list").innerHTML = "";

    AdsConfig.vouchers.forEach(function (voucher) {
        var state = getState(voucher, now);
        var card = make("article", "lh-voucher" + (state === "active" ? "" : " off"));

        var top = make("div", "lh-voucher-top");
        top.appendChild(make("h3", "", voucher.title));
        if (voucher.sample) { top.appendChild(make("span", "lh-tag", "Mẫu")); }

        // Mã còn hạn: "Lấy mã" (lưu vào Mã của tôi); đã lấy rồi thì hiện "Đã lấy"
        var claimed = VoucherWallet.has(voucher.code);
        var label = state === "active" ? (claimed ? "Đã lấy ✓" : "Lấy mã") : (state === "expired" ? "Đã hết hạn" : "Chưa bắt đầu");
        var button = make("button", "lh-btn" + (state === "active" && !claimed ? "" : " light"), label);
        button.type = "button";
        if (state === "active" && !claimed) {
            button.setAttribute("aria-label", "Lấy mã " + voucher.code);
            button.addEventListener("click", function () {
                var result = VoucherWallet.claim(voucher.code);
                if (result === "error") { showToast("Không lưu được mã vào trình duyệt."); return; }
                button.textContent = "Đã lấy ✓";
                button.classList.add("light");
                button.disabled = true;
                renderWallet();
                showToast(result === "ok" ? "Đã thêm mã " + voucher.code + " vào Mã của tôi ✨" : "Bạn đã lấy mã " + voucher.code + " rồi.");
            });
        } else {
            button.disabled = true;
        }

        var row = make("div", "lh-code-row");
        row.appendChild(make("span", "lh-code", voucher.code));
        row.appendChild(button);

        card.appendChild(top);
        card.appendChild(make("div", "lh-discount", voucher.discount));
        card.appendChild(make("p", "", "Điều kiện: " + voucher.condition));
        card.appendChild(make("div", "lh-period", periodText(voucher)));
        card.appendChild(row);
        $("voucher-list").appendChild(card);
    });
}
renderVouchers();

// ===== Mã của tôi: hiển thị các mã đã lấy (trạng thái: còn hạn / hết hạn / đã dùng) =====
function renderWallet() {
    var now = new Date();
    var shown = 0;
    $("wallet-list").innerHTML = "";

    VoucherWallet.readAll().forEach(function (entry) {
        var voucher = AdsConfig.vouchers.filter(function (item) { return item.code === entry.code; })[0];
        if (!voucher) { return; } // mã không còn trong cấu hình thì không hiển thị
        shown++;

        var state = entry.usedAt ? "used" : VoucherWallet.stateOf(voucher, now);
        var usable = state === "active";
        var texts = { active: "Còn hạn", expired: "Hết hạn", upcoming: "Chưa bắt đầu", used: "Đã dùng" };

        var card = make("article", "lh-voucher" + (usable ? "" : " off"));
        var top = make("div", "lh-voucher-top");
        top.appendChild(make("h3", "", voucher.title));
        top.appendChild(make("span", "lh-tag " + (usable ? "ok" : "off"), texts[state]));

        var row = make("div", "lh-code-row");
        row.appendChild(make("span", "lh-code", voucher.code));
        if (usable) {
            var copyButton = make("button", "lh-btn light", "Sao chép");
            copyButton.type = "button";
            copyButton.setAttribute("aria-label", "Sao chép mã " + voucher.code);
            copyButton.addEventListener("click", function () { copyCode(voucher.code); });
            row.appendChild(copyButton);
        }

        card.appendChild(top);
        card.appendChild(make("div", "lh-discount", voucher.discount));
        card.appendChild(make("p", "", "Điều kiện: " + voucher.condition));
        card.appendChild(make("div", "lh-period", periodText(voucher)));
        card.appendChild(row);
        $("wallet-list").appendChild(card);
    });

    $("wallet-count").textContent = shown;
    $("wallet-empty").hidden = shown > 0;
}
renderWallet();

// Cập nhật kho khi lấy mã ở tab khác
window.addEventListener("storage", function (event) {
    if (event.key === VoucherWallet.KEY) { renderVouchers(); renderWallet(); }
});

// ===== Chức năng 7: Đồng hồ đếm ngược đến hạn của chiến dịch =====
function updateCountdown() {
    var campaign = AdsConfig.campaign;
    var now = new Date();
    var start = new Date(campaign.startsAt);
    var end = new Date(campaign.endsAt);
    var target = now < start ? start : end;
    var seconds = Math.floor((target - now) / 1000);

    $("campaign-name").textContent = "CHIẾN DỊCH: " + campaign.name.toUpperCase();

    if (now > end) {
        $("countdown-label").textContent = "Chiến dịch đã kết thúc";
        $("countdown").textContent = "";
        return;
    }
    $("countdown-label").textContent = now < start ? "⏰ Bắt đầu sau" : "⏰ Kết thúc sau";

    function pad(number) { return (number < 10 ? "0" : "") + number; }
    var days = Math.floor(seconds / 86400);
    $("countdown").textContent = (days > 0 ? days + " ngày " : "") +
        pad(Math.floor(seconds % 86400 / 3600)) + ":" + pad(Math.floor(seconds % 3600 / 60)) + ":" + pad(seconds % 60);
}
updateCountdown();
// Chỉ vẽ lại voucher khi có voucher đổi trạng thái (hết hạn/bắt đầu), để không làm mất focus của nút.
function voucherStateKey() {
    var now = new Date();
    return AdsConfig.vouchers.map(function (voucher) { return getState(voucher, now); }).join(",");
}
var lastVoucherKey = voucherStateKey();
window.setInterval(function () {
    updateCountdown();
    var key = voucherStateKey();
    if (key !== lastVoucherKey) { lastVoucherKey = key; renderVouchers(); renderWallet(); }
}, 1000);

// ===== Nút "Gửi yêu cầu hợp tác": chọn sẵn chủ đề và chuyển tới biểu mẫu =====
// Hiện / ẩn nhóm trường thông tin hợp tác tùy theo chủ đề đang chọn.
function isPartnerTopic() { return $("c-topic").value === ContactStore.PARTNER_TOPIC; }
function togglePartnerFields() { $("partner-fields").hidden = !isPartnerTopic(); }
$("c-topic").addEventListener("change", togglePartnerFields);

// Nút "Gửi yêu cầu hợp tác" và các nhóm đối tượng: chọn sẵn chủ đề (và nhóm), rồi chuyển tới biểu mẫu.
function goToPartnerForm(type) {
    $("c-topic").value = ContactStore.PARTNER_TOPIC;
    showFieldError("topic", "");
    togglePartnerFields();
    if (type) { $("c-ptype").value = type; }
    $("lien-he-form").scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(function () { $("c-name").focus(); }, 400);
}
$("partner-btn").addEventListener("click", function () { goToPartnerForm(""); });
document.querySelectorAll(".lh-chip").forEach(function (chip) {
    chip.addEventListener("click", function () { goToPartnerForm(chip.getAttribute("data-type")); });
});
