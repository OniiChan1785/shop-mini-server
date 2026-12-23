-- Nâng cấp CSDL cũ: thêm vai trò Siêu Admin và cột khóa tài khoản
-- (CSDL mới tạo từ schema.sql đã có sẵn, không cần chạy file này)
USE shopmini;
ALTER TABLE users
  MODIFY role ENUM('customer', 'admin', 'superadmin') NOT NULL DEFAULT 'customer';
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS is_active TINYINT(1) NOT NULL DEFAULT 1 AFTER role;
