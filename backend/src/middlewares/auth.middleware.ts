import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/lib.ts";

declare global {
    namespace Express {
        interface Request {
            userId: any;

        }
    }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authroizationHeader = req.headers.authorization;
        if (!authroizationHeader || !authroizationHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authorization header is missing or invalid",
                isOk: false
            });
        }

        const token = authroizationHeader.split(" ")[1];

        let decoded;
        try {
            decoded = verifyToken(token);
        } catch (tokenError) {
            return res.status(401).json({
                message: "Invalid or expired token",
                isOk: false
            });
        }

        const user = await User.findById(decoded.userId);
        if (!user || !user.isActive) {
            return res.status(404).json({
                message: "Invalid user or user is not active",
                isOk: false
            });
        }
        req.userId = user._id;
        req.role = user.role;
        req.user = user;
        next();

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            isOk: false
        });
    }
};

export const checkRole = (roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Forbidden: You do not have the required role",
                isOk: false
            });
        }
        next();
    };
}