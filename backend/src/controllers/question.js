import { Question } from "../models/question.js";

export const getQuestions = async (req, res) => {
  const { topic } = req.query;
  const filter = topic ? { topic } : {};

  const questions = await Question.find(filter).sort({ createdAt: 1, _id: 1 });
  res.json(questions);
};

export const createQuestion = async (req, res) => {
  const { topic, text } = req.body;
  const question = await Question.create({ topic, text });
  res.status(201).json(question);
};
