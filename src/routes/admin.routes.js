import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import * as backupController from "../controllers/backup.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAuth, requirePermission } from "../middlewares/auth.js";
import { idParamSchema } from "../validators/product.schema.js";
import {
  backupConfigSchema,
  backupNameSchema,
  createStaffSchema,
  updateUserSchema,
  userQuerySchema,
} from "../validators/admin.schema.js";

const router = Router();

// Mọi route ở đây chỉ dành cho Siêu Admin
router.use(requireAuth);

// Quản lý tài khoản
const manageUsers = requirePermission("user.manage");
router.get("/users", manageUsers, validate(userQuerySchema, "query"), userController.getAll);
router.post("/users", manageUsers, validate(createStaffSchema), userController.createStaff);
router.patch(
  "/users/:id",
  manageUsers,
  validate(idParamSchema, "params"),
  validate(updateUserSchema),
  userController.update
);

// Sao lưu dữ liệu
const manageBackup = requirePermission("backup.manage");
router.get("/backups", manageBackup, backupController.getAll);
router.post("/backups", manageBackup, backupController.create);
router.put("/backups/config", manageBackup, validate(backupConfigSchema), backupController.updateConfig);
router.get("/backups/:name", manageBackup, validate(backupNameSchema, "params"), backupController.download);
router.delete("/backups/:name", manageBackup, validate(backupNameSchema, "params"), backupController.remove);

export default router;
