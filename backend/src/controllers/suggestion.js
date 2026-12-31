import { Answer } from "../models/answer.js";
import { Question } from "../models/question.js";
import { MAX_CONTENT_LENGTH, Suggestion } from "../models/suggestion.js";

export const createSuggestion = async (req, res) => {
  const { id } = req.params;
  const content = req.body?.content;

  if (
    typeof content !== "string" ||
    !content.trim() ||
    content.length > MAX_CONTENT_LENGTH
  ) {
    return res.status(400).json({
      message: `content must be 1-${MAX_CONTENT_LENGTH} characters`,
    });
  }

  const question = await Question.exists({ _id: id });
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }

  const { _id, status } = await Suggestion.create({ questionId: id, content });
  res.status(201).json({ _id, status });
};

export const getPendingSuggestions = async (req, res) => {
  const suggestions = await Suggestion.find({ status: "pending" })
    .sort({ createdAt: 1 })
    .populate("questionId", "text topic");

  res.json(suggestions);
};

export const reviewSuggestion = async (req, res) => {
  const status = req.body?.status;

  if (status !== "approved" && status !== "rejected") {
    return res
      .status(400)
      .json({ message: "status must be approved or rejected" });
  }

  const suggestion = await Suggestion.findOne({
    _id: req.params.id,
    status: "pending",
  });
  if (!suggestion) {
    return res.status(404).json({ message: "Pending suggestion not found" });
  }

  if (status === "approved") {
    await Answer.findOneAndUpdate(
      { questionId: suggestion.questionId },
      { content: suggestion.content },
      { upsert: true },
    );
  }

  suggestion.status = status;
  await suggestion.save();

  res.json({ _id: suggestion._id, status });
};
