const Post = require('../models/post')

const sharePost = async (req, res) => {
  try {
    const { usernames, message, code } = req.body;

    if (!message || !code) {
      return res.status(400).json({ error: "Message and code are required" });
    }

    const newPost = new Post({
      usernames,
      message,
      code,
    });

    await newPost.save();

    return res.status(201).json({ message: "Post saved successfully", code });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

const retrievePost = async (req, res) => {
  try {
    const { code, username } = req.body;
    if (!code || !username) {
      return res.status(400).json({ error: "Code and username are required" });
    }

    const post = await Post.findOne({ code });
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    // Check access: allowed if list is empty or username is included
    if (post.usernames.length === 0 || post.usernames.includes(username)) {
      return res.json(post);
    } else {
      return res.status(403).json({ error: "You do not have access to this post" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = {
    sharePost,
    retrievePost
}