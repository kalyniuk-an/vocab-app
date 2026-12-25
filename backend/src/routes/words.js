import { Router } from "express";
import { getWords, createWord } from "../controllers/words.js";

const router = Router();

router.get("/", getWords);
router.post("/", createWord);

export default router;
