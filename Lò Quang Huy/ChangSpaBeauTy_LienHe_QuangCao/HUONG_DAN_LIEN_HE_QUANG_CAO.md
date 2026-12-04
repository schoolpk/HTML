# Hồ sơ bàn giao – Phần Liên hệ & Quảng cáo (ChangSpaBeauTy)

## 1. Danh sách file của phần này
| File | Vai trò |
| --- | --- |
| `lien-he.html` / `lien-he.css` / `lien-he.js` | Trang khách hàng: banner, mã ưu đãi, sản phẩm ưu đãi, hợp tác quảng cáo, liên hệ, FAQ |
| `lien-he-data.js` | Lớp `ContactStore`: đọc/ghi/chuẩn hóa tin nhắn (dùng chung 2 trang) |
| `quang-cao-data.js` | Cấu hình banner, voucher, chiến dịch (sửa nội dung quảng cáo tại đây) |
| `voucher-wallet.js` | Kho voucher "Mã của tôi" (`VoucherWallet`): lấy mã, kiểm tra còn dùng được, đánh dấu đã dùng. **Dùng chung với trang thanh toán** |
| `quan-ly-tin-nhan.html` / `.css` / `.js` | Trang quản lý tin nhắn (cần đăng nhập admin) |
| `du-lieu-mau-tin-nhan.json` | 4 tin nhắn giả lập để thử |
| `TICH_HOP_VOI_TRANG_CHU.md` | Các bước ghép vào dự án nhóm (đổi link "Liên hệ", mở popup đăng nhập…) |

Phần này **không sửa** file của thành viên khác. Cần có sẵn trong cùng thư mục: `chang-spa-beauty-css.css` (CSS dùng chung).

## 2. Cách chạy
1. Đặt tất cả file vào cùng một thư mục dự án (cùng `index.html`, `dashboard.html`, `chang-spa-beauty-css.css`).
2. Mở bằng **Live Server**, dùng một địa chỉ duy nhất, ví dụ `http://127.0.0.1:5500` (không trộn `localhost`, `127.0.0.1` và `file://`).
3. Trang khách: `/lien-he.html`.
4. Trang quản lý: mở `/index.html`, bấm **Đăng nhập** với `admin@gmail.com` / `123456` (sẽ sang Dashboard). Rồi **trong cùng thẻ trình duyệt** gõ địa chỉ `/quan-ly-tin-nhan.html`.
5. Nạp dữ liệu mẫu (tùy chọn): mở Console (F12) ở trang liên hệ và chạy:
```js
fetch("du-lieu-mau-tin-nhan.json").then(r => r.json()).then(d => { localStorage.setItem("changSpaContacts", JSON.stringify(d)); location.reload(); });
```
Xóa dữ liệu thử: `localStorage.removeItem("changSpaContacts")`.

## 3. Khóa localStorage và cấu trúc dữ liệu
| Khóa | Nội dung | Ai ghi |
| --- | --- | --- |
| `changSpaContacts` | Danh sách tin nhắn | Phần Liên hệ (`ContactStore`) |
| `changSpaContacts.corrupt` | Bản sao lưu khi dữ liệu bị hỏng | `ContactStore` |
| `changSpaVoucherWallet` | Các mã đã lấy: `{ code, claimedAt, usedAt }` (thông tin chi tiết của mã nằm ở `AdsConfig.vouchers`) | `VoucherWallet` |
| `changSpaVoucherWallet.corrupt` | Bản sao lưu khi kho mã bị hỏng | `VoucherWallet` |
| `changSpaProducts` | Danh sách sản phẩm (mảng 9 phần tử) | Dashboard của nhóm – phần này chỉ **đọc** |
| `changSpaAdminAuthenticated` (sessionStorage) | Cờ đăng nhập admin | Trang chủ – phần này chỉ **đọc** |

Mỗi tin nhắn: `id`, `name`, `phone`, `email`, `topic`, `message`, `createdAt`, `status` (Chưa xử lý / Đang xử lý / Đã xử lý), `adminNote`; riêng tin hợp tác thêm `partnerType`, `company`, `link`.

## 3b. Hướng dẫn cho người làm trang thanh toán (dùng kho voucher)
Nạp theo thứ tự: `quang-cao-data.js` → `voucher-wallet.js`, rồi:
```js
// 1) Lấy các mã khách có thể chọn khi thanh toán (đã lấy, còn hạn, chưa dùng)
var usable = VoucherWallet.getUsable(AdsConfig.vouchers);   // mỗi phần tử có code, title, discount, condition, startsAt, endsAt

// 2) Sau khi đặt hàng thành công với mã được chọn
VoucherWallet.markUsed(code);                                // trả về true nếu đánh dấu được
```
Lưu ý: `AdsConfig.vouchers` chỉ mô tả mức ưu đãi bằng chữ (`discount`), **chưa có số liệu để tính tiền** (mức giảm, đơn tối thiểu, mức giảm tối đa: không có). Nhóm cần thống nhất thêm trường số nếu muốn trừ tiền thật. Kho mã gắn với trình duyệt, chưa gắn với tài khoản (đăng nhập hiện chỉ là mô phỏng).

## 4. Checklist kiểm thử (đã chạy trên trình duyệt giả lập, Chromium)
- [x] Mở qua server cục bộ: không lỗi đường dẫn CSS/JS; không tràn ngang ở 360/768/1280px.
- [x] Biểu mẫu: bỏ trống, email/SĐT sai, nội dung quá ngắn, hợp lệ, bấm đúp (chỉ lưu 1 tin).
- [x] Lưu trữ: nhiều tin, tải lại trang vẫn còn, `id` ổn định; bản ghi cũ (có `time`) được nâng cấp; dữ liệu hỏng được sao lưu.
- [x] Quản lý: thống kê, tìm kiếm (tên/email/SĐT/đơn vị), lọc trạng thái + chủ đề, xóa bộ lọc, chi tiết, đổi trạng thái, ghi chú, xóa có xác nhận (hủy không mất tin), xuất CSV.
- [x] Quảng cáo: chuyển banner, nút trước/sau, nút CTA đúng đích, sao chép voucher (kiểm tra clipboard), trạng thái chưa bắt đầu / còn hạn / hết hạn, đếm ngược theo hạn chiến dịch.
- [x] Lấy mã / Mã của tôi: lấy mã, nút đổi thành "Đã lấy", tải lại vẫn còn, lấy trùng không tạo thêm, mã mới nhất lên đầu, trạng thái còn hạn / hết hạn / đã dùng, mã không còn trong cấu hình thì ẩn, dữ liệu hỏng được sao lưu, trạng thái rỗng, thông báo khi thiếu `voucher-wallet.js`, `getUsable` và `markUsed`.
- [x] Hợp tác: nút và các nhóm đối tượng chọn sẵn chủ đề, trường tùy chọn hiện/ẩn đúng, gửi được khi bỏ trống, xuất hiện trong trang quản lý và lọc được theo chủ đề.
- [x] Giao diện: bàn phím (FAQ, nút giữ focus, banner không bị trượt lệch khi bấm Tab), thông báo khi thiếu file dữ liệu, giao diện sáng/tối, lỗi hiển thị ngay dưới trường, trạng thái rỗng (quản lý, ưu đãi).
- [x] An toàn: dữ liệu khách hiển thị bằng `textContent` (`<img onerror>` không chạy); CSV escape dấu phẩy, ngoặc kép, xuống dòng và chặn ô bắt đầu bằng `= + - @`.
- [x] Không dùng thông tin khách thật; không thông báo "đã gửi email/đã liên hệ" (chỉ "Đã ghi nhận tin nhắn").
- [x] File của thành viên khác (`index.html`, `dashboard.*`, `chang-spa-beauty-*`) giữ nguyên bản gốc.
- [ ] Chưa kiểm thử trên thiết bị thật (điện thoại thật, Safari, Firefox) – cần bạn tự thử.
- [ ] Chưa kiểm thử mở file CSV bằng Excel thật.

## 5. Giới hạn của bản demo
- Dữ liệu chỉ nằm trong trình duyệt của một máy; không đồng bộ giữa các máy; xóa dữ liệu trình duyệt sẽ mất tin nhắn.
- Không gửi email, không có backend. Trang quản lý dùng cờ `sessionStorage` nên **không an toàn** để quản lý dữ liệu thật.
- Voucher chỉ được lấy vào "Mã của tôi", chưa áp dụng vào giỏ hàng/thanh toán (dự án chưa có chức năng này). Chưa kiểm thử với một trang thanh toán thật.
- Nội dung có nhãn "Mẫu" (`CHANGSPA10`, `THANHVIEN`, tên chiến dịch, hạn 31/12/2026) là dữ liệu mẫu – nhóm chưa có thông tin thật.
- Khi mở file CSV bằng Excel, số điện thoại bắt đầu bằng 0 có thể bị mất số 0 (đặc tính của Excel); số bắt đầu bằng `+` được thêm dấu `'` phía trước để chặn công thức. Nên dùng chức năng nhập dữ liệu (Data > From Text/CSV) và đặt cột điện thoại là Text nếu cần.
- Chưa có trang quản trị quảng cáo; chỉnh nội dung qua `quang-cao-data.js`. Banner đang dùng icon, chưa có ảnh thật.

## 6. Việc cần thống nhất khi tích hợp với nhóm
1. `index.html`: đổi liên kết "Liên hệ" từ `#lh` sang `lien-he.html`.
2. `chang-spa-beauty-js.js`: thêm xử lý `#dang-nhap` / `#dang-ky` để nút Đăng nhập/Đăng ký ở trang liên hệ mở đúng popup (đoạn mã mẫu có trong `TICH_HOP_VOI_TRANG_CHU.md`).
3. Đặt liên kết tới `quan-ly-tin-nhan.html` ở đâu trong Dashboard; cách xác thực và quyền xem/xóa tin nhắn.
4. Giữ nguyên cấu trúc mảng sản phẩm `changSpaProducts` (trang liên hệ đọc theo vị trí: [0] emoji, [1] tên, [2] giá, [3] đã bán, [5] nhãn, [6] màu nhãn, [7] danh mục, [8] ảnh).
5. Nếu triển khai nhiều máy hoặc hosting: chuyển từ localStorage sang backend + cơ sở dữ liệu.
