import { isEmailConfigured } from "../config/email.js";
import { sendContactEmail } from "../services/contactEmailService.js";
import { getContactValidationError } from "../utils/contactValidation.js";
import {
    saveContactInquiry,
    getAllInquiries,
    markInquiryRead,
    toggleInquiryStar,
    deleteInquiry,
} from "../models/contactModel.js";

export async function submitContact(req, res) {
    const validationError = getContactValidationError(req.body);
    if (validationError) {
        return res.status(400).json({ success: false, message: validationError });
    }

    const { name, email, company, phone, service, message, source } = req.body;
    const formSource = source === "Home Page" ? "Home Page" : "Contact Page";

    // Always save to DB first regardless of email status
    try {
        await saveContactInquiry({ name, email, company, phone, service, message, formSource });
    } catch (dbErr) {
        console.error("DB save error:", dbErr);
    }

    // Send email if configured — failure does NOT block the 200 response
    if (isEmailConfigured) {
        try {
            const { data, error } = await sendContactEmail({
                name, email, company, phone, service, message, formSource,
            });
            if (error) {
                console.error("Resend Error:", JSON.stringify(error));
            } else {
                console.log("Contact email sent successfully:", data?.id);
            }
        } catch (emailErr) {
            console.error("Resend Exception:", emailErr?.message);
        }
    }

    return res.status(200).json({
        success: true,
        message: "Your inquiry has been sent successfully!",
    });
}

export async function listInquiries(req, res) {
    try {
        const inquiries = await getAllInquiries();
        res.json(inquiries);
    } catch (err) {
        console.error("listInquiries error:", err);
        res.status(500).json({ message: "Failed to fetch inquiries." });
    }
}

export async function readInquiry(req, res) {
    try {
        await markInquiryRead(req.params.id);
        res.json({ success: true });
    } catch (err) {
        console.error("readInquiry error:", err);
        res.status(500).json({ message: "Failed to mark as read." });
    }
}

export async function starInquiry(req, res) {
    try {
        await toggleInquiryStar(req.params.id);
        res.json({ success: true });
    } catch (err) {
        console.error("starInquiry error:", err);
        res.status(500).json({ message: "Failed to toggle star." });
    }
}

export async function removeInquiry(req, res) {
    try {
        const deleted = await deleteInquiry(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Inquiry not found." });
        res.json({ success: true });
    } catch (err) {
        console.error("removeInquiry error:", err);
        res.status(500).json({ message: "Failed to delete inquiry." });
    }
}
