// ===== Trang Giỏ hàng: xem/sửa giỏ (tự do), đặt hàng thì bắt buộc đăng nhập =====
// Giá luôn lấy từ danh sách sản phẩm hiện tại (không dùng giá lúc thêm vào giỏ).
(function () {
    "use strict";

    var MAX_QTY = 99;
    var $ = CSB.$;
    var make = CSB.make;

    // Mỗi dòng giỏ kèm sản phẩm hiện tại (undefined nếu sản phẩm đã bị xóa hoặc đổi tên).
    function getLines() {
        return CSB.getCart().map(function (item, index) {
            var product = CSB.findProduct(item);
            return { item: item, index: index, product: product, price: product ? Number(product.price) || 0 : 0 };
        });
    }

    function render() {
        var lines = getLines();
        var empty = lines.length === 0;

        $("cart-empty").hidden = !empty;
        $("cart-box").hidden = empty;
        if (empty) { return; }

        var body = $("cart-body");
        var total = 0;
        var count = 0;
        var unavailable = 0;
        body.textContent = "";

        lines.forEach(function (line) {
            var item = line.item;
            var product = line.product;
            var lineTotal = line.price * item.qty;
            if (product) { total += lineTotal; count += item.qty; } else { unavailable++; }

            var thumb = make("div", "ct-thumb");
            CSB.setProductImage(thumb, product || { name: item.name }, item.name);

            var tdProd = make("td");
            var wrap = make("div", "ct-prod");
            var info = make("div");
            wrap.appendChild(thumb);
            info.appendChild(make("span", "ct-name", item.name));
            if (!product) {
                info.appendChild(make("small", "ct-note warn", "Sản phẩm không còn bán – hãy xóa khỏi giỏ."));
            } else if (Number(item.price) !== line.price) {
                info.appendChild(make("small", "ct-note", "Giá đã cập nhật (lúc thêm: " + CSB.formatPrice(item.price) + ")"));
            }
            wrap.appendChild(info);
            tdProd.appendChild(wrap);

            var minus = make("button", "", "−");
            var plus = make("button", "", "+");
            minus.type = "button"; plus.type = "button";
            minus.setAttribute("aria-label", "Giảm số lượng " + item.name);
            plus.setAttribute("aria-label", "Tăng số lượng " + item.name);
            minus.addEventListener("click", function () { changeQty(line.index, -1); });
            plus.addEventListener("click", function () { changeQty(line.index, 1); });
            var qty = make("div", "qty");
            qty.appendChild(minus);
            qty.appendChild(make("b", "", String(item.qty)));
            qty.appendChild(plus);
            var tdQty = make("td");
            tdQty.appendChild(qty);

            var del = make("button", "ct-del", "✕");
            del.type = "button";
            del.setAttribute("aria-label", "Xóa " + item.name + " khỏi giỏ");
            del.addEventListener("click", function () { removeItem(line.index); });
            var tdDel = make("td");
            tdDel.appendChild(del);

            var tr = document.createElement("tr");
            tr.appendChild(tdProd);
            tr.appendChild(make("td", "ct-price", product ? CSB.formatPrice(line.price) : "—"));
            tr.appendChild(tdQty);
            tr.appendChild(make("td", "ct-price", product ? CSB.formatPrice(lineTotal) : "—"));
            tr.appendChild(tdDel);
            body.appendChild(tr);
        });

        $("sum-count").textContent = count;
        $("sum-total").textContent = CSB.formatPrice(total);
        // Có sản phẩm không còn bán thì chưa cho đặt hàng.
        $("checkout-btn").disabled = unavailable > 0;
        $("checkout-msg").textContent = unavailable > 0 ? "Có sản phẩm không còn bán. Hãy xóa chúng khỏi giỏ để đặt hàng." : "";
        if (unavailable > 0) { $("order-form").hidden = true; }
    }

    function changeQty(index, delta) {
        var cart = CSB.getCart();
        if (!cart[index]) { return; }
        var next = cart[index].qty + delta;
        if (next < 1) { return; }
        if (next > MAX_QTY) { CSB.toast("Tối đa " + MAX_QTY + " sản phẩm mỗi loại."); return; }
        cart[index].qty = next;
        CSB.saveCart(cart);
        render();
    }

    function removeItem(index) {
        var cart = CSB.getCart();
        cart.splice(index, 1);
        CSB.saveCart(cart);
        render();
    }

    $("clear-btn").addEventListener("click", function () {
        if (!window.confirm("Xóa toàn bộ sản phẩm trong giỏ hàng?")) { return; }
        CSB.saveCart([]);
        $("order-form").hidden = true;
        render();
    });

    // Bấm "Đặt hàng": chưa đăng nhập thì chuyển về trang chủ mở popup đăng nhập.
    $("checkout-btn").addEventListener("click", function () {
        var me = Auth.current();
        $("checkout-msg").textContent = "";

        if (!me) {
            $("checkout-msg").textContent = "Bạn cần đăng nhập để đặt hàng. Đang mở đăng nhập…";
            window.setTimeout(function () { window.location.href = "index.html#login"; }, 1200);
            return;
        }

        $("o-name").value = $("o-name").value || me.name;
        $("o-phone").value = $("o-phone").value || me.phone;
        $("o-address").value = $("o-address").value || me.address;
        $("order-form").hidden = false;
        $("o-name").focus();
    });

    $("order-form").addEventListener("submit", function (event) {
        event.preventDefault();

        var me = Auth.current();
        var message = $("order-msg");
        var lines = getLines();
        var name = $("o-name").value.trim();
        var phone = $("o-phone").value.trim();
        var address = $("o-address").value.trim();

        message.textContent = "";

        if (!me) { message.textContent = "Phiên đăng nhập đã hết. Hãy đăng nhập lại."; return; }
        if (lines.length === 0) { message.textContent = "Giỏ hàng đang trống."; return; }
        if (lines.some(function (line) { return !line.product; })) {
            message.textContent = "Có sản phẩm không còn bán. Hãy xóa chúng khỏi giỏ.";
            render();
            return;
        }
        if (name.length < 2) { message.textContent = "Vui lòng nhập họ và tên."; $("o-name").focus(); return; }
        if (!/^(0|\+84)\d{9}$/.test(phone.replace(/[\s.\-]/g, ""))) {
            message.textContent = "Số điện thoại không hợp lệ (ví dụ 0912345678).";
            $("o-phone").focus();
            return;
        }
        if (address.length < 5) { message.textContent = "Vui lòng nhập địa chỉ nhận hàng."; $("o-address").focus(); return; }

        // Đơn lưu giá tại thời điểm đặt (lấy từ sản phẩm hiện tại).
        var items = lines.map(function (line) {
            return { id: line.product.id, name: line.product.name, price: line.price, qty: line.item.qty };
        });
        var total = items.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
        var order = {
            id: "DH-" + Date.now().toString(36).toUpperCase(),
            email: me.email,
            name: name,
            phone: phone,
            address: address,
            items: items,
            total: total,
            createdAt: new Date().toISOString()
        };

        var orders = CSB.read(CSB.KEYS.orders, []);
        if (!Array.isArray(orders)) { orders = []; }
        orders.push(order);

        if (!CSB.write(CSB.KEYS.orders, orders)) {
            message.textContent = "Không lưu được đơn hàng vào trình duyệt. Vui lòng thử lại.";
            return;
        }

        CSB.saveCart([]);
        $("cart-box").hidden = true;
        $("cart-empty").hidden = true;
        $("done-id").textContent = order.id;
        $("done-box").hidden = false;
    });

    // Cập nhật khi giỏ hoặc danh sách sản phẩm đổi ở tab khác.
    window.addEventListener("storage", function (event) {
        if (event.key === CSB.KEYS.cart || event.key === CSB.KEYS.products) { render(); }
    });

    render();
})();
