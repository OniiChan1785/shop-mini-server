import express from "express";
import cors from "cors";
import helmet from "helmet";
import { z } from "zod";
import productRoutes from "./routes/product.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import orderRoutes from "./routes/order.routes.js";
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

// Thông báo lỗi kiểm tra dữ liệu bằng tiếng Việt
z.config(z.locales.vi());

// Lab 8: thiếu khóa ký JWT thì dừng ngay, không chạy với cấu hình không an toàn
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("Thiếu JWT_SECRET trong .env (cần ít nhất 32 ký tự)");
}

const app = express();

app.use(helmet()); // Lab 8: thêm các header bảo mật mặc định

// Lab 7: chỉ cho phép front-end BookMini (địa chỉ trong .env) gọi API
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: "100kb" })); // Lab 8: giới hạn kích thước body

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.use("/api/auth", authRoutes); // Lab 8
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes); // Siêu Admin: tài khoản, sao lưu

app.use(notFound); // sau tất cả route
app.use(errorHandler); // luôn đặt cuối cùng

export default app;
