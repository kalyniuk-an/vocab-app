import { Router } from "express";
import {
  getPendingSuggestions,
  reviewSuggestion,
} from "../controllers/suggestion.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

const router = Router();

router.get("/", requireAdmin, getPendingSuggestions);
router.patch("/:id", requireAdmin, reviewSuggestion);

export default router;
