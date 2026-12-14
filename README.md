# Học cùng Heo 🐷

Web học thuộc **hệ thống tài khoản kế toán doanh nghiệp theo Thông tư 200/2014/TT-BTC** (Phụ lục 1), cùng chú heo hồng cổ vũ.

## Có gì trong web

- **Thẻ ghi nhớ**: lật thẻ số ↔ tên, heo nhắc lại đúng lúc sắp quên (lặp lại ngắt quãng, kiểu hộp Leitner).
- **Khoanh trắc nghiệm**: 10 câu, hỏi số → tên, tên → số, loại tài khoản, số dư.
- **Luyện viết**: nhìn tên gõ số, hoặc nhìn số gõ tên (gõ không dấu cũng được).
- **Ghép cặp**: nối số với tên, tính giờ.
- **Tra cứu**: toàn bộ 235 tài khoản (76 cấp 1, 150 cấp 2, 9 cấp 3), có ý nghĩa và số dư của tài khoản cấp 1.
- **Mẹo nhớ** và **lộ trình 5 ngày**.

Tiến độ lưu trong trình duyệt của máy đang dùng (localStorage).

## Chạy thử

Mở `index.html` bằng trình duyệt là chạy, không cần cài gì.

## Thêm hoặc sửa tài khoản

Mọi dữ liệu nằm trong `data.js`. Mỗi dòng là một tài khoản:

```js
{"so": "111", "ten": "Tiền mặt", "cap": 1, "loai": 1, "du": "N", "y": "Ý nghĩa ngắn"},
{"so": "1111", "ten": "Tiền Việt Nam", "cap": 2, "cha": "111", "loai": 1},
```

- `du`: `N` dư Nợ, `C` dư Có, `L` lưỡng tính, `0` không có số dư.
- `note`: ghi chú thêm (không bắt buộc).

## Ghi chú về nguồn

Phụ lục 1 ghi TK 5212 là *Giảm giá hàng bán*, 5213 là *Hàng bán bị trả lại*; Điều 81 của Thông tư và file Excel ghi ngược lại. Web dùng theo Điều 81: **5212 Hàng bán bị trả lại, 5213 Giảm giá hàng bán**.

## Đưa lên mạng (GitHub Pages)

Settings → Pages → Branch `main`, thư mục `/ (root)` → Save. Trên tài khoản GitHub miễn phí, Pages chỉ chạy với repo công khai (public).
