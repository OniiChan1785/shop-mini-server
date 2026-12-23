import bcrypt from "bcryptjs";
import * as User from "../models/user.model.js";
import { signToken } from "../utils/token.js";
import { HttpError } from "../utils/HttpError.js";

const SALT_ROUNDS = 10;

export async function register(req, res) {
  const { fullName, email, password } = req.valid.body;
  if (await User.findByEmail(email)) {
    throw new HttpError(409, "Email đã được đăng ký");
  }
  // Băm mật khẩu trước khi lưu: CSDL có bị lộ cũng không đọc được mật khẩu gốc
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ fullName, email, passwordHash }); // luôn là customer
  res.status(201).json({ user, token: signToken(user) });
}

export async function login(req, res) {
  const { email, password } = req.valid.body;
  const found = await User.findByEmail(email);
  // Cùng một câu cho "sai email" và "sai mật khẩu" để không lộ email nào đã có tài khoản
  const ok = found && (await bcrypt.compare(password, found.passwordHash));
  if (!ok) throw new HttpError(401, "Email hoặc mật khẩu không đúng");
  if (!found.isActive) throw new HttpError(403, "Tài khoản đã bị khóa, vui lòng liên hệ cửa hàng");

  const { passwordHash: _omit, ...user } = found;
  res.json({ user, token: signToken(user) });
}

export async function me(req, res) {
  res.json(req.user);
}

// Bài tập về nhà: đổi mật khẩu, phải đúng mật khẩu hiện tại
export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.valid.body;
  const currentHash = await User.findPasswordHash(req.user.id);
  if (!(await bcrypt.compare(currentPassword, currentHash))) {
    throw new HttpError(400, "Mật khẩu hiện tại không đúng");
  }
  await User.updatePassword(req.user.id, await bcrypt.hash(newPassword, SALT_ROUNDS));
  res.json({ message: "Đã đổi mật khẩu" });
}
