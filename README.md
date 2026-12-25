# Mochi Quiz

Web làm test dạng game (đánh boss, power, điểm, thống kê). Bản tĩnh, chạy trên GitHub Pages, không có máy chủ.

- Đề nằm trong `tests/*.md` của thư mục này, gom thành `docs/data/tests.json`. Hiện có hai bài: Định giá doanh nghiệp (135 câu) và Tài chính quốc tế (287 câu).
- Điểm và lượt đang làm dở chỉ nằm trong trình duyệt của từng máy (localStorage). Xóa dữ liệu trình duyệt là mất.
- **Mọi thứ trong `docs/` là công khai, kể cả đáp án.** Đừng soạn đề chứa thông tin riêng tư.

## Lệnh

| Việc | Lệnh |
|---|---|
| Gom lại đề và gắn mã phiên bản (chạy sau mỗi lần sửa đề hoặc mã) | `npm run sync` |
| Xem thử trên máy | `npm run dev` rồi mở http://localhost:8920/san-bug/ |
| Test | `npm test` |
| Vẽ lại biểu tượng | `node scripts/icons.mjs` |

Định dạng đề: `## Tên phần`, `### 1. Câu hỏi`, lựa chọn `- A. ...`, đáp án trong `> [!success]- Đáp án` mở đầu bằng `> **B.** giải thích`.
Trong đề dùng được bảng Markdown và công thức đơn giản trong `$...$` (`\frac`, `\text`, chỉ số `_` `^`, vài ký hiệu như `\times`, `\approx`).

## Đăng bài test mới

```powershell
npm run sync
git add -A
git commit -m "Thêm đề mới"
git push
```

GitHub Pages tự cập nhật sau khoảng một phút.

## Cài đặt GitHub Pages (một lần)

Repo công khai, **Settings > Pages > Deploy from a branch**, nhánh `main`, thư mục `/docs`.

## Khác với web chạy trên máy trong vault

- Không ghi vào `tests/Kết quả.md`.
- Không đọc đề từ vault; đề của vault không có ở đây.
- Phần giao diện (`docs/app.js`, `style.css`, `stats.mjs`) là bản sao từ `tests/app/` của vault ngày 2026-12-23. Sửa ở một nơi thì nơi kia không tự đổi theo.
