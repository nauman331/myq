import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.ts";
import {
  listSessions,
  stopSession,
  createSession,
  startSession,
  sendTask,
  getSessionCount,
  generateVideo,
  getVideoStatus,
  analyzeSwing,
} from "../controllers/heygen.controller.ts";

const router = Router();

// All routes require authentication so the API keys stay server-side only
router.get("/sessions/list", authMiddleware, listSessions);
router.post("/sessions/stop", authMiddleware, stopSession);
router.post("/sessions/new", authMiddleware, createSession);
router.post("/sessions/start", authMiddleware, startSession);
router.post("/sessions/task", authMiddleware, sendTask);
router.get("/sessions/count", authMiddleware, getSessionCount);
router.post("/video/generate", authMiddleware, generateVideo);
router.get("/video/status/:videoId", authMiddleware, getVideoStatus);
router.post("/analyze-swing", authMiddleware, analyzeSwing);

export default router;
