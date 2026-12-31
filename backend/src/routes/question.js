import { Router } from "express";
import {
  getQuestion,
  getQuestions,
  createQuestion,
} from "../controllers/question.js";
import { getAnswer, upsertAnswer } from "../controllers/answer.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";
import { createSuggestion } from "../controllers/suggestion.js";
import { suggestionLimiter } from "../middlewares/suggestionLimiter.js";

const router = Router();

router.get("/", getQuestions);
router.post("/", requireAdmin, createQuestion);
router.get("/:id", getQuestion);
router.get("/:id/answer", getAnswer);
router.put("/:id/answer", requireAdmin, upsertAnswer);
router.post("/:id/suggestions", suggestionLimiter, createSuggestion);

export default router;
