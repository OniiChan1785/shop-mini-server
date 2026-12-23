# Lab 8 – Tài khoản, phân quyền và bảo mật (phía server)

## Chạy
```
npm install
npm run create-admin -- admin@bookmini.vn BookMini2026 "Quản trị BookMini"
npm run dev
```
`.env` cần thêm `JWT_SECRET` (chuỗi ngẫu nhiên ≥ 32 ký tự) và `JWT_EXPIRES_IN=1d` (mẫu trong `.env.example`). Thiếu hoặc quá ngắn thì server dừng ngay với thông báo "Thiếu JWT_SECRET…".

> Tài khoản admin chỉ dùng để chạy thử trên máy: `admin@bookmini.vn` / `BookMini2026`. Muốn đổi thì chạy lại lệnh `create-admin` với mật khẩu khác.

## Đã làm
| File | Nội dung |
|---|---|
| `package.json` | Thêm `bcryptjs`, `jsonwebtoken`, `helmet`, `express-rate-limit`; script `create-admin` |
| `src/models/user.model.js` | `findByEmail` (chỉ hàm này lấy `password_hash`), `findById`, `create`; thêm `findPasswordHash`, `updatePassword` cho đổi mật khẩu |
| `src/validators/auth.schema.js` | Email cắt khoảng trắng + chữ thường; mật khẩu ≥ 8 ký tự, có chữ và số |
| `src/utils/token.js` | Ký / kiểm tra JWT, token chỉ chứa `sub` và `role` |
| `src/controllers/auth.controller.js` | Đăng ký (bcrypt 10 vòng, luôn là `customer`), đăng nhập (cùng một câu báo lỗi cho sai email / sai mật khẩu), `me`, đổi mật khẩu |
| `src/middlewares/auth.js` | `requireAuth` (đọc `Authorization: Bearer`), `requireRole(...roles)` |
| `src/routes/auth.routes.js` | `/register`, `/login` (tối đa 10 lần / 15 phút / IP → 429), `/me`, `PUT /password` |
| `src/routes/product.routes.js` | Xem: ai cũng được. Thêm / sửa / xóa / sửa tồn kho: chỉ admin |
| `src/routes/order.routes.js` | Mọi route cần đăng nhập; `/my` đặt trước `/:id`; `GET /` và `PATCH /:id/status` chỉ admin |
| `src/controllers/order.controller.js` | `userId` lấy từ token; xem đơn người khác → 404 |
| `src/models/order.model.js` | `findByUser`; danh sách quản trị kèm email người đặt |
| `src/app.js` | `helmet()`, CORS theo `CLIENT_URL`, `express.json({ limit: "100kb" })`, `/api/auth`, kiểm tra `JWT_SECRET` |
| `src/middlewares/errorHandler.js` | Body quá lớn → 413 |
| `src/scripts/create-admin.js` | Tạo / cập nhật tài khoản admin từ dòng lệnh |
| `requests.http` | Phần Lab 8: token lấy **tự động** từ request đăng nhập (`# @name`), không cần chép tay |

## Bảng kết quả (chạy `requests.http` từ trên xuống, CSDL sạch + đã tạo admin)
| Tình huống | Kết quả |
|---|---|
| Đăng ký email đã có | 409 "Email đã được đăng ký" |
| Đăng ký mật khẩu `12345678` | 400 "Mật khẩu phải có chữ" |
| Đăng nhập sai mật khẩu / sai email | 401, cùng câu "Email hoặc mật khẩu không đúng" |
| Đăng nhập sai quá 10 lần trong 15 phút | 429 "Thử quá nhiều lần, vui lòng đợi 15 phút" |
| `POST /products` không token / token khách / token admin | 401 / 403 / 201 |
| `DELETE` sách đã nằm trong đơn | 409 |
| Khách Bình xem `GET /orders/1` của khách An | 404 |
| Bảng `users` | `password_hash` dạng `$2b$10$…` (60 ký tự), không có mật khẩu gốc |
| Header trả về | có `X-Content-Type-Options: nosniff`, `Content-Security-Policy`… (helmet) |

## Bài tập về nhà (làm cả 4)
1. **Quản trị đơn hàng:** `GET /api/orders?status=` và `PATCH /api/orders/:id/status` chỉ admin (khách → 403); hủy đơn cộng lại tồn kho; trang `/admin/orders` ở client.
2. **Đổi mật khẩu:** `PUT /api/auth/password` kiểm tra mật khẩu cũ bằng `bcrypt.compare`; mật khẩu mới phải mạnh và khác mật khẩu cũ.
3. **Tự đăng xuất khi token hết hạn:** response interceptor ở client (xem `shop-mini-client/docs/LAB8.md`).
4. **`npm audit`** (16/12/2026): server `found 0 vulnerabilities`, client `found 0 vulnerabilities` → không cần xử lý. Nên chạy lại định kỳ; nếu có lỗi thì chạy `npm audit fix` rồi kiểm thử lại.

## Mở rộng: Siêu Admin và admin con
- Vai trò: `customer` (khách hàng), `admin` (admin con), `superadmin` (Siêu Admin). Bảng quyền nằm ở `src/utils/permissions.js`.
- Admin con: thêm, sửa sách và tồn kho; xem đơn; xác nhận, giao hàng, hoàn tất đơn. Không được xóa sách, hủy đơn, quản lý tài khoản, sao lưu.
- Siêu Admin: toàn quyền, thêm trang Quản lý tài khoản (`/api/admin/users`) và Sao lưu (`/api/admin/backups`).
- CSDL cũ chạy `npm run migrate-superadmin` một lần. Tạo Siêu Admin: `npm run create-admin -- <email> <mật-khẩu> "<tên>" superadmin`.
- Tài khoản chạy thử trên máy: `admin@bookmini.vn` (Siêu Admin, mật khẩu như trên) và `nhanvien@bookmini.vn` / `NhanVien2026` (admin con).
- Bản sao lưu lưu trong thư mục `backups/` (không đưa lên git). Khôi phục: phpMyAdmin → Import tệp `.sql`.
