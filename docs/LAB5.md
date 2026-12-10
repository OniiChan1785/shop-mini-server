# Lab 5 – CSDL BookMini và REST API đầu tiên với Express

Back-end của BookMini, đặt cạnh front-end, mỗi cái một repository:

```
LTCNHD/
├── shop-mini-client/   # React (Lab 1–4)
└── shop-mini-server/   # Express (từ Lab 5)
```

## Đã làm gì

| Bước | File | Việc đã làm |
|---|---|---|
| 1 | `database/schema.sql` | CSDL `shopmini` 5 bảng: `categories`, `products`, `users`, `orders`, `order_items` (khóa chính, khóa ngoại như đề). Bảng `products` thêm 2 cột cho sách: `author`, `old_price` |
| 1 | `database/seed.sql` | 4 danh mục của BookMini (Kỹ năng sống, Văn học, Công nghệ, Thiếu nhi) và **12 cuốn sách**: 11 cuốn giống front-end + "Code Dạo Ký Sự" |
| 2 | `package.json` | `"type": "module"`, script `dev` (`node --watch --env-file=.env`) và `start`; cài `express` 5, `cors` |
| 2 | `.env`, `.env.example`, `.gitignore` | `PORT=4000`; không đưa `.env`, `node_modules` lên GitHub |
| 3 | `src/app.js` | `cors()`, `express.json()`, `GET /api/health`, gắn route, trả 404 khi sai đường dẫn |
| 3 | `src/server.js` | Mở cổng 4000 |
| 4 | `src/data/products.js` | 6 cuốn sách tạm trong bộ nhớ (buổi 6 thay bằng MySQL) |
| 4 | `src/controllers/product.controller.js` | 5 hàm `getAll`, `getById`, `create`, `update`, `remove` |
| 4 | `src/routes/product.routes.js` | Nối URL với controller |
| 5 | `requests.http` | Kiểm thử bằng REST Client |

### API

| Phương thức | Đường dẫn | Kết quả |
|---|---|---|
| GET | `/api/health` | 200 `{ status: "ok" }` |
| GET | `/api/products?keyword=&category=` | 200, danh sách (lọc theo tên, danh mục) |
| GET | `/api/products/:id` | 200, hoặc 404 |
| POST | `/api/products` | 201 sản phẩm mới, hoặc 400 khi thiếu dữ liệu |
| PUT | `/api/products/:id` | 200, 400 khi dữ liệu sai, 404 khi không có |
| DELETE | `/api/products/:id` | 204, hoặc 404 |
| PATCH | `/api/products/:id/stock` | 200, 400 khi stock âm, 404 (bài về nhà 1) |
| GET | `/api/categories` | 200, tên danh mục không trùng (bài về nhà 2) |

### Bài tập về nhà
1. `PATCH /api/products/:id/stock` chỉ nhận `{ "stock": số }`, trả 400 nếu âm hoặc không phải số nguyên.
2. `GET /api/categories` (`category.routes.js`, `category.controller.js`).
3. `PUT` kiểm tra dữ liệu giống `create`: `price` âm, `name`/`category` rỗng, `stock` âm → 400.

Thêm: Express 5 để `req.body` là `undefined` khi không gửi body, nên code dùng `req.body ?? {}` để không bị lỗi 500.

## Kết quả kiểm thử

| Request | Mã | Nội dung |
|---|---|---|
| Tìm `keyword=kim&category=Văn học` | 200 | 1 cuốn: Nhà Giả Kim |
| Thêm "Kính Vạn Hoa" | 201 | Sách mới có `id: 7` |
| Thêm sai dữ liệu | 400 | `Thiếu name, category hoặc price không hợp lệ` |
| Xóa sách 6 | 204 | Không có nội dung |
| Lấy lại sách 6 | 404 | `Không tìm thấy sản phẩm` |
| Gọi `/api/xyz` | 404 | `Không tìm thấy GET /api/xyz` |
| PATCH stock = -1 | 400 | `stock phải là số nguyên không âm` |
| PUT price = -1 | 400 | `price phải là số không âm` |

CSDL: `SELECT COUNT(*) FROM shopmini.products;` ra **12**. Thử thêm sách có `category_id = 99` bị MySQL từ chối (lỗi 1452, khóa ngoại).

## Cách chạy

1. Mở **XAMPP Control Panel**, bấm **Start** ở dòng **MySQL** (và **Apache** nếu muốn dùng phpMyAdmin).
2. Mở http://localhost/phpmyadmin → tab **Import** → chọn `database/schema.sql` → **Import**; làm tiếp với `database/seed.sql`.
3. Trong thư mục `shop-mini-server`:
   ```
   npm install
   npm run dev
   ```
   Terminal in `ShopMini API đang chạy tại http://localhost:4000`.
4. Cài extension **REST Client** (Huachao Mao), mở `requests.http`, bấm **Send Request** phía trên từng request.

**Nộp:** link repository `shop-mini-server` + ảnh 5 bảng trong phpMyAdmin + ảnh kết quả POST (201) và DELETE (204) trong VS Code.
