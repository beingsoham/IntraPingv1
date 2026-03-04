const express = require('express');
const router = express.Router();

const {
  createComment,
  getCommentsByPost,
  deleteComment
} = require('../controller/commentController');

const { protect } = require('../middleware/authMiddleware');

// Create comment
router.post('/:postId', protect, createComment);

// Get comments of a post
router.get('/:postId', protect, getCommentsByPost);

// Delete comment
router.delete('/delete/:id', protect, deleteComment);

module.exports = router;
