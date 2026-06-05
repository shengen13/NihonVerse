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

  const posts = await Post.find().sort({
    createdAt: -1
  });

  res.json(posts);

});

module.exports = router;