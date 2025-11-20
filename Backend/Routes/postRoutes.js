import express from "express";
import mongoose from "mongoose";
import Post from "../Models/postModel.js";
import protect from "../Middlewares/authMiddleware.js";

const router = express.Router();

// Utility to check if ID is valid
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// ------------------------
// Get all posts
// ------------------------
router.get("/", async (req, res) => {
  try {
    // Populate user info (firstName + lastName) in posts
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("user", "firstName lastName email");

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// ------------------------
// Get single post by ID
// ------------------------
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid post ID" });

    const post = await Post.findById(id).populate(
      "user",
      "firstName lastName email"
    );

    if (!post) return res.status(404).json({ message: "Post not found" });

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// ------------------------
// Create a post (Protected)
// ------------------------
router.post("/create", protect, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const post = await Post.create({
      title,
      content,
      user: req.user._id, // associate post with logged-in user
    });

    res.status(201).json({
      message: "Post created successfully",
      post: {
        id: post._id,
        title: post.title,
        content: post.content,
        user: req.user, // optional: send user info
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while creating post", error: error.message });
  }
});

// ------------------------
// Update a post (Protected)
// ------------------------
router.put("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid post ID" });
    if (!title?.trim() || !content?.trim())
      return res.status(400).json({ message: "All fields are required" });

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Only allow the owner to update
    if (post.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You can only update your own posts" });
    }

    post.title = title;
    post.content = content;
    await post.save();

    res.status(200).json({ message: "Post updated successfully", post });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while updating post", error: error.message });
  }
});

// ------------------------
// Delete a post (Protected)
// ------------------------
router.delete("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid post ID" });

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Only allow the owner to delete
    if (post.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You can only delete your own posts" });
    }

    await post.deleteOne();

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while deleting post", error: error.message });
  }
});

export default router;
