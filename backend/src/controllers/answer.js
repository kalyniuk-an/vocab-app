import { Answer } from "../models/answer.js";
import { Question } from "../models/question.js";

export const getAnswer = async (req, res) => {
  const { id } = req.params;

  const question = await Question.exists({ _id: id });
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }

  const answer = await Answer.findOne({ questionId: id });
  if (!answer) {
    return res.status(404).json({ message: "Answer not found" });
  }

  res.json(answer);
};

export const upsertAnswer = async (req, res) => {
  const { id } = req.params;
  const content = req.body?.content;

  if (typeof content !== "string" || !content.trim()) {
    return res
      .status(400)
      .json({ message: "content must be a non-empty string" });
  }

  const question = await Question.exists({ _id: id });
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }

  const result = await Answer.findOneAndUpdate(
    { questionId: id },
    { content },
    { upsert: true, returnDocument: "after", includeResultMetadata: true },
  );

  const isNew = !result.lastErrorObject.updatedExisting;
  res.status(isNew ? 201 : 200).json(result.value);
};
