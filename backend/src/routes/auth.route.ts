import { Router } from "express";
import { validate } from "../middleware/validator.middleware";
import { authLimiter } from "../middleware/rateLimit.middleware";
import { login, logout, register } from "../controllers/auth.controller";
import { loginSchema, registerSchema } from "../validators/auth.validator";

const router = Router();

router.post("/register", authLimiter, validate(registerSchema), register);
router.post("/login", authLimiter, validate(loginSchema), login);
router.get("/logout", logout);

export default router;