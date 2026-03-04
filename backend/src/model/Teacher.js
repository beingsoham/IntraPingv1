const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  email: String,
  password: String,
  realName: String,
  role: {
    type: String,
    default: 'teacher'
  }
}, { timestamps: true });

module.exports = mongoose.model('Teacher', teacherSchema);
