import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import wordsRouter from "./routes/words.js";
import questionsRouter from "./routes/question.js";
import translateRouter from "./routes/translate.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/words", wordsRouter);
app.use("/questions", questionsRouter);
app.use("/translate", translateRouter);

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
