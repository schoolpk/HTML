// ===== Trang quản trị sản phẩm =====
// Tiện ích dùng chung lấy từ common.js
var $ = CSB.$;
var make = CSB.make; // make(thẻ, class, chữ)
var formatPrice = CSB.formatPrice;
var showToast = CSB.toast;

// Mỗi sản phẩm là một đối tượng có mã (id) riêng, không đổi khi sửa/xóa sản phẩm khác (xem common.js):
// { id, icon, name, price, sold, rating, badge, badgeClass ("", "new", "hot"), category, image }
var DEFAULT_CATEGORIES = ["Dưỡng da mặt", "Trang điểm", "Chăm sóc cơ thể"];

var products = CSB.getProducts();
var editingIndex = -1; // -1 = đang thêm mới, số khác = vị trí sản phẩm đang sửa
var currentImage = ""; // ảnh đang chọn trong hộp thoại (data URL để xem trước, hoặc đường dẫn images/... đã lưu)
var currentBlob = null; // file ảnh đã thu nhỏ, chờ ghi vào thư mục images khi bấm Lưu
var imagesDir = null;   // thư mục images đã được cấp quyền (File System Access API)

// ===== Lưu dữ liệu =====
function saveProducts() {
    if (!CSB.saveProducts(products)) {
        showToast("Không lưu được dữ liệu vào trình duyệt.");
        return false;
    }
    writeSeedFile().then(function (result) { if (!result.ok) { showToast(result.message); } });
    return true;
}

// ===== Tiện ích =====
function num(value) {
    return Number(value) || 0;
}

$("logout-btn").addEventListener("click", CSB.adminLogout);

// ===== Hiển thị =====
function makeThumb(product, index) {
    var box = make("div", "adm-thumb c" + (index % 4));
    CSB.setProductImage(box, product, product.name);
    return box;
}

function refreshCategories() {
    var used = [];
    products.forEach(function (product) {
        if (used.indexOf(product.category) === -1) { used.push(product.category); }
    });
    used.sort();

    // Danh sách lọc: chỉ các danh mục đang có sản phẩm
    var current = $("cat-filter").value;
    $("cat-filter").innerHTML = "";
    $("cat-filter").appendChild(new Option("Tất cả danh mục", ""));
    used.forEach(function (category) {
        $("cat-filter").appendChild(new Option(category, category));
    });
    $("cat-filter").value = used.indexOf(current) >= 0 ? current : "";

    // Gợi ý khi nhập danh mục: 3 danh mục có sẵn + danh mục đã dùng
    var suggestions = DEFAULT_CATEGORIES.slice();
    used.forEach(function (category) {
        if (suggestions.indexOf(category) === -1) { suggestions.push(category); }
    });
    $("cat-list").innerHTML = "";
    suggestions.forEach(function (category) {
        $("cat-list").appendChild(new Option(category));
    });

    return used.length;
}

function render() {
    var categoryCount = refreshCategories();

    // Thống kê
    var totalSold = 0;
    var totalRating = 0;
    products.forEach(function (product) {
        totalSold += num(product.sold);
        totalRating += num(product.rating);
    });
    $("stat-total").textContent = products.length;
    $("stat-cats").textContent = categoryCount;
    $("stat-sold").textContent = totalSold.toLocaleString("vi-VN");
    $("stat-rating").textContent = products.length ? (totalRating / products.length).toFixed(1) : "0";

    // Lọc theo ô tìm kiếm và danh mục (giữ lại vị trí gốc để sửa/xóa đúng sản phẩm)
    var keyword = $("search").value.trim().toLowerCase();
    var category = $("cat-filter").value;
    var rows = [];
    products.forEach(function (product, index) {
        var matchName = String(product.name).toLowerCase().indexOf(keyword) >= 0;
        var matchCategory = !category || product.category === category;
        if (matchName && matchCategory) {
            rows.push({ product: product, index: index });
        }
    });

    // Trạng thái rỗng
    $("empty").hidden = rows.length > 0;
    $("empty-text").textContent = products.length === 0
        ? "Chưa có sản phẩm nào. Bấm “Thêm sản phẩm” để tạo mới."
        : "Không tìm thấy sản phẩm phù hợp.";

    // Vẽ bảng
    $("tbody").innerHTML = "";
    rows.forEach(function (row) {
        var product = row.product;
        var index = row.index;
        var tr = document.createElement("tr");

        var tdThumb = make("td");
        tdThumb.appendChild(makeThumb(product, index));

        var tdBadge = make("td");
        if (product.badge) {
            tdBadge.appendChild(make("span", "adm-badge " + product.badgeClass, product.badge));
        }

        var editButton = make("button", "btn light small", "Sửa");
        var deleteButton = make("button", "btn danger small", "Xóa");
        editButton.type = "button";
        deleteButton.type = "button";
        editButton.setAttribute("aria-label", "Sửa " + product.name);
        deleteButton.setAttribute("aria-label", "Xóa " + product.name);
        editButton.onclick = function () { openDialog(index); };
        deleteButton.onclick = function () { deleteProduct(index); };

        var tdActions = make("td", "adm-actions");
        tdActions.appendChild(editButton);
        tdActions.appendChild(document.createTextNode(" "));
        tdActions.appendChild(deleteButton);

        tr.appendChild(tdThumb);
        tr.appendChild(make("td", "", product.name));
        tr.appendChild(make("td", "", product.category));
        tr.appendChild(make("td", "adm-price", formatPrice(product.price)));
        tr.appendChild(make("td", "", num(product.sold).toLocaleString("vi-VN")));
        tr.appendChild(make("td", "", "⭐ " + num(product.rating)));
        tr.appendChild(tdBadge);
        tr.appendChild(tdActions);
        $("tbody").appendChild(tr);
    });
}

$("search").addEventListener("input", render);
$("cat-filter").addEventListener("change", render);

// ===== Ảnh từ thiết bị =====
var MAX_IMAGE_SIDE = 700; // thu nhỏ ảnh để tiết kiệm bộ nhớ trình duyệt

function showPreview() {
    var box = $("image-preview");
    box.innerHTML = "";
    if (!currentImage) {
        box.textContent = "Chưa có ảnh";
        return;
    }
    var img = document.createElement("img");
    img.alt = "Xem trước ảnh sản phẩm";
    img.onerror = function () { box.textContent = "Không tải được ảnh"; };
    img.src = currentImage;
    box.appendChild(img);
}

// Đọc file ảnh, thu nhỏ bằng canvas rồi trả về chuỗi data URL (JPEG)
function resizeImage(file, done, fail) {
    var url = URL.createObjectURL(file);
    var img = new Image();

    img.onload = function () {
        var scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
        var canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));

        var context = canvas.getContext("2d");
        context.fillStyle = "#fff"; // nền trắng cho ảnh PNG trong suốt
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, canvas.width, canvas.height);

        URL.revokeObjectURL(url);
        canvas.toBlob(function (blob) {
            done(canvas.toDataURL("image/jpeg", 0.8), blob);
        }, "image/jpeg", 0.8);
    };

    img.onerror = function () {
        URL.revokeObjectURL(url);
        fail();
    };

    img.src = url;
}

$("f-image-file").addEventListener("change", function () {
    var file = this.files[0];
    if (!file) { return; }

    if (file.type.indexOf("image/") !== 0) {
        $("form-error").textContent = "Vui lòng chọn một file ảnh (JPG, PNG, WebP…).";
        this.value = "";
        return;
    }

    resizeImage(file, function (dataUrl, blob) {
        currentImage = dataUrl;
        currentBlob = blob;
        $("form-error").textContent = "";
        showPreview();
    }, function () {
        $("form-error").textContent = "Không đọc được file ảnh này. Hãy thử file khác.";
    });
});

$("remove-image").addEventListener("click", function () {
    currentImage = "";
    currentBlob = null;
    $("f-image-file").value = "";
    showPreview();
});

// ===== Thư mục lưu ảnh (File System Access API: Chrome / Edge) =====
function openHandleDb() {
    return new Promise(function (resolve, reject) {
        var request = indexedDB.open("changSpaFS", 1);
        request.onupgradeneeded = function () { request.result.createObjectStore("handles"); };
        request.onsuccess = function () { resolve(request.result); };
        request.onerror = function () { reject(request.error); };
    });
}

function handleStore(mode, action) {
    return openHandleDb().then(function (db) {
        return new Promise(function (resolve, reject) {
            var request = action(db.transaction("handles", mode).objectStore("handles"));
            request.onsuccess = function () { resolve(request.result); };
            request.onerror = function () { reject(request.error); };
        });
    });
}

function updateFolderStatus() {
    var text;
    if (!("showDirectoryPicker" in window)) {
        text = "Trình duyệt này không hỗ trợ chọn thư mục (hãy dùng Chrome hoặc Edge). Ảnh đang lưu tạm trong trình duyệt.";
        $("pick-folder").hidden = true;
    } else if (imagesDir) {
        text = "📁 Ảnh mới sẽ được lưu vào thư mục: " + imagesDir.name + "/";
    } else {
        text = "Chưa chọn thư mục ảnh: ảnh đang lưu tạm trong trình duyệt. Hãy chọn thư mục “images” của dự án.";
    }
    $("folder-status").textContent = text;
}

// Ghi ảnh vào thư mục images. Trả về đường dẫn "images/..." | "" (chưa chọn thư mục, dùng cách lưu tạm) | null (có thư mục nhưng ghi lỗi).
async function saveImageToFolder(blob, productName) {
    if (!imagesDir) { return ""; }
    try {
        var permission = await imagesDir.queryPermission({ mode: "readwrite" });
        if (permission !== "granted") { permission = await imagesDir.requestPermission({ mode: "readwrite" }); }
        if (permission !== "granted") { return null; }
        var fileName = (CSB.slugify(productName) || "san-pham") + "-" + Date.now().toString(36) + ".jpg";
        var fileHandle = await imagesDir.getFileHandle(fileName, { create: true });
        var writable = await fileHandle.createWritable();
        await writable.write(blob);
        await writable.close();
        return "images/" + fileName;
    } catch (error) {
        return null;
    }
}

$("pick-folder").addEventListener("click", async function () {
    try {
        var handle = await window.showDirectoryPicker({ mode: "readwrite", id: "changspa-images" });
        if (handle.name !== "images") {
            showToast("Hãy chọn đúng thư mục tên “images” nằm trong thư mục dự án.");
            return;
        }
        imagesDir = handle;
        await handleStore("readwrite", function (store) { return store.put(handle, "images"); });
        updateFolderStatus();
        showToast("Đã chọn thư mục images.");
    } catch (error) {
        if (error.name !== "AbortError") { showToast("Không chọn được thư mục."); }
    }
});

// Nhớ thư mục đã chọn từ lần trước (lần đầu mỗi phiên trình duyệt sẽ hỏi lại quyền khi bấm Lưu).
if ("showDirectoryPicker" in window) {
    handleStore("readonly", function (store) { return store.get("images"); })
        .then(function (handle) { imagesDir = handle || null; updateFolderStatus(); })
        .catch(updateFolderStatus);
} else {
    updateFolderStatus();
}

// Ghi danh sách sản phẩm vào images/products.js để gửi kèm thư mục dự án.
// Ảnh lưu tạm dạng data: bị bỏ khỏi file (quá nặng); hãy lưu ảnh vào thư mục images.
// Trả về { ok: true } hoặc { ok: false, message } để báo cho người dùng biết vì sao chưa ghi được.
var seedWarned = false; // cảnh báo "trình duyệt không hỗ trợ" chỉ hiện một lần mỗi phiên
async function writeSeedFile() {
    if (!("showDirectoryPicker" in window)) {
        if (seedWarned) { return { ok: true }; }
        seedWarned = true;
        return { ok: false, message: "Đã lưu trong trình duyệt này. Để người khác thấy sản phẩm, hãy dùng Chrome hoặc Edge và chọn thư mục images." };
    }
    if (!imagesDir) {
        return { ok: false, message: "Đã lưu, nhưng chưa chọn thư mục images nên người khác sẽ không thấy sản phẩm. Bấm “Chọn thư mục images”." };
    }
    try {
        var permission = await imagesDir.queryPermission({ mode: "readwrite" });
        if (permission !== "granted") { permission = await imagesDir.requestPermission({ mode: "readwrite" }); }
        if (permission !== "granted") {
            return { ok: false, message: "Đã lưu, nhưng chưa được cấp quyền ghi thư mục images nên danh sách gửi cho người khác chưa cập nhật." };
        }

        var version = String(Date.now());
        var list = products.map(function (product) {
            var copy = Object.assign({}, product);
            if (String(copy.image || "").indexOf("data:") === 0) { copy.image = ""; }
            return copy;
        });
        var text = "// Tự động tạo bởi dashboard. Không cần sửa tay.\n" +
            "var CHANGSPA_SEED = " + JSON.stringify({ version: version, products: list }) + ";\n";

        var fileHandle = await imagesDir.getFileHandle("products.js", { create: true });
        var writable = await fileHandle.createWritable();
        await writable.write(text);
        await writable.close();
        localStorage.setItem(CSB.KEYS.seedVersion, version);
        return { ok: true };
    } catch (error) {
        return { ok: false, message: "Đã lưu, nhưng không ghi được images/products.js. Hãy chọn lại thư mục images." };
    }
}

// ===== Thêm / sửa / xóa =====
function openDialog(index) {
    editingIndex = index;
    var product = index >= 0 ? products[index] : { icon: "", name: "", price: "", sold: 0, rating: 5, badge: "", badgeClass: "", category: "", image: "" };

    $("dialog-title").textContent = index >= 0 ? "Sửa sản phẩm" : "Thêm sản phẩm";
    $("f-name").value = product.name;
    $("f-price").value = product.price;
    $("f-sold").value = product.sold;
    $("f-rating").value = product.rating;
    $("f-badge").value = product.badge;
    $("f-badgeclass").value = product.badgeClass;
    if ($("f-badgeclass").selectedIndex === -1) { $("f-badgeclass").value = ""; }
    $("f-category").value = product.category;
    currentImage = product.image || "";
    currentBlob = null;
    $("f-image-file").value = "";
    showPreview();
    $("form-error").textContent = "";

    $("product-dialog").showModal();
    $("f-name").focus();
}

$("add-btn").addEventListener("click", function () { openDialog(-1); });
$("cancel-btn").addEventListener("click", function () { $("product-dialog").close(); });

function showFormError(message, fieldId) {
    $("form-error").textContent = message;
    $(fieldId).focus();
}

$("product-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    var name = $("f-name").value.trim();
    var category = $("f-category").value.trim();
    var price = Number($("f-price").value);
    var sold = Number($("f-sold").value);
    var rating = Number($("f-rating").value);
    var badge = $("f-badge").value.trim();
    var image = currentImage;

    if (!name) {
        showFormError("Vui lòng nhập tên sản phẩm.", "f-name");
        return;
    }
    if (!category) {
        showFormError("Vui lòng nhập danh mục.", "f-category");
        return;
    }
    var duplicate = products.some(function (other, otherIndex) {
        return otherIndex !== editingIndex && other.category === category &&
            other.name.toLowerCase() === name.toLowerCase();
    });
    if (duplicate) {
        showFormError("Đã có sản phẩm cùng tên trong danh mục này. Hãy đổi tên để phân biệt.", "f-name");
        return;
    }
    if ($("f-price").value.trim() === "" || !(price >= 0) || price % 1 !== 0) {
        showFormError("Giá phải là số nguyên từ 0 trở lên (ví dụ 189000).", "f-price");
        return;
    }
    if (!(sold >= 0) || sold % 1 !== 0) {
        showFormError("Số lượng đã bán phải là số nguyên từ 0 trở lên.", "f-sold");
        return;
    }
    if (!(rating >= 0 && rating <= 5)) {
        showFormError("Đánh giá phải nằm trong khoảng 0 đến 5.", "f-rating");
        return;
    }
    $("form-error").textContent = "";

    // Có ảnh mới: ghi vào thư mục images (nếu đã chọn) và chỉ lưu đường dẫn; chưa chọn thì lưu tạm trong trình duyệt
    if (currentBlob) {
        var savedPath = await saveImageToFolder(currentBlob, name);
        if (savedPath === null) {
            $("form-error").textContent = "Không ghi được ảnh vào thư mục images. Hãy bấm “Chọn thư mục images” và cấp quyền lại.";
            return;
        }
        if (savedPath) { image = savedPath; currentBlob = null; }
    }

    // Sửa sản phẩm thì giữ nguyên mã (id) để giỏ hàng và liên kết cũ vẫn đúng; thêm mới thì tạo mã mới.
    var existing = editingIndex >= 0 ? products[editingIndex] : null;
    var product = {
        id: existing ? existing.id : CSB.newProductId(),
        icon: existing ? existing.icon : "",
        name: name,
        price: price,
        sold: sold,
        rating: rating,
        badge: badge,
        badgeClass: badge ? $("f-badgeclass").value : "",
        category: category,
        image: image
    };

    var backup = products.slice();
    if (editingIndex >= 0) {
        products[editingIndex] = product;
    } else {
        products.push(product);
    }

    if (!saveProducts()) { // bộ nhớ đầy -> hoàn tác và giữ hộp thoại mở
        products = backup;
        $("form-error").textContent = "Bộ nhớ trình duyệt đã đầy. Hãy chọn ảnh nhỏ hơn hoặc xóa ảnh của sản phẩm khác.";
        return;
    }

    showToast(editingIndex >= 0 ? "Đã cập nhật sản phẩm." : "Đã thêm sản phẩm.");
    $("product-dialog").close();
    render();
});

function deleteProduct(index) {
    if (!confirm("Xóa sản phẩm “" + products[index].name + "”? Thao tác này không hoàn tác được.")) {
        return;
    }
    products.splice(index, 1);
    saveProducts();
    render();
    showToast("Đã xóa sản phẩm.");
}

// ===== Chạy khi mở trang =====
if (CSB.guardAdmin()) {
    $("app").hidden = false;
    render();
}