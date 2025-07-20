import express from "express";

import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import cors from "cors";

import notesRoutes from "./routes/notesRoutes.js";
import userRouter from "./routes/userRoutes.js";

dotenv.config();

const app = express();

connectDB();

app.use(express.json());
app.use(
  cors({
    credentials: false,
    // origin: process.env.CORS_ORIGIN || "",
  })
);

app.use("/api/notes", notesRoutes);
app.use("/api/user", userRouter);

app.listen(5001, () => {
  console.log("Server is listening on port 5001");
});
