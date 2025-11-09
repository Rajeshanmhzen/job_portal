import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { userLimiter } from "../middleware/rateLimit.middleware";
import { deleteUser, getUser, updateUser } from "../controllers/user.controller";
import { validate } from "../middleware/validator.middleware";
import { updateUserSchema } from "../validators/user.validator";

const router  = Router()

router.get("/:id", authenticate, getUser);
router.put("/update", userLimiter, authenticate, validate(updateUserSchema), updateUser);
router.delete("/", userLimiter, authenticate, deleteUser);

export default router;