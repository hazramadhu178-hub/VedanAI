import "dotenv/config";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY?.trim();
export const emailTo = process.env.EMAIL_TO?.trim();
export const emailFrom = process.env.EMAIL_FROM?.trim();
export const resendClient = resendApiKey ? new Resend(resendApiKey) : null;
export const isEmailConfigured = Boolean(resendClient && emailTo && emailFrom);

console.log("Resend Configuration:", {
    apiKeyLoaded: Boolean(resendApiKey),
    emailToLoaded: Boolean(emailTo),
    emailFromLoaded: Boolean(emailFrom),
});
