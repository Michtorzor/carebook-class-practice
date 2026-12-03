
import { Router } from "express";
import {
    register,
    login,
    forgotPassword,
    resetPassword,
    getMe
} from "../controllers/authController.js";

const router = Router();

// Authentication routes
router.post("/register", register);
router.post("/login", login);
router.get("/me", getMe);

// Password recovery routes
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export default router;
