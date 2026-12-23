import fs from "node:fs/promises";
import path from "node:path";
import pool from "../config/db.js";

// Thư mục chứa bản sao lưu (đã bỏ qua trong .gitignore)
export const BACKUP_DIR = path.resolve("backups");
const CONFIG_FILE = path.join(BACKUP_DIR, "config.json");

// Thứ tự bảng: bảng cha trước, bảng con sau
const TABLES = ["categories", "products", "users", "orders", "order_items"];

const DEFAULT_CONFIG = { autoEnabled: false, intervalHours: 24, keep: 7, lastAutoAt: null };

const pad = (n) => String(n).padStart(2, "0");
function stamp(d = new Date()) {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

export async function readConfig() {
  try {
    return { ...DEFAULT_CONFIG, ...JSON.parse(await fs.readFile(CONFIG_FILE, "utf8")) };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}

export async function saveConfig(config) {
  await fs.mkdir(BACKUP_DIR, { recursive: true });
  const next = { ...(await readConfig()), ...config };
  await fs.writeFile(CONFIG_FILE, JSON.stringify(next, null, 2));
  return next;
}

// Tạo tệp .sql gồm lệnh tạo bảng và INSERT toàn bộ dữ liệu.
// Khôi phục: mở phpMyAdmin → Import tệp này (hoặc chạy bằng mysql).
export async function createBackup({ auto = false } = {}) {
  await fs.mkdir(BACKUP_DIR, { recursive: true });
  const lines = [
    `-- BookMini – bản sao lưu CSDL ${process.env.DB_NAME} lúc ${new Date().toLocaleString("vi-VN")}`,
    "SET NAMES utf8mb4;",
    "SET FOREIGN_KEY_CHECKS = 0;",
    "",
  ];
  for (const table of TABLES) {
    const [[create]] = await pool.query(`SHOW CREATE TABLE \`${table}\``);
    lines.push(`DROP TABLE IF EXISTS \`${table}\`;`, `${create["Create Table"]};`);
    const [rows] = await pool.query(`SELECT * FROM \`${table}\``);
    for (const row of rows) {
      const cols = Object.keys(row).map((c) => `\`${c}\``).join(", ");
      const values = Object.values(row).map((v) => pool.escape(v)).join(", ");
      lines.push(`INSERT INTO \`${table}\` (${cols}) VALUES (${values});`);
    }
    lines.push("");
  }
  lines.push("SET FOREIGN_KEY_CHECKS = 1;", "");

  const name = `shopmini-${stamp()}${auto ? "-auto" : ""}.sql`;
  await fs.writeFile(path.join(BACKUP_DIR, name), lines.join("\n"), "utf8");
  return name;
}

export async function listBackups() {
  await fs.mkdir(BACKUP_DIR, { recursive: true });
  const names = (await fs.readdir(BACKUP_DIR)).filter((n) => n.endsWith(".sql"));
  const files = await Promise.all(
    names.map(async (name) => {
      const stat = await fs.stat(path.join(BACKUP_DIR, name));
      return { name, size: stat.size, createdAt: stat.mtime.toISOString(), auto: name.includes("-auto") };
    })
  );
  return files.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function deleteBackup(name) {
  await fs.unlink(path.join(BACKUP_DIR, name));
}

// Chỉ giữ lại "keep" bản tự động mới nhất; bản tạo tay không bị xóa
async function pruneAuto(keep) {
  const autos = (await listBackups()).filter((f) => f.auto);
  for (const f of autos.slice(keep)) await deleteBackup(f.name);
}

// Mỗi phút kiểm tra một lần: đã bật tự động và đủ chu kỳ thì sao lưu
export function startBackupScheduler() {
  const tick = async () => {
    try {
      const config = await readConfig();
      if (!config.autoEnabled) return;
      const last = config.lastAutoAt ? new Date(config.lastAutoAt).getTime() : 0;
      if (Date.now() - last < config.intervalHours * 3600 * 1000) return;
      const name = await createBackup({ auto: true });
      await saveConfig({ lastAutoAt: new Date().toISOString() });
      await pruneAuto(config.keep);
      console.log(`Đã tự động sao lưu: ${name}`);
    } catch (err) {
      console.error("Sao lưu tự động lỗi:", err.message);
    }
  };
  setInterval(tick, 60 * 1000).unref();
  tick();
}
