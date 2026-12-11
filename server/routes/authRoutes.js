
import { Router } from "express";
import {
    register,
    login,
    resetPassword,
    getMe,
    forgotPassword
} from "../controllers/authController.js";

import rateLimit from "express-rate-limit";
import { protect } from "../middleware/authenticate.js";

const router = Router();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    skip: () => process.env.NODE_ENV === "test",
});

// Authentication routes
router.post("/register", limiter, register);
router.post("/login", limiter, login);
router.get("/me", protect, getMe);

// Password recovery routes
router.post("/forgot-password", limiter, forgotPassword);
router.post("/reset-password/:token", limiter, resetPassword);

export default router;
