import pool from "../config/db.js";

// Các cột được phép trả ra ngoài; KHÔNG có password_hash
const PUBLIC_FIELDS = "id, full_name AS fullName, email, role, created_at AS createdAt";

export async function findByEmail(email) {
  // Chỉ hàm này lấy password_hash, vì chỉ lúc đăng nhập mới cần so sánh
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_FIELDS}, password_hash AS passwordHash FROM users WHERE email = ?`,
    [email]
  );
  return rows[0];
}

export async function findById(id) {
  const [rows] = await pool.query(`SELECT ${PUBLIC_FIELDS} FROM users WHERE id = ?`, [id]);
  return rows[0];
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
