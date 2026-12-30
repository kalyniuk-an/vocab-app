import { Router } from "express";
import {
  getQuestion,
  getQuestions,
  createQuestion,
} from "../controllers/question.js";
import { getAnswer, upsertAnswer } from "../controllers/answer.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

const router = Router();

router.get("/", getQuestions);
router.post("/", requireAdmin, createQuestion);
router.get("/:id", getQuestion);
router.get("/:id/answer", getAnswer);
router.put("/:id/answer", requireAdmin, upsertAnswer);

export default router;
