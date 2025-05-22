import "dotenv/config";
import express from "express";
import cors from "cors";
import { connect } from "mongoose";
import connectDB from "./config/mongodb.js";
import userRouter from "./routes/userRoutes.js";
import imageRouter from "./routes/imageRoute.js";

// App Conifg
const PORT = process.env.PORT || 4000;
const app = express();
await connectDB();

// Initialize Middlewares
app.use(express.json());
app.use(cors());

// API Routes
app.get("/", (req, res) => res.send("API Working"));
app.use("/api/user", userRouter);
app.use("/api/image", imageRouter);

app.listen(PORT, () => console.log("Server Running on port " + PORT));
