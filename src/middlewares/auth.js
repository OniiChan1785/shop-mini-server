import * as User from "../models/user.model.js";
import { verifyToken } from "../utils/token.js";
import { HttpError } from "../utils/HttpError.js";
import { can } from "../utils/permissions.js";

// Bắt buộc đăng nhập: đọc header "Authorization: Bearer <token>".
// Express 5 tự chuyển lỗi của hàm async tới errorHandler, nên chỉ cần throw.
export async function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) {
    throw new HttpError(401, "Bạn cần đăng nhập");
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new HttpError(401, "Phiên đăng nhập không hợp lệ hoặc đã hết hạn");
  }

  // Đọc lại người dùng từ CSDL: tài khoản bị xóa hoặc đổi vai trò thì có hiệu lực ngay
  const user = await User.findById(payload.sub);
  if (!user) throw new HttpError(401, "Tài khoản không còn tồn tại");
  // Bị Siêu Admin khóa thì token cũ cũng hết dùng được ngay
  if (!user.isActive) throw new HttpError(401, "Tài khoản đã bị khóa");

  req.user = user;
  next();
}

// Phân quyền: chỉ cho các vai trò được liệt kê
export const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new HttpError(403, "Bạn không có quyền thực hiện thao tác này");
    }
    next();
  };

// Phân quyền theo bảng PERMISSIONS (utils/permissions.js)
export const requirePermission = (permission) => (req, res, next) => {
  if (!req.user || !can(req.user.role, permission)) {
    throw new HttpError(403, "Bạn không có quyền thực hiện thao tác này");
  }
  next();
};
