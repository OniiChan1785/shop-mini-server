import pool from "../config/db.js";

// Lab 7: trả kèm số sách của mỗi danh mục để trang chủ hiện "N cuốn"
export async function findAll() {
  const [rows] = await pool.query(
    `SELECT c.id, c.name, COUNT(p.id) AS productCount
     FROM categories c
     LEFT JOIN products p ON p.category_id = c.id
     GROUP BY c.id, c.name
     ORDER BY c.name`
  );
  return rows;
}
