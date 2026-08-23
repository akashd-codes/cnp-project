import express from "express";
import upload from "../config/multer.js";

import {
  createNews,
  getAllNews,
  getStudentNews,
  getTeacherNews,
  updateNews,
  deleteNews
} from "../controllers/newsController.js";

const router = express.Router();

// ADMIN ROUTES
router.post("/", upload.single("image"), createNews);
router.get("/all", getAllNews);
router.put("/:id", upload.single("image"), updateNews);
router.delete("/:id", deleteNews);

// STUDENT ROUTE
router.get("/student", getStudentNews);

// TEACHER ROUTE
router.get("/teacher", getTeacherNews);
// Add teacher comment
router.post("/:id/comment", async (req, res) => {
  const { teacherName, message } = req.body;

  if (!teacherName || !message) {
    return res.status(400).json({ message: "Comment required" });
  }

  const news = await News.findById(req.params.id);
  if (!news) return res.status(404).json({ message: "News not found" });

  news.comments.push({ teacherName, message });
  await news.save();

  res.json(news);
});



export default router;
