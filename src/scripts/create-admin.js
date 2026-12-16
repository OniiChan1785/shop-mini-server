import bcrypt from "bcryptjs";
import pool from "../config/db.js";

// Trang đăng ký chỉ tạo khách hàng; admin được tạo bằng lệnh chạy trên máy chủ:
//   npm run create-admin -- admin@bookmini.vn MatKhau123 "Quản trị viên"
const [email, password, fullName = "Quản trị viên"] = process.argv.slice(2);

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
  `INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, 'admin')
   ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'admin'`,
  [fullName, email.trim().toLowerCase(), passwordHash]
);
console.log(`Đã tạo/cập nhật admin: ${email}`);
await pool.end();
