import express from "express";
const router = express.Router();
import { signin, verifyResetToken, generateResetToken, refreshToken } from "../controllers/auth.js";
// import loginLimiter from "../middleware/loginLimiter.js";

router.route("/login").post(signin);
router.route("/verify-token").post(verifyResetToken);
router.route("/generate-reset-token").post(generateResetToken);
router.post("/refresh-token/:token", refreshToken);

export default router;
