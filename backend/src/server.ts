
import express, { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const PORT: number = Number(process.env.PORT) || 10000;
const MONGO = process.env.MONGODB_URI;

if (!MONGO) {
  console.error("❌ MONGODB_URI missing");
  process.exit(1);
}

mongoose.connect(MONGO)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });

app.get("/api/health", (_: Request, res: Response) => {
  res.json({ status: "ok" });
});

const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

app.get("*", (_: Request, res: Response) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
