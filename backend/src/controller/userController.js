const User = require('../model/User');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: "User profile fetched successfully",
      user: {
        id: user._id,
        role: user.role,
        email: user.email,
        displayName: user.displayName,
        realName: user.realName,
        isAnonymous: user.isAnonymous,
        enrollmentNo: user.enrollmentNo
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
