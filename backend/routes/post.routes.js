import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
  getPostById,
} from "../controllers/post.controller.js";
import upload from "../middleware/upload.js";
const r = express.Router();
r.get("/", getAllPosts);
r.get("/:id", getPostById);
r.post("/", protect, upload.single("image"), createPost);
r.put("/:id", protect, updatePost);
r.delete("/:id", protect, deletePost);
export default r;
