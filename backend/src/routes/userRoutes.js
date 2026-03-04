const express = require('express');
const router = express.Router();

const { getProfile } = require('../controller/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/profile', protect, getProfile);

const { teacherOnly } = require('../middleware/authMiddleware');

router.get('/admin', protect, teacherOnly, (req, res) => {
  res.json({ message: 'Welcome Teacher Admin 👩‍🏫' });
});


module.exports = router;
