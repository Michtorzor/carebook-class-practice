import {Router} from "express";
import {register, login, resetPassword, getMe, forgotPassword} from "../controllers/authController.js";
import rateLimit from "express-rate-limit"
import {protect} from "../middleware/authenticate.js"

const router = Router();

// limit:50 allows at most 50 requst per IP address during each 50-minute window.
// once the limit is reached, additional requests are rejected by the server.
// windowMs: 15 * 60 * 1000, defined a 15-minute tracking window. This value is calculated in milliseconds
const limiter = rateLimit({
    windows: 15* 60 * 1000,
    limit:50,
    skip: () => process.env.NODE_ENV === "test",
});

// specify the authenttication and authorization routes
router.post("/register", limiter, register);
router.post("/login", limiter, login);
router.post("/me",protect, getMe);
router.post("/forgotPassword", limiter, forgotPassword);
router.post("/resetPassword", limiter, resetPassword);
router.post("/resetPassword/:token", limiter,  resetPassword);


export default router;