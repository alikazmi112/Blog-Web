// controllers/comment.controller.js
import Comment from "../models/Comment.js";

export const createComment = async (req, res) => {
  try {
    const { text, rating, postId } = req.body;
    const comment = await Comment.create({ text, rating, post: postId });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: "Failed to create comment" });
  }
};

export const getComments = async (req, res) => {
  try {
    const { postId } = req.query;
    const query = postId ? { post: postId } : {};
    const comments = await Comment.find(query)
      .populate("post", "title")
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch comments" });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { text, rating } = req.body;
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { text, rating },
      { new: true }
    );
    res.json(comment);
  } catch (err) {
    res.status(500).json({ message: "Failed to update comment" });
  }
};

export const deleteComment = async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete comment" });
  }
};
