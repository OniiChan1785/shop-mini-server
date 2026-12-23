import * as Order from "../models/order.model.js";
import { HttpError } from "../utils/HttpError.js";
import { can } from "../utils/permissions.js";

export async function create(req, res) {
  // userId luôn lấy từ token, không bao giờ lấy từ body client gửi lên
  const order = await Order.create({ ...req.valid.body, userId: req.user.id });
  res.status(201).json(order);
}

// Lab 8: đơn của người đang đăng nhập
export async function getMine(req, res) {
  res.json(await Order.findByUser(req.user.id));
}

export async function getById(req, res) {
  const order = await Order.findById(req.valid.params.id);
  // Xem đơn của người khác: trả 404 thay vì 403 để không lộ chuyện đơn đó có tồn tại
  if (!order || (order.userId !== req.user.id && !can(req.user.role, "order.view"))) {
    throw new HttpError(404, "Không tìm thấy đơn hàng");
  }
  res.json(order);
}

// Quản trị: danh sách đơn (lọc theo trạng thái)
export async function getAll(req, res) {
  res.json(await Order.findAll(req.valid.query));
}

// Quản trị: đổi trạng thái; hủy đơn thì cộng lại tồn kho
export async function updateStatus(req, res) {
  // Admin con chỉ xử lý đơn; hủy đơn là quyền của Siêu Admin
  if (req.valid.body.status === "cancelled" && !can(req.user.role, "order.cancel")) {
    throw new HttpError(403, "Chỉ Siêu Admin mới được hủy đơn hàng");
  }
  res.json(await Order.updateStatus(req.valid.params.id, req.valid.body.status));
}
