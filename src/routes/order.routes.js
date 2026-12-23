import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAuth, requirePermission } from "../middlewares/auth.js";
import { orderQuerySchema, orderSchema, orderStatusSchema } from "../validators/order.schema.js";
import { idParamSchema } from "../validators/product.schema.js";

const router = Router();

// Lab 8: mọi route đơn hàng đều cần đăng nhập
router.use(requireAuth);

router.post("/", validate(orderSchema), orderController.create);
router.get("/my", orderController.getMine); // phải đứng trước /:id, nếu không "my" bị hiểu là id
router.get("/:id", validate(idParamSchema, "params"), orderController.getById);

// Quản trị đơn hàng: admin con và Siêu Admin (hủy đơn kiểm tra thêm trong controller)
router.get("/", requirePermission("order.view"), validate(orderQuerySchema, "query"), orderController.getAll);
router.patch(
  "/:id/status",
  requirePermission("order.process"),
  validate(idParamSchema, "params"),
  validate(orderStatusSchema),
  orderController.updateStatus
);

export default router;
