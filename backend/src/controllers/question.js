import { Question } from "../models/question.js";
import { Answer } from "../models/answer.js";

export const getQuestions = async (req, res) => {
  const { topic } = req.query;
  const filter = topic ? { topic } : {};

  const [questions, answeredIds] = await Promise.all([
    Question.find(filter).sort({ createdAt: 1, _id: 1 }).lean(),
    Answer.distinct("questionId"),
  ]);

  const answered = new Set(answeredIds.map(String));

  res.json(
    questions.map((question) => ({
      ...question,
      hasAnswer: answered.has(String(question._id)),
    })),
  );
};

export const getQuestion = async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }

  res.json(question);
};

export const createQuestion = async (req, res) => {
  const { topic, text } = req.body;
  const question = await Question.create({ topic, text });
  res.status(201).json(question);
};
