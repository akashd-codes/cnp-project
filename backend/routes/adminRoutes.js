import express from "express";
import { adminLogin, getStats } from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/stats", getStats);

export default router;
