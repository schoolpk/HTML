// ===== Lớp dữ liệu tin nhắn liên hệ (dùng chung cho lien-he.js và trang quản lý sau này) =====
// Khóa localStorage: changSpaContacts
// Mỗi bản ghi: id, name, phone, email, topic, message, createdAt, status, adminNote
// + (chỉ tin hợp tác) partnerType, company, link
var ContactStore = (function () {
    var KEY = "changSpaContacts";
    var STATUSES = ["Chưa xử lý", "Đang xử lý", "Đã xử lý"];

    // Tạo ID duy nhất cho mỗi tin nhắn.
    function newId() {
        return "msg-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
    }

    // Chuẩn hóa một bản ghi (kể cả bản cũ chỉ có trường "time"); đặt changed.value = true nếu phải bổ sung.
    function normalize(record, changed) {
        if (!record || typeof record !== "object") { return null; }
        var result = {
            id: record.id || (changed.value = true, newId()),
            name: String(record.name || ""),
            phone: String(record.phone || ""),
            email: String(record.email || ""),
            topic: String(record.topic || ""),
            message: String(record.message || ""),
            createdAt: record.createdAt || record.time || (changed.value = true, new Date().toISOString()),
            status: STATUSES.indexOf(record.status) >= 0 ? record.status : (changed.value = true, STATUSES[0]),
            adminNote: String(record.adminNote || ""),
            // Thông tin hợp tác quảng cáo (tùy chọn; bản ghi cũ không có thì để trống, không coi là thay đổi)
            partnerType: String(record.partnerType || ""),
            company: String(record.company || ""),
            link: String(record.link || "")
        };
        if (record.time !== undefined) { changed.value = true; }
        return result;
    }

    // Đọc toàn bộ tin nhắn; tự nâng cấp bản ghi cũ và lưu lại. Dữ liệu hỏng được sao lưu, không bị xóa.
    function readAll() {
        var raw = null;
        var data = [];
        try { raw = localStorage.getItem(KEY); } catch (error) { return []; }
        if (!raw) { return []; }

        try {
            data = JSON.parse(raw);
            if (!Array.isArray(data)) { throw new Error("not array"); }
        } catch (error) {
            try { localStorage.setItem(KEY + ".corrupt", raw); } catch (e) { }
            return [];
        }

        var changed = { value: false };
        var list = data.map(function (record) { return normalize(record, changed); })
                       .filter(function (record) { return record !== null; });
        if (changed.value) { writeAll(list); }
        return list;
    }

    function writeAll(list) {
        try {
            localStorage.setItem(KEY, JSON.stringify(list));
            return true;
        } catch (error) {
            return false;
        }
    }

    // Thêm tin nhắn mới (trạng thái ban đầu "Chưa xử lý"); trả về bản ghi, hoặc null nếu lưu thất bại.
    function add(data) {
        var changed = { value: false };
        var record = normalize({
            name: data.name, phone: data.phone, email: data.email,
            topic: data.topic, message: data.message,
            partnerType: data.partnerType, company: data.company, link: data.link
        }, changed);
        var list = readAll();
        list.push(record);
        return writeAll(list) ? record : null;
    }

    // Cập nhật một số trường (status, adminNote) của tin nhắn theo id.
    function update(id, changes) {
        var list = readAll();
        for (var i = 0; i < list.length; i++) {
            if (list[i].id === id) {
                if (changes.status !== undefined && STATUSES.indexOf(changes.status) >= 0) { list[i].status = changes.status; }
                if (changes.adminNote !== undefined) { list[i].adminNote = String(changes.adminNote); }
                return writeAll(list);
            }
        }
        return false;
    }

    // Xóa tin nhắn theo id.
    function remove(id) {
        var list = readAll();
        var rest = list.filter(function (record) { return record.id !== id; });
        return rest.length !== list.length && writeAll(rest);
    }

    return { PARTNER_TOPIC: "Hợp tác quảng cáo", STATUSES: STATUSES, readAll: readAll, add: add, update: update, remove: remove };
})();
