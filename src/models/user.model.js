import pool from "../config/db.js";

// Các cột được phép trả ra ngoài; KHÔNG có password_hash
const PUBLIC_FIELDS =
  "id, full_name AS fullName, email, role, is_active = 1 AS isActive, created_at AS createdAt";

// mysql2 trả 1/0 cho cột so sánh, đổi thành true/false
const toUser = (row) => (row ? { ...row, isActive: Boolean(row.isActive) } : row);

export async function findByEmail(email) {
  // Chỉ hàm này lấy password_hash, vì chỉ lúc đăng nhập mới cần so sánh
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_FIELDS}, password_hash AS passwordHash FROM users WHERE email = ?`,
    [email]
  );
  return toUser(rows[0]);
}

export async function findById(id) {
  const [rows] = await pool.query(`SELECT ${PUBLIC_FIELDS} FROM users WHERE id = ?`, [id]);
  return toUser(rows[0]);
}

export async function create({ fullName, email, passwordHash, role = "customer" }) {
  const [result] = await pool.query(
    "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)",
    [fullName, email, passwordHash, role]
  );
  return findById(result.insertId);
}

// Bài tập về nhà (đổi mật khẩu)
export async function findPasswordHash(id) {
  const [rows] = await pool.query("SELECT password_hash AS passwordHash FROM users WHERE id = ?", [id]);
  return rows[0]?.passwordHash;
}

export async function updatePassword(id, passwordHash) {
  await pool.query("UPDATE users SET password_hash = ? WHERE id = ?", [passwordHash, id]);
}

// ===================== Siêu Admin: quản lý tài khoản =====================
export async function findAll({ role, keyword } = {}) {
  const where = [];
  const params = [];
  if (role) {
    where.push("u.role = ?");
    params.push(role);
  }
  if (keyword) {
    where.push("(u.full_name LIKE ? OR u.email LIKE ?)");
    params.push(`%${keyword}%`, `%${keyword}%`);
  }
  const [rows] = await pool.query(
    `SELECT u.id, u.full_name AS fullName, u.email, u.role, u.is_active = 1 AS isActive,
            u.created_at AS createdAt, COUNT(o.id) AS orderCount
       FROM users u LEFT JOIN orders o ON o.user_id = u.id
       ${where.length ? "WHERE " + where.join(" AND ") : ""}
       GROUP BY u.id
       ORDER BY FIELD(u.role, 'superadmin', 'admin', 'customer'), u.id`,
    params
  );
  return rows.map(toUser);
}

export async function updateRoleAndStatus(id, { role, isActive }) {
  if (role !== undefined) await pool.query("UPDATE users SET role = ? WHERE id = ?", [role, id]);
  if (isActive !== undefined) {
    await pool.query("UPDATE users SET is_active = ? WHERE id = ?", [isActive ? 1 : 0, id]);
  }
  return findById(id);
}
