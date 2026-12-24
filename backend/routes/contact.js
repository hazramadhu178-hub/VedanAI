import express from "express";
import {
    submitContact,
    listInquiries,
    readInquiry,
    starInquiry,
    removeInquiry,
} from "../controllers/contactController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Public — contact form submission
router.post("/", submitContact);

// Protected — admin inbox
router.get("/inquiries",            authMiddleware, listInquiries);
router.patch("/inquiries/:id/read", authMiddleware, readInquiry);
router.patch("/inquiries/:id/star", authMiddleware, starInquiry);
router.delete("/inquiries/:id",     authMiddleware, removeInquiry);

export default router;
