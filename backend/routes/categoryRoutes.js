import express from "express";
import {
  addCategory,
  getCategories,
  deleteCategory
} from "../controllers/categoryController.js";

const router = express.Router();

// POST: /api/categories
router.post("/", addCategory);

// GET: /api/categories
router.get("/", getCategories);

// DELETE: /api/categories/:id
router.delete("/:id", deleteCategory);

export default router;
