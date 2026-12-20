# Quy hoạch TP.HCM 100 năm: website tra cứu bản vẽ

Website tĩnh (HTML, CSS, JS thuần), không cần cài đặt hay build. Mở `index.html` bằng trình duyệt là chạy.

## Cấu trúc
| Tệp | Việc của nó |
|---|---|
| `index.html` | Khung trang: thanh tìm kiếm, chip chủ đề, lưới thẻ, khung xem bản đồ |
| `css/style.css` | Giao diện. Màu sáng/tối nằm ở các biến đầu tệp |
| `js/data.js` | **Nội dung**: 6 chủ đề (`GROUPS`) và 26 bản vẽ (`MAPS`) với tóm tắt, số liệu |
| `js/app.js` | Lọc, tìm kiếm, phóng to bản đồ, biểu đồ |
| `img/NN.webp`, `img/NNt.webp` | Ảnh bản đồ cỡ lớn (2200 px) và ảnh thu nhỏ (640 px) |

## Làm tiếp
- Sửa chữ, số liệu: chỉnh `js/data.js`. Bản nào có `verify: true` là số liệu đọc từ ảnh nhỏ, cần đối chiếu bản gốc.
- Thêm bản đồ: thêm ảnh `img/27.webp`, `img/27t.webp` rồi thêm một khối vào `MAPS`.
- Thêm chủ đề: thêm vào `GROUPS`, đặt `group` của bản đồ trùng `id` chủ đề.
- Địa chỉ dạng `index.html#bd-07` mở thẳng bản vẽ 07.
- Chạy qua máy chủ cục bộ nếu muốn: `python3 -m http.server 8000`.

## Nguồn
Ảnh là bộ bản vẽ kèm hồ sơ Quy hoạch tổng thể TP.HCM 2025–2050, tầm nhìn 100 năm (VIUP, BCG, Nikken). Tóm tắt do người làm web đọc lại, chưa đối chiếu từng chữ với QĐ 7308/QĐ-UBND.
