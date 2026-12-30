import { Word } from "../models/word.js";

const MAX_LENGTH = 50;

export const translate = async (req, res) => {
  const text = String(req.query.text ?? "")
    .replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "")
    .toLowerCase();

  if (!text || text.length > MAX_LENGTH) {
    return res
      .status(400)
      .json({ message: `text must be 1-${MAX_LENGTH} characters` });
  }

  const word = await Word.findOne({ word: text });
  if (word) {
    return res.json({
      translation: word.translation,
      transcription: word.transcription,
    });
  }

  res.status(404).json({ message: "Translation not found" });
};
