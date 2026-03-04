const mongoose = require('mongoose');

const studentMasterSchema = new mongoose.Schema({
  enrollmentNo: {
    type: String,
    required: true,
    unique: true
  },
  role: {
    type: String,
    default: 'student'
  },
  password: {
    type: String,
    required: true
  },
  displayName: {
    type: String
  },
  isUsed: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('StudentMaster', studentMasterSchema);
