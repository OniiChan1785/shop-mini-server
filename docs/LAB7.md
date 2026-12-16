# Lab 7 – phía server

- `.env` / `.env.example`: thêm `CLIENT_URL=http://localhost:5173`.
- `src/app.js`: `cors({ origin: process.env.CLIENT_URL })` – chỉ front-end BookMini được gọi API từ trình duyệt.
- `src/models/category.model.js`: `GET /api/categories` trả thêm `productCount` (LEFT JOIN + COUNT) để trang chủ hiện số sách mỗi danh mục.

Phần web xem `shop-mini-client/docs/LAB7.md`.
