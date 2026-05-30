import { Router } from "express";
import {
  createCategory,
  showCategories,
} from "../controllers/categoryController";

const router = Router();

router.get("/", showCategories);
router.post("/", createCategory);

export default router;
