# Học cùng Heo 🐷

Web học thuộc **hệ thống tài khoản kế toán doanh nghiệp theo Thông tư 200/2014/TT-BTC** (Phụ lục 1), cùng chú heo hồng cổ vũ.

## Có gì trong web

- **Thẻ ghi nhớ**: lật thẻ số ↔ tên, heo nhắc lại đúng lúc sắp quên (lặp lại ngắt quãng, kiểu hộp Leitner).
- **Khoanh trắc nghiệm**: 10 câu, hỏi số → tên, tên → số, loại tài khoản, số dư.
- **Luyện viết**: nhìn tên gõ số, hoặc nhìn số gõ tên (gõ không dấu cũng được).
- **Ghép cặp**: nối số với tên, tính giờ.
- **Tra cứu**: toàn bộ 235 tài khoản (76 cấp 1, 150 cấp 2, 9 cấp 3), có ý nghĩa và số dư của tài khoản cấp 1.
- **Mẹo nhớ** và **lộ trình 5 ngày**.

### Nguyên lý kế toán, chương 1 đến 5

- **Tóm tắt từng chương**: giới thiệu kế toán, ghi nhận nghiệp vụ, khóa sổ và bảng cân đối thử, sổ ghi chép ban đầu, bút toán điều chỉnh. Giữ thuật ngữ tiếng Anh, có phần liên hệ TT200.
- **Thuật ngữ Anh–Việt**: 110 từ, học bằng lật thẻ, trắc nghiệm hoặc danh sách.
- **Luyện bài**: 64 câu trắc nghiệm có lời giải, chọn theo chương.
- **Bài tổng hợp**: định khoản một tháng của tiệm bánh, khóa sổ, lập bảng cân đối thử, xem lời giải từng bước.

Nội dung được tóm tắt lại bằng lời của web từ bài giảng trên lớp, không chép nguyên văn sách. Câu hỏi được viết mới theo cùng chủ đề với bài tập trên lớp.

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

## Thêm nội dung nguyên lý

Nằm trong `nguyen-ly.js`:

- `CHAPTERS`: tóm tắt chương.
- `TERMS`: mỗi dòng `['tiếng Anh', 'tiếng Việt', 'giải thích ngắn', số chương]`.
- `PRACTICE`: mỗi câu `{ ch: chương, q: 'câu hỏi', o: [4 đáp án], a: số thứ tự đáp án đúng (đếm từ 0), why: 'lời giải' }`. Web tự xáo thứ tự đáp án.

## Ghi chú về nguồn

Phụ lục 1 ghi TK 5212 là *Giảm giá hàng bán*, 5213 là *Hàng bán bị trả lại*; Điều 81 của Thông tư và file Excel ghi ngược lại. Web dùng theo Điều 81: **5212 Hàng bán bị trả lại, 5213 Giảm giá hàng bán**.

## Đưa lên mạng (GitHub Pages)

Settings → Pages → Branch `main`, thư mục `/ (root)` → Save. Trên tài khoản GitHub miễn phí, Pages chỉ chạy với repo công khai (public).

## Ghim vào màn hình chính (hình con heo)

Mở web bằng địa chỉ GitHub Pages trên Safari → nút Chia sẻ → **Thêm vào MH chính**. Biểu tượng là hình heo (`apple-touch-icon*.png`, `icon-*.png`). Nếu trước đó đã ghim rồi, xóa biểu tượng cũ rồi ghim lại để iPad lấy hình mới.
