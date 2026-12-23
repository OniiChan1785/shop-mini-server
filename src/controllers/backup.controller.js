import path from "node:path";
import * as Backup from "../utils/backup.js";
import { HttpError } from "../utils/HttpError.js";

// Siêu Admin: danh sách bản sao lưu và cấu hình hiện tại
export async function getAll(req, res) {
  res.json({ config: await Backup.readConfig(), files: await Backup.listBackups() });
}

export async function create(req, res) {
  const name = await Backup.createBackup();
  res.status(201).json({ name });
}

export async function download(req, res) {
  const { name } = req.valid.params;
  const files = await Backup.listBackups();
  if (!files.some((f) => f.name === name)) throw new HttpError(404, "Không tìm thấy bản sao lưu");
  res.download(path.join(Backup.BACKUP_DIR, name), name);
}

export async function remove(req, res) {
  const { name } = req.valid.params;
  const files = await Backup.listBackups();
  if (!files.some((f) => f.name === name)) throw new HttpError(404, "Không tìm thấy bản sao lưu");
  await Backup.deleteBackup(name);
  res.status(204).end();
}

export async function updateConfig(req, res) {
  res.json(await Backup.saveConfig(req.valid.body));
}
