import type { Request, Response } from "express";
import { pool } from "../config/connectDB.ts";

const HEYGEN_V1 = "https://api.heygen.com/v1";
const HEYGEN_V2 = "https://api.heygen.com/v2";
const OPENAI_BASE = "https://api.openai.com/v1";

const HEYGEN_API_KEY = process.env.HEYGEN_API_KEY as string;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY as string;

/* ─── Helpers ─────────────────────────────────────────────────────────────── */

const heygenV1Fetch = async (path: string, options?: RequestInit) => {
  const res = await fetch(`${HEYGEN_V1}${path}`, {
    ...options,
    headers: {
      accept: "application/json",
      "x-api-key": HEYGEN_API_KEY,
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  });
  return res.json();
};

/* ─── Streaming session endpoints ────────────────────────────────────────── */

export const listSessions = async (_req: Request, res: Response) => {
  try {
    const data = await heygenV1Fetch("/streaming.list", { method: "GET" });
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ message: "Failed to list sessions" });
  }
};

export const stopSession = async (req: Request, res: Response) => {
  try {
    const data = await heygenV1Fetch("/streaming.stop", {
      method: "POST",
      body: JSON.stringify(req.body),
    });
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ message: "Failed to stop session" });
  }
};

export const createSession = async (req: Request, res: Response) => {
  try {
    const data = await heygenV1Fetch("/streaming.new", {
      method: "POST",
      body: JSON.stringify(req.body),
    });

    // Increment session count for the authenticated user
    const user = (req as any).user;
    if (user?.id && data?.code === 100) {
      await pool.query(
        "UPDATE users SET heygenSessionCount = heygenSessionCount + 1 WHERE id = ?",
        [user.id],
      );
    }

    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ message: "Failed to create session" });
  }
};

export const startSession = async (req: Request, res: Response) => {
  try {
    const data = await heygenV1Fetch("/streaming.start", {
      method: "POST",
      body: JSON.stringify(req.body),
    });
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ message: "Failed to start session" });
  }
};

export const sendTask = async (req: Request, res: Response) => {
  try {
    const data = await heygenV1Fetch("/streaming.task", {
      method: "POST",
      body: JSON.stringify(req.body),
    });
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ message: "Failed to send task" });
  }
};

export const getSessionCount = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const [rows] = await pool.query(
      "SELECT heygenSessionCount FROM users WHERE id = ?",
      [user.id],
    );
    const userData =
      Array.isArray(rows) && (rows as any[]).length > 0
        ? (rows as any[])[0]
        : null;
    return res
      .status(200)
      .json({ sessionCount: userData?.heygenSessionCount ?? 0 });
  } catch {
    return res.status(500).json({ message: "Failed to get session count" });
  }
};

/* ─── Video generation endpoints ─────────────────────────────────────────── */

export const generateVideo = async (req: Request, res: Response) => {
  try {
    const response = await fetch(`${HEYGEN_V2}/video/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": HEYGEN_API_KEY,
      },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    return res.status(response.status).json(data);
  } catch {
    return res.status(500).json({ message: "Failed to generate video" });
  }
};

export const getVideoStatus = async (req: Request, res: Response) => {
  try {
    const videoId = req.params.videoId as string;
    const response = await fetch(
      `${HEYGEN_V1}/video_status.get?video_id=${encodeURIComponent(videoId)}`,
      {
        headers: { "X-Api-Key": HEYGEN_API_KEY },
      },
    );
    const data = await response.json();
    return res.status(response.status).json(data);
  } catch {
    return res.status(500).json({ message: "Failed to get video status" });
  }
};

/* ─── OpenAI golf swing analysis ─────────────────────────────────────────── */

export const analyzeSwing = async (req: Request, res: Response) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ message: "messages array is required" });
    }

    const response = await fetch(`${OPENAI_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model: "gpt-4o", messages }),
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch {
    return res.status(500).json({ message: "Failed to analyze swing" });
  }
};
