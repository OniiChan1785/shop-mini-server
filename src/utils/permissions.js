// Bảng phân quyền: mỗi quyền ghi rõ những vai trò nào được làm.
//   admin      = Admin con (nhân viên): lo sách và đơn hàng hằng ngày
//   superadmin = Siêu Admin (chủ cửa hàng): toàn quyền
// Thao tác khó hoàn tác (xóa sách, hủy đơn), tài khoản và sao lưu chỉ Siêu Admin làm được.
export const PERMISSIONS = {
  "product.create": ["admin", "superadmin"], // thêm sách
  "product.update": ["admin", "superadmin"], // sửa sách, giá, tồn kho
  "product.delete": ["superadmin"], // xóa sách
  "order.view": ["admin", "superadmin"], // xem mọi đơn hàng
  "order.process": ["admin", "superadmin"], // xác nhận, giao hàng, đã giao
  "order.cancel": ["superadmin"], // hủy đơn (cộng lại tồn kho)
  "user.manage": ["superadmin"], // tạo admin con, khóa/mở khóa, đổi vai trò
  "backup.manage": ["superadmin"], // sao lưu và cấu hình sao lưu
};

export const STAFF_ROLES = ["admin", "superadmin"];

export function can(role, permission) {
  return (PERMISSIONS[permission] ?? []).includes(role);
}
