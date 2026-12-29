import { Router } from "express";
import {
  getQuestion,
  getQuestions,
  createQuestion,
} from "../controllers/question.js";
import { getAnswer, upsertAnswer } from "../controllers/answer.js";

const router = Router();

router.get("/", getQuestions);
router.post("/", createQuestion);
router.get("/:id", getQuestion);
router.get("/:id/answer", getAnswer);
router.put("/:id/answer", upsertAnswer);

export default router;
