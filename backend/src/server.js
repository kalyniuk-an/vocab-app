import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Vocab API works" });
});

try {
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
} catch (error) {
  console.error("Start failed:", error.message);
  process.exit(1);
}
