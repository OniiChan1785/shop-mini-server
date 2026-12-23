import bcrypt from "bcryptjs";
import * as User from "../models/user.model.js";
import { HttpError } from "../utils/HttpError.js";

// Siêu Admin: xem danh sách tài khoản
export async function getAll(req, res) {
  res.json(await User.findAll(req.valid.query));
}

// Siêu Admin: tạo tài khoản admin con
export async function createStaff(req, res) {
  const { fullName, email, password } = req.valid.body;
  if (await User.findByEmail(email)) throw new HttpError(409, "Email đã được đăng ký");
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ fullName, email, passwordHash, role: "admin" });
  res.status(201).json(user);
}

// Siêu Admin: đổi vai trò, khóa/mở khóa. Không được sửa chính mình hoặc Siêu Admin khác.
export async function update(req, res) {
  const id = req.valid.params.id;
  const target = await User.findById(id);
  if (!target) throw new HttpError(404, "Không tìm thấy tài khoản");
  if (target.id === req.user.id) throw new HttpError(400, "Không thể tự đổi vai trò hoặc khóa chính mình");
  if (target.role === "superadmin") throw new HttpError(403, "Không thể sửa tài khoản Siêu Admin");
  res.json(await User.updateRoleAndStatus(id, req.valid.body));
}
