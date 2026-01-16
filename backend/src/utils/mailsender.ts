import { sendEmail } from "../services/sendEmail.ts";
import { getPasswordResetEmailTemplate } from "./emailTemplates/passwordResetEmail.ts";

export const sendPasswordResetEmail = async (to: string, otp: string): Promise<void> => {
    const subject = "Your Verification Code";
    const html = getPasswordResetEmailTemplate(otp);
    await sendEmail(to, subject, html);
}