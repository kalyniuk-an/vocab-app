import { Schema, model } from "mongoose";

export const MAX_CONTENT_LENGTH = 20000;

const suggestionSchema = new Schema(
  {
    questionId: {
      type: Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
    content: {
      type: String,
      required: true,
      maxlength: MAX_CONTENT_LENGTH,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

suggestionSchema.index({ status: 1, createdAt: 1 });

export const Suggestion = model("Suggestion", suggestionSchema);
