const express = require('express');
const router = express.Router();

/* =========================
   PING ROUTE
   ========================= */
router.get('/ping', (req, res) => {
  res.send('AUTH ROUTES ALIVE');
});

/* =========================
   CONTROLLER IMPORT (ONLY ONCE)
   ========================= */
const {
  requestStudentPassword,
  verifyStudentPassword,
  testMail,
  teacherLogin
} = require('../controller/authController');

/* =========================
   ROUTES
   ========================= */

// test mail route
// router.post('/test-mail', testMail);

// student auth routes
router.post('/student/request-password', requestStudentPassword);
router.post('/student/verify', verifyStudentPassword);
router.post('/teacher/login', teacherLogin);

module.exports = router;
