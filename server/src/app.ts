import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";

const app = express();

// Enable CORS for your frontend
app.use(cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,               // allow cookies/auth headers if needed
}));

// Parse JSON request bodies
app.use(express.json());

// Auth routes
app.use("/auth", authRoutes);

export default app;
