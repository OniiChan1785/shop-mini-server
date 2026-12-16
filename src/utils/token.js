import jwt from "jsonwebtoken";

// Token chỉ chứa id (sub) và vai trò. Token được KÝ chứ không mã hóa:
// ai cầm token cũng đọc được nội dung, nên tuyệt đối không đưa mật khẩu vào.
export function signToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}
