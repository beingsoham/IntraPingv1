const Post = require('../model/Post');
const Comment = require('../model/Comment');
const User = require('../model/User');
const { checkContent } = require('../utils/contentModeration');

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    const { content } = req.body;

    // content moderation
    const verdict = checkContent(content);
    if (!verdict.ok) {
      return res.status(400).json({ message: verdict.reason });
    }

    // get logged in user
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // create post with frozen name
    const post = await Post.create({
      content,
      author: req.user.id,
      displayName:
        user.role === "teacher"
          ? user.realName
          : user.displayName
    });

    // return populated role only
    const populatedPost = await Post.findById(post._id)
      .populate("author", "role");

    res.status(201).json(populatedPost);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET POSTS
exports.getPosts = async (req, res) => {
  try {

    const posts = await Post.find()
      .sort({ createdAt: -1 })
.populate("author", "role realName")
    const postsWithCounts = await Promise.all(
      posts.map(async (post) => {

        const commentsCount = await Comment.countDocuments({
          post: post._id
        });

        return {
          ...post.toObject(),
          commentsCount
        };
      })
    );

    res.json(postsWithCounts);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// DELETE POST
exports.deletePost = async (req, res) => {
  try {

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (
      req.user.role === "teacher" ||
      post.author.toString() === req.user.id
    ) {
      await post.deleteOne();
      return res.json({ message: "Post deleted" });
    }

    res.status(403).json({ message: "Not allowed" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// LIKE / UNLIKE
exports.toggleLike = async (req, res) => {
  try {

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.user.id;

    const alreadyLiked = post.likes.some(
      (id) => id.toString() === userId
    );

    if (alreadyLiked) {
      post.likes = post.likes.filter(
        (id) => id.toString() !== userId
      );
    } else {
      post.likes.push(userId);
    }

    await post.save();

    res.json({
      likes: post.likes.length,
      likedByUser: !alreadyLiked
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};