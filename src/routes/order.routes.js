import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { orderQuerySchema, orderSchema, orderStatusSchema } from "../validators/order.schema.js";
import { idParamSchema } from "../validators/product.schema.js";

const router = Router();

// Lab 8: mọi route đơn hàng đều cần đăng nhập
router.use(requireAuth);

router.post("/", validate(orderSchema), orderController.create);
router.get("/my", orderController.getMine); // phải đứng trước /:id, nếu không "my" bị hiểu là id
router.get("/:id", validate(idParamSchema, "params"), orderController.getById);

// Bài tập về nhà Lab 8: quản trị đơn hàng (chỉ admin)
router.get("/", requireRole("admin"), validate(orderQuerySchema, "query"), orderController.getAll);
router.patch(
  "/:id/status",
  requireRole("admin"),
  validate(idParamSchema, "params"),
  validate(orderStatusSchema),
  orderController.updateStatus
);

export default router;
