const Comment = require('../model/Comment');

// CREATE COMMENT
exports.createComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      post: req.params.postId,
      author: req.user.id,
      content: req.body.content
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET COMMENTS FOR A POST
exports.getCommentsByPost = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .sort({ createdAt: 1 })
      .populate('author', 'role');

    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE COMMENT (student-own / teacher-any)
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (
      req.user.role === 'teacher' ||
      comment.author.toString() === req.user.id
    ) {
      await comment.deleteOne();
      return res.json({ message: 'Comment deleted' });
    }

    res.status(403).json({ message: 'Not allowed to delete this comment' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
