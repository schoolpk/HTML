// Dọn sản phẩm mẫu cũ (do bản trước tự nạp) khỏi localStorage. Chạy trước mọi script khác.
// Chỉ xóa mục khớp đúng tên mẫu, có emoji và không có ảnh; sản phẩm admin thêm (không emoji) được giữ nguyên.
(function () {
    var NAMES = ["Sữa rửa mặt trà xanh", "Serum Vitamin C", "Kem dưỡng ẩm hoa hồng", "Kem chống nắng SPF50", "Toner cấp ẩm diếp cá", "Mặt nạ đất sét", "Son lì cam đất", "Phấn má hồng", "Mascara chống trôi", "Kẻ mày tự nhiên", "Sữa tắm thảo mộc", "Dưỡng thể bơ hạt mỡ", "Muối tắm thư giãn"];
    try {
        var data = JSON.parse(localStorage.getItem("changSpaProducts"));
        if (!Array.isArray(data)) { return; }
        var kept = data.filter(function (p) {
            return !(Array.isArray(p) && p[0] && !p[8] && NAMES.indexOf(p[1]) >= 0);
        });
        if (kept.length !== data.length) { localStorage.setItem("changSpaProducts", JSON.stringify(kept)); }
    } catch (error) { }
})();
