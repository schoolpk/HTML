// ===== Kho voucher "Mã của tôi" – dùng chung cho trang liên hệ và (sau này) trang thanh toán =====
// Khóa localStorage: changSpaVoucherWallet. Mỗi mục: { code, claimedAt, usedAt }  (usedAt = "" nghĩa là chưa dùng)
// Thông tin chi tiết của mã (tên, mức ưu đãi, hạn…) nằm ở AdsConfig.vouchers (quang-cao-data.js), kho chỉ lưu "mã nào đã lấy".
//
// Cách dùng ở trang thanh toán:
//   var usable = VoucherWallet.getUsable(AdsConfig.vouchers);  // các mã đã lấy, còn hạn, chưa dùng
//   ... người dùng chọn một mã, đặt hàng thành công ...
//   VoucherWallet.markUsed(code);
var VoucherWallet = (function () {
    var KEY = "changSpaVoucherWallet";

    // Trạng thái theo thời gian: "upcoming" (chưa bắt đầu), "active" (đang hiệu lực), "expired" (hết hạn).
    function stateOf(item, now) {
        now = now || new Date();
        if (item.startsAt && now < new Date(item.startsAt)) { return "upcoming"; }
        if (item.endsAt && now > new Date(item.endsAt)) { return "expired"; }
        return "active";
    }

    // Đọc kho; dữ liệu hỏng thì sao lưu sang khóa ".corrupt" rồi trả về danh sách rỗng (không xóa mất).
    function readAll() {
        var raw = null;
        try { raw = localStorage.getItem(KEY); } catch (error) { return []; }
        if (!raw) { return []; }
        var data;
        try {
            data = JSON.parse(raw);
            if (!Array.isArray(data)) { throw new Error("not array"); }
        } catch (error) {
            try { localStorage.setItem(KEY + ".corrupt", raw); } catch (e) { }
            return [];
        }
        return data.filter(function (entry) { return entry && typeof entry.code === "string"; })
                   .map(function (entry) {
                       return { code: entry.code, claimedAt: String(entry.claimedAt || ""), usedAt: String(entry.usedAt || "") };
                   })
                   .sort(function (a, b) { return new Date(b.claimedAt) - new Date(a.claimedAt); }); // mã lấy gần nhất lên đầu
    }

    function writeAll(list) {
        try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch (error) { return false; }
    }

    function find(code) {
        return readAll().filter(function (entry) { return entry.code === code; })[0];
    }

    function has(code) { return !!find(code); }

    // Lấy mã: trả về "ok" | "exists" (đã lấy rồi) | "error" (không lưu được).
    function claim(code) {
        if (has(code)) { return "exists"; }
        var list = readAll();
        list.push({ code: code, claimedAt: new Date().toISOString(), usedAt: "" });
        return writeAll(list) ? "ok" : "error";
    }

    // Đánh dấu mã đã dùng (sau khi đặt hàng thành công). Mã chưa lấy hoặc đã dùng thì không đổi.
    function markUsed(code) {
        var list = readAll();
        for (var i = 0; i < list.length; i++) {
            if (list[i].code === code && !list[i].usedAt) {
                list[i].usedAt = new Date().toISOString();
                return writeAll(list);
            }
        }
        return false;
    }

    // Danh sách mã (lấy từ cấu hình `vouchers`) mà người dùng đã lấy, còn hạn và chưa dùng.
    function getUsable(vouchers, now) {
        return vouchers.filter(function (voucher) {
            var entry = find(voucher.code);
            return entry && !entry.usedAt && stateOf(voucher, now) === "active";
        });
    }

    return { KEY: KEY, stateOf: stateOf, readAll: readAll, has: has, claim: claim, markUsed: markUsed, getUsable: getUsable };
})();
