# Lab 6 – API BookMini trên MySQL: kiểm tra dữ liệu, xử lý lỗi, đặt hàng

`shop-mini-server` giờ đọc/ghi **MySQL thật** (không còn mảng tạm `src/data/`). Mọi lỗi trả về JSON với mã HTTP đúng, server không sập.

## Đã làm gì

| Bước | File | Việc đã làm |
|---|---|---|
| 1 | `package.json` | Cài `mysql2`, `zod` (bản 4) |
| 1 | `.env`, `.env.example` | Thêm `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`. `.env.example` không ghi mật khẩu, được commit |
| 1 | `src/config/db.js` (mới) | Pool kết nối MySQL (`mysql2/promise`, 10 kết nối) |
| 1 | `src/utils/HttpError.js` (mới) | Lỗi có kèm mã HTTP |
| 1 | `src/server.js` | Thử `SELECT 1` trước khi mở cổng; lỗi thì in lý do và dừng |
| 1 | `src/data/` | **Đã xóa** (không dùng mảng tạm nữa) |
| 2 | `src/models/product.model.js` (mới) | Mọi câu SQL sản phẩm: tìm kiếm, lọc, sắp xếp, phân trang, thêm, sửa, xóa. Mọi giá trị đi qua dấu `?` |
| 2 | `src/models/category.model.js` (mới) | Danh sách danh mục từ CSDL |
| 3 | `src/validators/product.schema.js` (mới) | Quy tắc zod cho body, query, `:id` |
| 3 | `src/middlewares/validate.js` (mới) | Kiểm tra dữ liệu, sai thì trả 400 kèm danh sách `errors` theo trường |
| 3 | `src/middlewares/errorHandler.js` (mới) | 404 khi sai đường dẫn; đổi lỗi MySQL sang 400/409; lỗi lạ trả 500 |
| 3 | `src/controllers/*.js`, `src/routes/*.js` | Controller gọi model, không cần try/catch (Express 5 tự bắt lỗi async) |
| 4 | `src/validators/order.schema.js` (mới) | Kiểm tra họ tên, số điện thoại (10 số, bắt đầu bằng 0), địa chỉ, giỏ hàng |
| 4 | `src/models/order.model.js` (mới) | Đặt hàng trong **transaction**, khóa dòng bằng `FOR UPDATE`, giá lấy từ CSDL, thiếu hàng trả 409 |
| 4 | `src/app.js` | Thông báo lỗi zod tiếng Việt, thêm `/api/orders`, `notFound` và `errorHandler` ở cuối |
| 5 | `requests.http` | Bản mới cho Lab 6, dùng biến `@api` |

### Khác với code mẫu của đề (cho hợp với BookMini)
- Sản phẩm có thêm `author` và `oldPrice` (cột `author`, `old_price` có từ Lab 5).
- Giữ API `PATCH /api/products/:id/stock` của bài về nhà Lab 5, giờ ghi vào MySQL.
- `validate` coi body rỗng là `{}` để không lỗi 500 khi gửi request không có body.
- `errorHandler` báo 400 "Body không phải JSON hợp lệ" khi gửi JSON sai cú pháp.
- `server.js` in thêm mã lỗi (`ECONNREFUSED`) và nhắc bật MySQL, vì lỗi này không có nội dung.

### Bài tập về nhà (đã làm)
1. `GET /api/orders?status=pending` – danh sách đơn theo trạng thái, kiểm tra `status` bằng `z.enum`.
2. `PATCH /api/orders/:id/status` – đổi trạng thái đơn.
3. Chuyển sang `cancelled` thì **cộng lại tồn kho** từng sách, trong một transaction. Thêm: đơn đã hủy không đổi trạng thái được nữa, đơn đã giao xong (`done`) không hủy được (đều trả 409).

## API

| Phương thức | Đường dẫn | Mã |
|---|---|---|
| GET | `/api/health` | 200 |
| GET | `/api/categories` | 200 |
| GET | `/api/products?keyword=&categoryId=&sort=newest\|price_asc\|price_desc&page=&limit=` | 200, 400 |
| GET | `/api/products/:id` | 200, 400, 404 |
| POST | `/api/products` | 201, 400 |
| PUT | `/api/products/:id` | 200, 400, 404 |
| PATCH | `/api/products/:id/stock` | 200, 400, 404 |
| DELETE | `/api/products/:id` | 204, 404, 409 |
| POST | `/api/orders` | 201, 400, 409 |
| GET | `/api/orders?status=` | 200, 400 |
| GET | `/api/orders/:id` | 200, 404 |
| PATCH | `/api/orders/:id/status` | 200, 400, 404, 409 |

## Kết quả kiểm thử (chạy `requests.http` từ trên xuống, sau khi chạy lại `schema.sql` + `seed.sql`)

| Request | Mã | Kết quả |
|---|---|---|
| GET `/categories` | 200 | 4 danh mục |
| GET `/products?page=1&limit=4&sort=price_asc` | 200 | Dế Mèn, Hoàng Tử Bé, Nhà Giả Kim, Đắc Nhân Tâm; `total: 12`, `totalPages: 3` |
| GET `/products?keyword=nha gia kim` | 200 | "Nhà Giả Kim" (MySQL tìm không phân biệt dấu) |
| GET `/products?sort=abc&page=0` | 400 | Hai lỗi cho `sort` và `page`, tiếng Việt |
| POST `/products` với `name: "A"`, `price: -1` | 400 | Ba lỗi: tên, giá, danh mục |
| POST `/products` hợp lệ | 201 | Sách mới `id: 13` |
| POST `/products` với `categoryId: 99` | 400 | "Dữ liệu tham chiếu không tồn tại" |
| POST `/orders` (2 Đắc Nhân Tâm + 1 Nhà Giả Kim) | 201 | 2 dòng hàng, `total: 239000` (sau khi PUT giá Đắc Nhân Tâm 80.000); tồn kho giảm |
| POST `/orders` đặt 50 The Pragmatic Programmer | 409 | "The Pragmatic Programmer" chỉ còn 2 sản phẩm; tồn kho không đổi |
| DELETE `/products/1` (đã có trong đơn) | 409 | "Không xóa được vì dữ liệu đang được sử dụng" |
| PATCH `/orders/1/status` → `cancelled` | 200 | Tồn kho Đắc Nhân Tâm về lại 25 |

Kiểm tra trực tiếp trong MySQL: đặt đơn hợp lệ thì `stock` giảm đúng; đơn có một sách thiếu hàng thì **cả đơn bị hủy** (rollback), không sách nào bị trừ, bảng `orders` không thêm dòng.

> Lưu ý: lần POST hỏng do sai `categoryId` vẫn làm MySQL tăng AUTO_INCREMENT, nên sách thêm sau đó có id lớn hơn 1. Vì vậy trong `requests.http` request thêm sách hợp lệ được đặt **trước** request sai `categoryId`.

## Cách chạy
1. XAMPP Control Panel → **Start** MySQL (và Apache nếu dùng phpMyAdmin).
2. Muốn dữ liệu sạch: phpMyAdmin → **Import** `database/schema.sql`, rồi `database/seed.sql`.
3. `npm install` → `npm run dev` → terminal in `Đã kết nối MySQL: shopmini`.
4. Mở `requests.http`, bấm **Send Request** từ trên xuống.

**Nộp:** link commit + ảnh: phân trang, lỗi 400 có danh sách `errors`, đặt hàng thành công (201), đặt quá tồn kho (409).
