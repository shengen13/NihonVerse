const express = require("express");
const Post = require("../models/Post");

const router = express.Router();

/* CREATE POST */
router.post("/", async (req, res) => {
  try {
    const { title, content, author } = req.body;

    const post = new Post({
      title,
      content,
      author
    });

    await post.save();

    res.status(201).json(post);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/* GET ALL POSTS */
router.get("/", async (req, res) => {
  try {

    const posts = await Post.find()
      .sort({ createdAt: -1 });

    res.json(posts);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

/* LIKE POST */
router.put("/:id/like", async (req, res) => {

  try {

    const post = await Post.findById(
      req.params.id
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    post.likes += 1;

    await post.save();

    res.json(post);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* ADD COMMENT */
router.post("/:id/comment", async (req, res) => {

  try {

    const { author, text } = req.body;

    const post = await Post.findById(
      req.params.id
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    post.comments.push({
      author,
      text
    });

    await post.save();

    res.json(post);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* DELETE POST */
router.delete("/:id", async (req, res) => {

  try {

    await Post.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Post deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;