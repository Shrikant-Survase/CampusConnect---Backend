import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
config();
connectDB();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRoutes);
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
process.on("SIGINT", async () => {
    await disconnectDB();
    process.exit(0);
});
process.on("unhandledRejection", async (error) => {
    console.error("Unhandled rejection", error);
    await disconnectDB();
    process.exit(1);
});
process.on("uncaughtException", async (error) => {
    console.error("Uncaught exception", error);
    await disconnectDB();
    process.exit(1);
});
