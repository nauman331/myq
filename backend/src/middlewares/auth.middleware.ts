import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/lib.ts";
import { pool } from "../config/connectDB.ts";
import type { RowDataPacket } from "mysql2";

declare global {
  namespace Express {
    interface Request {
      userId: any;
      user?: any;
    }
  }
}

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authroizationHeader = req.headers.authorization;
    if (!authroizationHeader || !authroizationHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authorization header is missing or invalid",
        isOk: false,
      });
    }

    const token = authroizationHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        message: "Authorization header is missing or invalid",
        isOk: false,
      });
    }

    let decoded: string | object;
    try {
      decoded = verifyToken(token);
      console.log("Decoded token:", decoded);
    } catch (tokenError) {
      return res.status(401).json({
        message: "Invalid or expired token",
        isOk: false,
      });
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM users WHERE id = ?",
      [Number((decoded as any).userId)],
    );

    const user = rows[0];

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        isOk: false,
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        message: "User is not verified",
        isOk: false,
      });
    }

    req.userId = Number(user.id);
    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      isOk: false,
    });
  }
};
