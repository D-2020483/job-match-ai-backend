import express from "express";
import { createPost, getAllPosts, getMyPosts } from "../controllers/postController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createPost);
router.get("/me", protect, getMyPosts);
router.get("/all", getAllPosts);

export default router;
