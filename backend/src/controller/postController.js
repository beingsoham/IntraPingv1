const Post = require('../model/Post');
const Comment = require('../model/Comment');
const { checkContent } = require('../utils/contentModeration');

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    const { content } = req.body;
    // pre-moderation
    const verdict = checkContent(content);
    if (!verdict.ok) {
      return res.status(400).json({ message: verdict.reason });
    }

    const post = await Post.create({
      content,
      author: req.user.id
    });

    // Populate author before returning - fetch all needed fields
    const populatedPost = await Post.findById(post._id).populate('author', 'role displayName realName');

    res.status(201).json(populatedPost);
  }
   catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET POSTS (WITH COMMENT COUNT)
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
  .sort({ createdAt: -1 })
  .populate('author', 'role displayName realName');   // will display realName for teachers and displayName for anonymous students 

    const postsWithCounts = await Promise.all(
      posts.map(async (post) => {
        const commentsCount = await Comment.countDocuments({
          post: post._id
        });

        console.log("Post author data:", post.author);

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
      return res.status(404).json({ message: 'Post not found' });
    }

    if (
      req.user.role === 'teacher' ||
      post.author.toString() === req.user.id
    ) {
      await post.deleteOne();
      return res.json({ message: 'Post deleted' });
    }

    res.status(403).json({ message: 'Not allowed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LIKE / UNLIKE
exports.toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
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
