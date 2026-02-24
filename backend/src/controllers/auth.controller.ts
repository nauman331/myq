import { pool } from "../config/connectDB.ts";
import type { IUser } from "../types/index.ts";
import { sendPasswordResetEmail } from "../utils/mailsender.ts";
import { signToken } from "../utils/lib.ts";
import bcrypt from "bcryptjs";
import type { Request, Response } from "express";
// import Stripe from "stripe";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const register = async (req: Request, res: Response) => {
  try {
    const { username, password, email, profile, selectedCoach } =
      req.body as IUser & { selectedCoach?: string };
    if (!username || !password || !email || !profile) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [emailRows] = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );
    if (Array.isArray(emailRows) && (emailRows as any[]).length > 0) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 15 * 60000);

    await sendPasswordResetEmail(email, otp);

    await pool.query(
      "INSERT INTO users (username, email, password, profile, selectedCoach, isVerified, otp, otpExpiry) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        username,
        email,
        hashedPassword,
        JSON.stringify(profile),
        selectedCoach || null,
        0,
        otp,
        otpExpiry,
      ],
    );

    return res.status(200).json({
      message: "Register successful. Please check your email for OTP",
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ message: "Register failed" });
  }
};

const verifyEmail = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body as IUser & { otp: string };
    if (!email || !otp) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    const user =
      Array.isArray(rows) && (rows as any[]).length > 0
        ? (rows as any[])[0]
        : null;

    if (!user) {
      return res.status(400).json({ message: "Invalid OTP or email" });
    }
    if (!user.otp) {
      return res.status(400).json({ message: "No verification OTP found" });
    }
    if (!user.otpExpiry || new Date(user.otpExpiry) < new Date()) {
      return res
        .status(400)
        .json({ message: "OTP has expired! Request a new one" });
    }
    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    await pool.query(
      "UPDATE users SET isVerified = ?, otp = NULL, otpExpiry = NULL WHERE id = ?",
      [1, user.id],
    );

    return res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    console.error("Verify email error:", error);
    return res.status(500).json({ message: "Email verification failed" });
  }
};

const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as IUser;
    if (!email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    const user =
      Array.isArray(rows) && (rows as any[]).length > 0
        ? (rows as any[])[0]
        : null;

    if (!user) {
      return res.status(401).json({ message: "Email Not registered" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }
    if (!user.isVerified) {
      return res.status(403).json({ message: "Email not verified" });
    }

    const token = signToken({ userId: user.id.toString(), role: user.role });
    return res
      .status(200)
      .json({ token, userId: user.id, role: user.role, isOk: true });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Login failed" });
  }
};

const resendVerificationEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.body as IUser;
    if (!email) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    const user =
      Array.isArray(rows) && (rows as any[]).length > 0
        ? (rows as any[])[0]
        : null;

    if (!user) {
      return res.status(401).json({ message: "Email Not registered" });
    }

    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 15 * 60000); // 15 minutes

    await pool.query("UPDATE users SET otp = ?, otpExpiry = ? WHERE id = ?", [
      otp,
      otpExpiry,
      user.id,
    ]);

    await sendPasswordResetEmail(email, otp);
    return res
      .status(200)
      .json({ message: "Verification OTP resent successfully" });
  } catch (error) {
    console.error("Resend verification error:", error);
    return res
      .status(500)
      .json({ message: "Resending verification OTP failed" });
  }
};

const getMe = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [
      user.id,
    ]);
    const userData =
      Array.isArray(rows) && (rows as any[]).length > 0
        ? (rows as any[])[0]
        : null;

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    let profileValue = userData.profile;
    if (typeof profileValue === "string") {
      try {
        profileValue = JSON.parse(profileValue);
      } catch (e) {
        // If parsing fails, keep as string
      }
    }
    return res
      .status(200)
      .json({ user: { ...userData, profile: profileValue } });
  } catch (error) {
    console.error("Get me error:", error);
    return res.status(500).json({ message: "Failed to fetch user data" });
  }
};

const deleteMe = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await pool.query("DELETE FROM users WHERE id = ?", [user.id]);
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Delete me error:", error);
    return res.status(500).json({ message: "Failed to delete user" });
  }
};

const updateProfile = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    if (!user || !user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Extract fields from the request body
    const { username, profile, selectedCoach, profilePicture } = req.body;
    const updates: any = {};

    // Use !== undefined to allow intentional empty strings or booleans
    if (username !== undefined) updates.username = username;
    if (profile !== undefined) updates.profile = JSON.stringify(profile);
    if (selectedCoach !== undefined) updates.selectedCoach = selectedCoach;
    if (profilePicture !== undefined) updates.profilePicture = profilePicture;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }

    // Build SET clause dynamically, wrapping keys in backticks to prevent MySQL keyword conflicts
    const setClause = Object.keys(updates)
      .map((key) => `\`${key}\` = ?`)
      .join(", ");

    const values = Object.values(updates);
    values.push(user.id);

    // Execute the update query
    await pool.query(`UPDATE users SET ${setClause} WHERE id = ?`, values);

    // Fetch the updated user record
    const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [
      user.id,
    ]);

    const updatedUser =
      Array.isArray(rows) && (rows as any[]).length > 0
        ? (rows as any[])[0]
        : null;

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found after update" });
    }

    // Safely parse the profile data to prevent the JSON.parse("[object Object]") error
    let safeProfile = updatedUser.profile;

    if (typeof updatedUser.profile === "string") {
      try {
        // Failsafe: if the corrupted string "[object Object]" was saved previously, reset it
        if (updatedUser.profile === "[object Object]") {
          safeProfile = {};
        } else {
          safeProfile = JSON.parse(updatedUser.profile);
        }
      } catch (e) {
        console.error("Failed to parse profile string:", e);
        safeProfile = {}; // Fallback to an empty object instead of crashing
      }
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      user: {
        ...updatedUser,
        profile: safeProfile,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({
      message: "Failed to update profile",
      error: error instanceof Error ? error.message : String(error),
    });
  }
};

const resetPassword = async (req: Request, res: Response) => {
  try {
    const { email, password, otp } = req.body as IUser & { otp: string };
    if (!email || !password || !otp) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    const user =
      Array.isArray(rows) && (rows as any[]).length > 0
        ? (rows as any[])[0]
        : null;
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }
    if (!user.otpExpiry || new Date(user.otpExpiry) < new Date()) {
      return res
        .status(400)
        .json({ message: "OTP has expired! Request a new one" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query(
      "UPDATE users SET password = ?, otp = NULL, otpExpiry = NULL WHERE id = ?",
      [hashedPassword, user.id],
    );

    return res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({ message: "Failed to reset password" });
  }
};

// const stripePayment = async (req: Request, res: Response) => {
//   try {
//     const { amount, planId } = req.body;
//     // 2. Fix the syntax error by passing no arguments, or a valid object if you need to add an email/name
//     const customer = await stripe.customers.create();

//     // Note: customerSessions require a recent version of the Stripe Node SDK. Ensure your package is up to date.
//     const customerSession = await stripe.customerSessions.create({
//       customer: customer.id,
//       components: {
//         mobile_payment_element: {
//           enabled: true,
//           features: {
//             payment_method_save: "enabled",
//             payment_method_redisplay: "enabled",
//             payment_method_remove: "enabled",
//           },
//         },
//       },
//     });

//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: amount, // Amount is in the smallest currency unit (e.g., cents: 1099 = 10.99 EUR)
//       currency: "eur",
//       customer: customer.id,
//       payment_method_types: [
//         "bancontact",
//         "card",
//         "ideal",
//         "klarna",
//         "sepa_debit",
//       ],
//     });

//     // 3. Use environment variables for your publishable key
//     return res.status(200).json({
//       paymentIntent: paymentIntent.client_secret,
//       customerSessionClientSecret: customerSession.client_secret,
//       customer: customer.id,
//       publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
//     });
//   } catch (error) {
//     // 4. Add error handling so your server doesn't crash on a Stripe API failure
//     console.error("Stripe payment error:", error);
//     return res
//       .status(500)
//       .json({ message: "Failed to initialize Stripe payment flow" });
//   }
// };

const doGoogleLogin = async (req: Request, res: Response) => {
  try {
    return res
      .status(501)
      .json({ message: "Google login not implemented yet" });
  } catch (error) {
    console.error("Google login error:", error);
    return res.status(500).json({ message: "Google login failed" });
  }
};

export {
  register,
  login,
  verifyEmail,
  resendVerificationEmail,
  getMe,
  deleteMe,
  resetPassword,
  doGoogleLogin,
  updateProfile,
  // stripePayment,
};
