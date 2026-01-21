import jwt, { type JwtPayload } from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { sendEmail } from "../services/sendEmail.ts";
import { emailTemplates } from "./constants.ts";

export const sendOTPEmail = async (
  email: string,
  name: string,
  otp: string,
): Promise<boolean> => {
  const subject = "Your MYQ OTP Code";
  const html = emailTemplates.OTPTemplate({ subject, name, otp });
  try {
    await sendEmail(email, subject, html);
    return true;
  } catch {
    return false;
  }
};

export const generateOTP = (): string =>
  Math.floor(100000 + Math.random() * 900000).toString();

export const signToken = (user: { userId: string; role: string }): string => {
  return jwt.sign(
    user,
    (process.env.JWT_SECRET as any) ||
      "lmWJcEvyovHbX6Gr5gWBdNUBcVvLSX2CuFEcmyNJqd61dvqFlh21CogsqVtsOegSNKKRbidf",
    { expiresIn: "7d" },
  );
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(
    token,
    "lmWJcEvyovHbX6Gr5gWBdNUBcVvLSX2CuFEcmyNJqd61dvqFlh21CogsqVtsOegSNKKRbidf" as any,
  ) as JwtPayload;
};

export const hashPassword = (password: string): Promise<string> => {
  return bcrypt.hash(password, 10);
};

export const comparePassword = (
  password: string,
  hash: string,
): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};
export const otpExpiresAt = (): Date => {
  const date = new Date();
  date.setMinutes(date.getMinutes() + 10);
  return date;
};
