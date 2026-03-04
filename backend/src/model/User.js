const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ['student', 'teacher'],
      required: true
    },

    email: {
      type: String,
      lowercase: true,
      trim: true
    },

    enrollmentNo: {
      type: String
    },

    password: {
      type: String
    },

    isAnonymous: {
      type: Boolean,
      default: false
    },

    displayName: {
      type: String
    },

    realName: {
      type: String
}

  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
