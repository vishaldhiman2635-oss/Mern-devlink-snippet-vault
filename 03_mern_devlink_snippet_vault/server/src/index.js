import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import snippetRoutes from "./routes/snippetRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/snippets", snippetRoutes);

const PORT = process.env.PORT || 5002;
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/devlink_db")
  .then(() => app.listen(PORT, () => console.log(`DevLink API on ${PORT}`)))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
