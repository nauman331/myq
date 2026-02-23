import {
  register,
  login,
  verifyEmail,
  resendVerificationEmail,
  getMe,
  deleteMe,
  resetPassword,
  doGoogleLogin,
  updateProfile,
} from "../controllers/auth.controller.ts";
import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.ts";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/verify-email", verifyEmail);
router.post("/resend-verification-email", resendVerificationEmail);
router.get("/me", authMiddleware, getMe);
router.put("/me", authMiddleware, updateProfile);
router.delete("/me", authMiddleware, deleteMe);
router.post("/reset-password", resetPassword);
router.post("/google-login", doGoogleLogin);

export default router;
