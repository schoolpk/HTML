# Cách ghép phần Liên hệ & Quảng cáo vào dự án nhóm

Phần này **không sửa** file nào của thành viên khác. Để ghép, chỉ cần làm các bước sau.

## Bước 1 (bắt buộc): chép file
Chép toàn bộ file trong thư mục này (`lien-he.*`, `lien-he-data.js`, `quang-cao-data.js`, `voucher-wallet.js`, `quan-ly-tin-nhan.*`) vào **thư mục gốc dự án**, cùng chỗ với `index.html` và `chang-spa-beauty-css.css`. Trang liên hệ dùng chung CSS của trang chủ nên phải ở cùng thư mục.

## Bước 2 (nên làm): nối trang chủ sang trang Liên hệ
Trong `index.html`, đổi liên kết "Liên hệ" trên thanh điều hướng:
```html
<!-- cũ -->  <a href="#lh">Liên hệ</a>
<!-- mới -->  <a href="lien-he.html">Liên hệ</a>
```

## Bước 3 (nên làm): để nút Đăng nhập/Đăng ký ở trang Liên hệ mở được popup ở trang chủ
Thêm vào **cuối** file `chang-spa-beauty-js.js`:
```js
// Mở popup khi người dùng đến từ trang khác (ví dụ trang Liên hệ) qua liên kết index.html#dang-nhap hoặc #dang-ky.
if (window.location.hash === "#dang-nhap") {
    showAuthPanel("login");
} else if (window.location.hash === "#dang-ky") {
    showAuthPanel("register");
}
```
Nếu bỏ qua bước này, hai nút đó chỉ đưa về trang chủ mà không mở popup. Các chức năng khác vẫn chạy bình thường.

## Bước 4 (tùy chọn, cần nhóm thống nhất): lối vào trang quản lý tin nhắn
Trang `quan-ly-tin-nhan.html` dùng lại cờ đăng nhập admin của Dashboard (`changSpaAdminAuthenticated`). Hiện chưa có liên kết tới trang này trong Dashboard. Ví dụ thêm vào thanh bên của `dashboard.html`:
```html
<a href="quan-ly-tin-nhan.html">✉️ Tin nhắn liên hệ</a>
```
Nên đặt liên kết ở đâu là do nhóm quyết định.

## Cần chú ý
- Chạy bằng Live Server, dùng **một địa chỉ duy nhất** (ví dụ `http://127.0.0.1:5500`), không trộn `localhost` và `file://`, vì mỗi địa chỉ có kho `localStorage` riêng.
- Nếu làm trang thanh toán: dùng `voucher-wallet.js` (xem mục 3b trong `HUONG_DAN_LIEN_HE_QUANG_CAO.md`).
