import bcrypt from "bcryptjs";
import pool from "../config/db.js";

// Trang đăng ký chỉ tạo khách hàng; tài khoản quản trị được tạo bằng lệnh chạy trên máy chủ:
//   npm run create-admin -- admin@bookmini.vn MatKhau123 "Quản trị viên"              (admin con)
//   npm run create-admin -- boss@bookmini.vn MatKhau123 "Chủ cửa hàng" superadmin    (Siêu Admin)
// Admin con cũng có thể do Siêu Admin tạo ngay trên trang Quản lý tài khoản.
const [email, password, fullName = "Quản trị viên", role = "admin"] = process.argv.slice(2);

if (!["admin", "superadmin"].includes(role)) {
  console.log("Vai trò chỉ được là admin hoặc superadmin.");
  process.exit(1);
}

if (!email || !password) {
  console.log('Cách dùng: npm run create-admin -- admin@bookmini.vn MatKhau123 "Quản trị viên"');
  process.exit(1);
}
if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
  console.log("Mật khẩu cần ít nhất 8 ký tự, có cả chữ và số.");
  process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 10);
await pool.query(
  `INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)
   ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = VALUES(role), is_active = 1`,
  [fullName, email.trim().toLowerCase(), passwordHash, role]
);
console.log(`Đã tạo/cập nhật ${role === "superadmin" ? "Siêu Admin" : "admin con"}: ${email}`);
await pool.end();
