import express from "express";
import cors from "cors";
import 'dotenv/config';
import contactRoutes from "./routes/contact.js";
import adminRoutes from "./routes/admin.js";

const app = express();
const port = Number(process.env.PORT) || 5001;

app.use(cors({
    origin: [
        "https://vedanai.pages.dev",
        "http://localhost:5173",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);

app.listen(port, () => {
    console.log(`Contact API listening on port ${port}`);
});