import { z } from "zod";

const emailField = z.string().trim().toLowerCase().pipe(z.email("Email không hợp lệ"));

// GET /api/admin/users?role=&keyword=
export const userQuerySchema = z.object({
  role: z.enum(["customer", "admin", "superadmin"]).optional(),
  keyword: z.string().trim().max(100).optional(),
});

// POST /api/admin/users: Siêu Admin tạo tài khoản admin con
export const createStaffSchema = z.object({
  fullName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(100),
  email: emailField,
  password: z
    .string()
    .min(8, "Mật khẩu tối thiểu 8 ký tự")
    .max(72, "Mật khẩu tối đa 72 ký tự")
    .regex(/[A-Za-z]/, "Mật khẩu phải có chữ")
    .regex(/\d/, "Mật khẩu phải có số"),
});

// PATCH /api/admin/users/:id: đổi vai trò (khách hàng ↔ admin con) hoặc khóa/mở khóa
export const updateUserSchema = z
  .object({
    role: z.enum(["customer", "admin"]).optional(),
    isActive: z.boolean().optional(),
  })
  .refine((d) => d.role !== undefined || d.isActive !== undefined, {
    error: "Cần gửi role hoặc isActive",
  });

// PUT /api/admin/backups/config
export const backupConfigSchema = z.object({
  autoEnabled: z.boolean(),
  intervalHours: z.int().min(1, "Tối thiểu 1 giờ").max(168, "Tối đa 168 giờ (7 ngày)"),
  keep: z.int().min(1, "Giữ ít nhất 1 bản").max(30, "Giữ tối đa 30 bản"),
});

// Tên tệp sao lưu: chỉ chấp nhận đúng mẫu do server tạo, chống đọc tệp ngoài thư mục backups
export const backupNameSchema = z.object({
  name: z.string().regex(/^shopmini-\d{8}-\d{6}(-auto)?\.sql$/, "Tên tệp sao lưu không hợp lệ"),
});
