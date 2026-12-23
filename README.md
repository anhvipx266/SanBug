# Săn bug

Web làm test dạng game (đánh boss, power, điểm, thống kê). Bản tĩnh, chạy trên GitHub Pages, không có máy chủ.

- Đề lấy từ vault Knowledge (`tests/năm/tháng/*.md`), gom thành `docs/data/tests.json`.
- Điểm và lượt đang làm dở chỉ nằm trong trình duyệt của từng máy (localStorage). Xóa dữ liệu trình duyệt là mất.
- **Mọi thứ trong `docs/` là công khai, kể cả đáp án.** Đừng soạn đề chứa thông tin riêng tư.

## Lệnh

| Việc | Lệnh |
|---|---|
| Gom lại đề từ vault | `npm run sync` |
| Xem thử trên máy | `npm run dev` rồi mở http://localhost:8920/san-bug/ |
| Test | `npm test` |
| Vẽ lại biểu tượng | `node scripts/icons.mjs` |

Vault mặc định ở `D:\Data\Knowledge\Knowledge`; đổi bằng biến môi trường `SANBUG_VAULT`.
Bước gom đề dùng chung bộ đọc đề `tests/app/parse.mjs` của vault.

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
- Liên kết tới trang wiki mở bằng `obsidian://open?vault=...`, chỉ chạy trên máy có vault đó.
- Phần giao diện (`docs/app.js`, `style.css`, `stats.mjs`) là bản sao từ `tests/app/` của vault ngày 2026-12-23. Sửa ở một nơi thì nơi kia không tự đổi theo.
