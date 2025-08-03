// routes/comment.routes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} from "../controllers/comment.controller.js";
const router = express.Router();

router.post("/", createComment);
router.get("/", getComments);
router.put("/:id", protect, updateComment);
router.delete("/:id", protect, deleteComment);

export default router;
