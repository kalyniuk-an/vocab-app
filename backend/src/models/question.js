import { Schema, model } from "mongoose";

export const TOPICS = ["html-css", "javascript", "react", "nodejs"];

const questionSchema = new Schema(
  {
    topic: {
      type: String,
      enum: TOPICS,
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

questionSchema.index({ topic: 1, text: 1 }, { unique: true });

questionSchema.index({ topic: 1, createdAt: 1, _id: 1 });

export const Question = model("Question", questionSchema);
