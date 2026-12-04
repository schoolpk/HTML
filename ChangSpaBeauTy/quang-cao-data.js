// ===== Cấu hình nội dung quảng cáo (chỉnh sửa ở đây, không cần sửa lien-he.js) =====
// Thời gian dùng định dạng ISO có múi giờ Việt Nam (+07:00), ví dụ "2026-12-31T23:59:59+07:00".
// Không có startsAt/endsAt = áp dụng thường xuyên.
// sample: true = dữ liệu mẫu (trang sẽ hiện nhãn "Mẫu"). Khi có ưu đãi thật hãy đổi thành false hoặc xóa dòng này.
var AdsConfig = {
    // Chiến dịch dùng cho đồng hồ đếm ngược
    campaign: {
        name: "Ưu đãi cuối năm 2026 (dữ liệu mẫu)",
        startsAt: "2026-11-01T00:00:00+07:00",
        endsAt: "2026-12-31T23:59:59+07:00"
    },

    // Banner trình chiếu. image: đường dẫn ảnh tương đối trong dự án (ví dụ "images/banner1.jpg"); để "" thì dùng icon.
    banners: [
        { kicker: "ƯU ĐÃI GIAO HÀNG", title: "Miễn phí vận chuyển toàn quốc",
          text: "Đặt hàng ở bất kỳ đâu, thanh toán khi nhận hàng (COD) – không lo rủi ro.",
          icon: "🚚", image: "", ctaText: "Mua sắm ngay", ctaHref: "index.html#sp" },
        { kicker: "CHÍNH HÃNG", title: "Hàng chính hãng 100%",
          text: "Sản phẩm làm đẹp cao cấp từ thiên nhiên, an toàn cho mọi loại da.",
          icon: "🌿", image: "", ctaText: "Xem sản phẩm", ctaHref: "index.html#sp" },
        { kicker: "YÊN TÂM MUA SẮM", title: "Đổi trả trong 7 ngày",
          text: "Không ưng ý? Liên hệ ngay với ChangSpaBeauTy để được hỗ trợ đổi trả.",
          icon: "🔄", image: "", ctaText: "Liên hệ hỗ trợ", ctaHref: "#lien-he-form" },
        { kicker: "ĐỐI TÁC", title: "Cùng quảng bá với ChangSpaBeauTy",
          text: "Nhãn hàng, nhà sáng tạo nội dung hay đại lý đều có thể gửi yêu cầu hợp tác.",
          icon: "🤝", image: "", ctaText: "Gửi yêu cầu hợp tác", ctaHref: "#hop-tac" }
    ],

    // Mã ưu đãi (bản demo: chỉ lấy vào "Mã của tôi", chưa áp dụng vào giỏ hàng/thanh toán)
    vouchers: [
        { code: "FREESHIP", title: "Miễn phí vận chuyển", discount: "Miễn phí giao hàng",
          condition: "Giao hàng toàn quốc, thanh toán khi nhận hàng (COD).", sample: false },
        { code: "CHANGSPA10", title: "Giảm giá đơn đầu tiên", discount: "Giảm 10%",
          condition: "Đơn hàng đầu tiên của khách mới.", sample: true,
          startsAt: "2026-11-01T00:00:00+07:00", endsAt: "2026-12-31T23:59:59+07:00" },
        { code: "THANHVIEN", title: "Ưu đãi thành viên", discount: "Ưu đãi dành riêng cho thành viên",
          condition: "Có tài khoản ChangSpaBeauTy.", sample: true,
          startsAt: "2026-11-01T00:00:00+07:00", endsAt: "2026-12-31T23:59:59+07:00" }
    ]
};
