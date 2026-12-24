
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

import contactRoutes from "./routes/contact.js";
import adminRoutes from "./routes/admin.js";
import userRoutes from "./routes/users.js";
import blogRoutes from "./routes/blog.js";
import projectRoutes from "./routes/projects.js";
import pool from "./config/db.js";

const app = express();
const port = Number(process.env.PORT) || 5001;

app.use(cors({
    origin: (origin, callback) => {
        const allowed = [
            process.env.FRONTEND_URL,
            "https://vedanai.pages.dev",
            "http://localhost:5173",
        ].filter(Boolean);

        if (!origin || allowed.includes(origin)) {
            return callback(null, true);
        }

        callback(new Error(`CORS: origin ${origin} not allowed`));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/projects", projectRoutes);

async function startServer() {
    try {
        const connection = await pool.getConnection();

        console.log("MySQL connected successfully.");

        connection.release();

        app.listen(port, () => {
            console.log(`VedanAI API listening on port ${port}`);
        });
    } catch (error) {
        console.error("MySQL connection failed:", {
            code: error.code,
            message: error.message,
        });

        process.exit(1);
    }
}

startServer();
