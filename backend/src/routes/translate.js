import { Router } from "express";
import { translate } from "../controllers/translate.js";

const router = Router();

router.get("/", translate);

export default router;
