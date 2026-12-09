import { isEmailConfigured } from "../config/email.js";
import { sendContactEmail } from "../services/contactEmailService.js";
import { getContactValidationError } from "../utils/contactValidation.js";

export async function submitContact(req, res) {
    if (!isEmailConfigured) {
        console.error("Contact email is not configured.");

        return res.status(503).json({
            success: false,
            message: "The contact service is temporarily unavailable.",
        });
    }

    const validationError = getContactValidationError(req.body);
    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError,
        });
    }

    const {
        name,
        email,
        company,
        phone,
        service,
        message,
        source,
    } = req.body;

    const formSource =
        source === "Home Page" ? "Home Page" : "Contact Page";

    try {
        const { data, error } = await sendContactEmail({
            name,
            email,
            company,
            phone,
            service,
            message,
            formSource,
        });

        if (error) {
            console.error("Resend Error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to send your inquiry. Please try again.",
            });
        }

        console.log("Contact email sent successfully:", data?.id);

        return res.status(200).json({
            success: true,
            message: "Your inquiry has been sent successfully!",
        });
    } catch (error) {
        console.error("Resend Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send your inquiry. Please try again.",
        });
    }
}
