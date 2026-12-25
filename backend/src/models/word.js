import { Schema, model } from "mongoose";

const wordSchema = new Schema(
  {
    word: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    transcription: { type: String, trim: true, default: "" },
    translation: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export const Word = model("Word", wordSchema);
