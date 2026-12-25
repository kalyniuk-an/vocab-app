import { Word } from "../models/word.js";

export const getWords = async (req, res) => {
  const words = await Word.find().sort({ createdAt: -1 });
  res.json(words);
};

export const createWord = async (req, res) => {
  const word = await Word.insertMany(req.body, { ordered: false });
  res.status(201).json(word);
};
