import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import * as authController from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAuth } from "../middlewares/auth.js";
import { changePasswordSchema, loginSchema, registerSchema } from "../validators/auth.schema.js";

const router = Router();

// Chống dò mật khẩu: tối đa 10 lần thử đăng nhập trong 15 phút cho mỗi địa chỉ IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Thử quá nhiều lần, vui lòng đợi 15 phút" },
});

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", loginLimiter, validate(loginSchema), authController.login);
router.get("/me", requireAuth, authController.me);
router.put("/password", requireAuth, validate(changePasswordSchema), authController.changePassword); // bài về nhà

export default router;
