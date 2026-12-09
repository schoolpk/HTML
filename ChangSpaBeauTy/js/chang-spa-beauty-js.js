var products = CSB.getProducts();

var categoryIcons = CSB.CATEGORY_ICONS;
var createElement = CSB.make;
var formatPrice = CSB.formatPrice;

var sortOptions = [
    ["pop", "Phổ biến"],
    ["best", "Bán chạy"],
    ["asc", "Giá thấp ↑"],
    ["desc", "Giá cao ↓"]
];

var categories = ["Tất cả"].concat(
    products
        .map(function (product) {
            return product.category;
        })
        .filter(function (value, index, values) {
            return values.indexOf(value) === index;
        })
);

var currentCategory = "Tất cả";
var currentSort = "pop";
var searchInput = document.getElementById("q");
var grid = document.getElementById("grid");
var categoryBox = document.getElementById("cats");
var tabs = document.getElementById("tabs");

// Rút gọn số lượng đã bán: ví dụ 1500 sẽ được hiển thị là 1,5k.
function formatSoldCount(count) {
    if (count >= 1000) {
        return (count / 1000).toFixed(1).replace(".", ",") + "k";
    }

    return String(count);
}

// Vẽ lại danh mục, tùy chọn sắp xếp và danh sách sản phẩm trên giao diện.
function render() {
    categoryBox.innerHTML = "";
    tabs.innerHTML = "";
    grid.innerHTML = "";

    categories.forEach(function (category) {
        var button = createElement(
            "button",
            category === currentCategory ? "on" : ""
        );

        button.appendChild(
            createElement(
                "span",
                "ic",
                categoryIcons[category] || "•"
            )
        );

        button.appendChild(document.createTextNode(category));

        button.onclick = function () {
            currentCategory = category;
            render();
        };

        categoryBox.appendChild(button);
    });

    sortOptions.forEach(function (option) {
        var button = createElement(
            "button",
            "tab" + (option[0] === currentSort ? " on" : ""),
            option[1]
        );

        button.onclick = function () {
            currentSort = option[0];
            render();
        };

        tabs.appendChild(button);
    });

    var searchText = searchInput.value.trim().toLowerCase();
    var filteredProducts = products.filter(function (product) {
        var matchesCategory =
            currentCategory === "Tất cả" ||
            product.category === currentCategory;

        var matchesSearch =
            !searchText ||
            (product.name + product.category).toLowerCase().indexOf(searchText) >= 0;

        return matchesCategory && matchesSearch;
    });

    if (currentSort === "best") {
        filteredProducts.sort(function (a, b) {
            return b.sold - a.sold;
        });
    }

    if (currentSort === "asc") {
        filteredProducts.sort(function (a, b) {
            return a.price - b.price;
        });
    }

    if (currentSort === "desc") {
        filteredProducts.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    filteredProducts.forEach(function (product) {
        var card = createElement("div", "card");
        var inner = createElement("div", "in");
        var front = createElement("div", "face");
        var back = createElement("div", "face bk");
        var productIcon = createElement(
            "div",
            "pi c" + (products.indexOf(product) % 4),
        );

        if (product.image) {
            var image = createElement("img", "product-image");
            image.src = product.image;
            image.alt = product.name;
            productIcon.appendChild(image);
        } else {
            productIcon.textContent = product.icon || "✨";
        }

        if (product.badge) {
            productIcon.appendChild(
                createElement(
                    "span",
                    "badge " + product.badgeClass,
                    product.badge
                )
            );
        }

        var productInfo = createElement("div", "pf");
        productInfo.appendChild(
            createElement("div", "pn", product.name)
        );
        productInfo.appendChild(
            createElement("div", "pr", formatPrice(product.price))
        );

        front.appendChild(productIcon);
        front.appendChild(productInfo);

        back.appendChild(createElement("h3", "", product.name));
        back.appendChild(createElement("span", "chip", product.category));
        back.appendChild(
            createElement(
                "p",
                "",
                "⭐ " + product.rating + " · Đã bán " + formatSoldCount(product.sold)
            )
        );
        back.appendChild(
            createElement("p", "", "Giá: " + formatPrice(product.price))
        );

        if (product.badge) {
            var promotionText =
                product.badge[0] === "-"
                    ? "Ưu đãi: giảm " + product.badge.slice(1)
                    : "Nhãn: " + product.badge;

            back.appendChild(createElement("p", "", promotionText));
        }

        back.appendChild(
            createElement(
                "p",
                "mu",
                "🚚 Giao toàn quốc · 🔄 Đổi trả 7 ngày"
            )
        );

        inner.appendChild(front);
        inner.appendChild(back);
        card.appendChild(inner);

        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute(
            "aria-label",
            product.name + ": nhấn Enter để lật xem thông tin"
        );

        card.onclick = function () {
            if (!matchMedia("(hover:hover)").matches) {
                card.classList.toggle("flip");
            }
        };

        card.onkeydown = function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                card.classList.toggle("flip");
            } else if (event.key === "Escape") {
                card.classList.remove("flip");
            }
        };

        card.onmousemove = function (event) {
            if (
                matchMedia("(prefers-reduced-motion:reduce)").matches
            ) {
                return;
            }

            var rectangle = card.getBoundingClientRect();
            var horizontal =
                (event.clientX - rectangle.left) / rectangle.width - .5;
            var vertical =
                (event.clientY - rectangle.top) / rectangle.height - .5;

            card.style.transform =
                "rotateX(" + (-vertical * 12) + "deg) " +
                "rotateY(" + (horizontal * 12) + "deg)";
        };

        card.onmouseleave = function () {
            card.style.transform = "";
        };

        grid.appendChild(card);
    });

    if (filteredProducts.length === 0) {
        grid.appendChild(
            createElement(
                "p",
                "mu",
                "Không tìm thấy sản phẩm phù hợp."
            )
        );
    }
}

searchInput.oninput = render;
render();

// Đồng bộ dữ liệu sản phẩm từ localStorage, cập nhật danh mục và vẽ lại giao diện.
function syncProductsFromStorage() {
    products.splice(0, products.length);
    CSB.getProducts().forEach(function (product) {
        products.push(product);
    });

    categories.splice(0, categories.length, "Tất cả");
    products.forEach(function (product) {
        if (categories.indexOf(product.category) === -1) {
            categories.push(product.category);
        }
    });

    render();
}

// Lắng nghe thay đổi localStorage từ cửa sổ hoặc tab khác.
window.addEventListener("storage", function (event) {
    if (event.key !== CSB.KEYS.products || !event.newValue) {
        return;
    }
    syncProductsFromStorage();
});

// Kiểm tra lại dữ liệu sản phẩm khi người dùng quay lại cửa sổ hoặc tab hiện tại.
window.addEventListener("focus", syncProductsFromStorage);

var authOverlay = document.getElementById("auth-overlay");
var loginTab = document.getElementById("login-tab");
var registerTab = document.getElementById("register-tab");
var loginForm = document.getElementById("login-form");
var registerForm = document.getElementById("register-form");
var authClose = document.getElementById("auth-close");

// Mở popup xác thực, hiển thị tab đăng nhập hoặc đăng ký và đưa con trỏ vào ô nhập đầu tiên.
function showAuthPanel(panelName) {
    var showLogin = panelName === "login";

    loginTab.classList.toggle("active", showLogin);
    registerTab.classList.toggle("active", !showLogin);
    loginTab.setAttribute("aria-selected", String(showLogin));
    registerTab.setAttribute("aria-selected", String(!showLogin));
    loginForm.classList.toggle("active", showLogin);
    registerForm.classList.toggle("active", !showLogin);

    authOverlay.classList.add("open");
    authOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    window.setTimeout(function () {
        var activeForm = showLogin ? loginForm : registerForm;
        var firstInput = activeForm.querySelector("input");

        if (firstInput) {
            firstInput.focus();
        }
    }, 100);
}

// Đóng popup xác thực và khôi phục khả năng cuộn trang.
function closeAuthPanel() {
    authOverlay.classList.remove("open");
    authOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

// Mở popup đăng nhập khi nút đăng nhập được nhấn.
document.getElementById("open-login").addEventListener("click", function () {
    showAuthPanel("login");
});


// Mở popup đăng ký khi nút đăng ký được nhấn.
document.getElementById("open-register").addEventListener("click", function () {
    showAuthPanel("register");
});

// Chuyển popup sang chế độ đăng nhập.
loginTab.addEventListener("click", function () {
    showAuthPanel("login");
});

// Chuyển popup sang chế độ đăng ký.
registerTab.addEventListener("click", function () {
    showAuthPanel("register");
});

// Chuyển từ popup đăng nhập sang tab đăng ký.
document.getElementById("switch-register").addEventListener("click", function () {
    showAuthPanel("register");
});

// Chuyển từ popup đăng ký sang tab đăng nhập.
document.getElementById("switch-login").addEventListener("click", function () {
    showAuthPanel("login");
});

// Đóng popup khi nhấn nút đóng.
authClose.addEventListener("click", closeAuthPanel);

// Đóng popup khi người dùng nhấn ra vùng nền bên ngoài.
authOverlay.addEventListener("click", function (event) {
    if (event.target === authOverlay) {
        closeAuthPanel();
    }
});

// Đóng popup bằng phím Escape khi popup đang mở.
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && authOverlay.classList.contains("open")) {
        closeAuthPanel();
    }
});

// Xử lý đăng nhập: tài khoản quản trị sang dashboard, người dùng thường đăng nhập qua Auth.
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("login-email");
    var password = document.getElementById("login-password");

    var isAdminEmail = email.value.trim().toLowerCase() === "admin@gmail.com";

    if (!isAdminEmail) {
        var loginResult = Auth.login(email.value, password.value);

        if (!loginResult.ok) {
            CSB.toast(loginResult.error);
            password.select();
            return;
        }

        closeAuthPanel();
        Auth.renderNav();
        CSB.toast("Đăng nhập thành công! Chào " + loginResult.user.name + " ✨");
        return;
    }

    if (password.value !== "123456") {
        CSB.toast("Email hoặc mật khẩu quản trị không đúng.");
        password.select();
        return;
    }

    CSB.setAdmin();
    closeAuthPanel();
    window.location.href = "dashboard.html";
});

// Xử lý đăng ký: kiểm tra xác nhận mật khẩu rồi tạo tài khoản qua Auth.
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var password = document.getElementById("register-password");
    var confirmPassword = document.getElementById("register-confirm");

    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Mật khẩu xác nhận không khớp.");
        confirmPassword.reportValidity();
        return;
    }

    confirmPassword.setCustomValidity("");

    var registerResult = Auth.register(
        document.getElementById("register-name").value,
        document.getElementById("register-email").value,
        password.value
    );

    if (!registerResult.ok) {
        CSB.toast(registerResult.error);
        return;
    }

    closeAuthPanel();
    Auth.renderNav();
    CSB.toast("Đăng ký thành công! Tài khoản của bạn đã được tạo 🌸");
});

// Xóa thông báo sai mật khẩu xác nhận khi người dùng sửa ô nhập.
document.getElementById("register-confirm").addEventListener("input", function (event) {
    event.target.setCustomValidity("");
});

// Mở sẵn popup khi đến từ trang khác qua index.html#login / #register (cũng nhận #dang-nhap / #dang-ky).
if (window.location.hash === "#login" || window.location.hash === "#dang-nhap") {
    showAuthPanel("login");
} else if (window.location.hash === "#register" || window.location.hash === "#dang-ky") {
    showAuthPanel("register");
}
