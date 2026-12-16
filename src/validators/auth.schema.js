import { z } from "zod";

// Email cắt khoảng trắng và đưa về chữ thường: An@Mail.com và an@mail.com là một tài khoản
const emailField = z.string().trim().toLowerCase().pipe(z.email("Email không hợp lệ"));

// Mật khẩu mới: ít nhất 8 ký tự, có cả chữ và số
const newPasswordField = z
  .string()
  .min(8, "Mật khẩu tối thiểu 8 ký tự")
  .max(72, "Mật khẩu tối đa 72 ký tự") // bcrypt chỉ dùng 72 byte đầu
  .regex(/[A-Za-z]/, "Mật khẩu phải có chữ")
  .regex(/\d/, "Mật khẩu phải có số");

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(100),
  email: emailField,
  password: newPasswordField,
});

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Nhập mật khẩu"),
});

// Bài tập về nhà: PUT /api/auth/password
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Nhập mật khẩu hiện tại"),
    newPassword: newPasswordField,
  })
  .refine((d) => d.currentPassword !== d.newPassword, {
    path: ["newPassword"],
    error: "Mật khẩu mới phải khác mật khẩu hiện tại",
  });
