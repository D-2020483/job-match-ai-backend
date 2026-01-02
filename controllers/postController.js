import Post from "../models/post.js";

const createPost = async (req, res) => {
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ message: "Content required" });
  }

  const post = await Post.create({
    user: req.user._id,
    content,
  });

  await post.populate("user", "name handle");


  res.status(201).json(post);
};

const getMyPosts = async (req, res) => {
  const posts = await Post.find({ user: req.user._id })
    .populate("user", "name handle")
    .sort({ createdAt: -1 });

  res.json(posts);
};

// Get all text posts (for all users)
const getAllPosts = async (req, res) => {
  const posts = await Post.find()
    .populate("user", "name handle")
    .sort({ createdAt: -1 });

  res.json(posts);
};


export { createPost, getMyPosts, getAllPosts };

