import pool from "../config/db.js";

// Nâng cấp CSDL đã tạo trước đây (giống tệp database/migrate-superadmin.sql):
//   npm run migrate-superadmin
await pool.query(
  "ALTER TABLE users MODIFY role ENUM('customer', 'admin', 'superadmin') NOT NULL DEFAULT 'customer'"
);
await pool.query(
  "ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active TINYINT(1) NOT NULL DEFAULT 1 AFTER role"
);
console.log("Đã nâng cấp bảng users: thêm vai trò superadmin và cột is_active");
await pool.end();
