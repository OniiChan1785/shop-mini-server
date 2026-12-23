import { Router } from "express";
import * as productController from "../controllers/product.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAuth, requirePermission } from "../middlewares/auth.js";
import {
  idParamSchema,
  productQuerySchema,
  productSchema,
  stockSchema,
} from "../validators/product.schema.js";

const router = Router();

// Xem thì ai cũng được; thêm, sửa: admin con và Siêu Admin; xóa: chỉ Siêu Admin
const canCreate = [requireAuth, requirePermission("product.create")];
const canUpdate = [requireAuth, requirePermission("product.update")];
const canDelete = [requireAuth, requirePermission("product.delete")];

router.get("/", validate(productQuerySchema, "query"), productController.getAll);
router.get("/:id", validate(idParamSchema, "params"), productController.getById);
router.post("/", ...canCreate, validate(productSchema), productController.create);
router.put(
  "/:id",
  ...canUpdate,
  validate(idParamSchema, "params"),
  validate(productSchema),
  productController.update
);
router.patch(
  "/:id/stock",
  ...canUpdate,
  validate(idParamSchema, "params"),
  validate(stockSchema),
  productController.updateStock
); // giữ từ bài về nhà Lab 5
router.delete("/:id", ...canDelete, validate(idParamSchema, "params"), productController.remove);

export default router;
