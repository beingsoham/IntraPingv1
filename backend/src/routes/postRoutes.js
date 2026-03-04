const express = require('express');
const router = express.Router();

const {
  createPost,
  getPosts,
  deletePost
} = require('../controller/postController');

const {
  protect,
  teacherOnly
} = require('../middleware/authMiddleware');

const { toggleLike } = require('../controller/postController');

// Student post
router.post('/', protect, createPost);

// Feed
router.get('/', protect, getPosts);

// delete
router.delete('/:id', protect, deletePost);

// Like/Unlike
router.put('/:id/like', protect, toggleLike);


module.exports = router;

