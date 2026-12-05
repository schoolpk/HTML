// ===== Trang Giỏ hàng: xem/sửa giỏ (tự do), đặt hàng thì bắt buộc đăng nhập =====
(function () {
    "use strict";

    var ORDERS_KEY = "changSpaOrders";
    var MAX_QTY = 99;
    var $ = function (id) { return document.getElementById(id); };

    function make(tag, className, text) {
        var el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined) el.textContent = text;
        return el;
    }

    // Tìm sản phẩm theo tên để lấy ảnh hiện tại (giỏ chỉ lưu emoji, tên, giá, số lượng).
    function findProduct(name) {
        return CSB.getProducts().filter(function (p) { return Array.isArray(p) && p[1] === name; })[0];
    }

    function render() {
        var cart = CSB.getCart();
        var empty = cart.length === 0;

        $("cart-empty").hidden = !empty;
        $("cart-box").hidden = empty;
        if (empty) { return; }

        var body = $("cart-body");
        var total = 0;
        var count = 0;
        body.textContent = "";

        cart.forEach(function (item, index) {
            var lineTotal = (Number(item.price) || 0) * item.qty;
            total += lineTotal;
            count += item.qty;

            var product = findProduct(item.name);
            var thumb = make("div", "ct-thumb");
            if (product && product[8]) {
                var image = document.createElement("img");
                image.src = product[8];
                image.alt = item.name;
                image.onerror = function () { image.remove(); thumb.textContent = item.emoji || "✨"; };
                thumb.appendChild(image);
            } else {
                thumb.textContent = item.emoji || (product && product[0]) || "✨";
            }

            var tdProd = make("td");
            var wrap = make("div", "ct-prod");
            wrap.appendChild(thumb);
            wrap.appendChild(make("span", "ct-name", item.name));
            tdProd.appendChild(wrap);

            var minus = make("button", "", "−");
            var plus = make("button", "", "+");
            minus.type = "button"; plus.type = "button";
            minus.setAttribute("aria-label", "Giảm số lượng " + item.name);
            plus.setAttribute("aria-label", "Tăng số lượng " + item.name);
            minus.addEventListener("click", function () { changeQty(index, -1); });
            plus.addEventListener("click", function () { changeQty(index, 1); });
            var qty = make("div", "qty");
            qty.appendChild(minus);
            qty.appendChild(make("b", "", String(item.qty)));
            qty.appendChild(plus);
            var tdQty = make("td");
            tdQty.appendChild(qty);

            var del = make("button", "ct-del", "✕");
            del.type = "button";
            del.setAttribute("aria-label", "Xóa " + item.name + " khỏi giỏ");
            del.addEventListener("click", function () { removeItem(index); });
            var tdDel = make("td");
            tdDel.appendChild(del);

            var tr = document.createElement("tr");
            tr.appendChild(tdProd);
            tr.appendChild(make("td", "ct-price", CSB.formatPrice(item.price)));
            tr.appendChild(tdQty);
            tr.appendChild(make("td", "ct-price", CSB.formatPrice(lineTotal)));
            tr.appendChild(tdDel);
            body.appendChild(tr);
        });

        $("sum-count").textContent = count;
        $("sum-total").textContent = CSB.formatPrice(total);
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
        var cart = CSB.getCart();
        var name = $("o-name").value.trim();
        var phone = $("o-phone").value.trim();
        var address = $("o-address").value.trim();

        message.textContent = "";

        if (!me) { message.textContent = "Phiên đăng nhập đã hết. Hãy đăng nhập lại."; return; }
        if (cart.length === 0) { message.textContent = "Giỏ hàng đang trống."; return; }
        if (name.length < 2) { message.textContent = "Vui lòng nhập họ và tên."; $("o-name").focus(); return; }
        if (!/^(0|\+84)\d{9}$/.test(phone.replace(/[\s.\-]/g, ""))) {
            message.textContent = "Số điện thoại không hợp lệ (ví dụ 0912345678).";
            $("o-phone").focus();
            return;
        }
        if (address.length < 5) { message.textContent = "Vui lòng nhập địa chỉ nhận hàng."; $("o-address").focus(); return; }

        var total = cart.reduce(function (sum, item) { return sum + (Number(item.price) || 0) * item.qty; }, 0);
        var order = {
            id: "DH-" + Date.now().toString(36).toUpperCase(),
            email: me.email,
            name: name,
            phone: phone,
            address: address,
            items: cart,
            total: total,
            createdAt: new Date().toISOString()
        };

        var orders = CSB.read(ORDERS_KEY, []);
        if (!Array.isArray(orders)) { orders = []; }
        orders.push(order);

        if (!CSB.write(ORDERS_KEY, orders)) {
            message.textContent = "Không lưu được đơn hàng vào trình duyệt. Vui lòng thử lại.";
            return;
        }

        CSB.saveCart([]);
        $("cart-box").hidden = true;
        $("cart-empty").hidden = true;
        $("done-id").textContent = order.id;
        $("done-box").hidden = false;
    });

    // Cập nhật khi giỏ đổi ở tab khác.
    window.addEventListener("storage", function (event) {
        if (event.key === "changSpaCart") { render(); }
    });

    render();
})();
