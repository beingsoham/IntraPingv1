const User = require('../model/User');
const StudentMaster = require('../model/StudentMaster');
const Teacher = require('../model/Teacher');
const { generateAnonName } = require('../utils/anonNameGenerator');
const jwt = require('jsonwebtoken');
const { Resend } = require('resend');

/* =========================
   MAIL CONFIG (RESEND)
========================= */
const resend = new Resend(process.env.RESEND_API_KEY);


/* =========================
   REQUEST STUDENT PASSWORD
========================= */
exports.requestStudentPassword = async (req, res) => {
  console.log("REQUEST PASSWORD HIT", req.body);

  const { enrollmentNo, email } = req.body;

  if (!enrollmentNo || !email) {
    return res.status(400).json({ message: 'Enrollment and email required' });
  }

  try {
    const student = await StudentMaster.findOne({ enrollmentNo });

    if (!student) {
      return res.status(404).json({ message: 'Invalid enrollment number' });
    }

    await resend.emails.send({
      from: 'IntraPing <onboarding@resend.dev>',
      to: email,
      subject: 'IntraPing Login Password',
      html: `
      <div style="background:#f4f4f5;padding:40px 0;font-family:Arial,Helvetica,sans-serif;">
        <div style="max-width:520px;margin:auto;background:#ffffff;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,0.08);overflow:hidden;">

          <div style="background:#000;padding:16px 24px;">
            <h2 style="color:white;margin:0;">IntraPing</h2>
          </div>

          <div style="padding:24px;">
            <h3 style="color:#111;margin-bottom:8px;">Your Login Password</h3>
            <p style="color:#444;line-height:1.5;">
              Hello,<br><br>
              You requested access to <b>IntraPing</b>.  
              Use the password below to log in:
            </p>

            <div style="
              margin:20px 0;
              padding:14px;
              background:#f4f4f5;
              border-radius:8px;
              text-align:center;
              font-size:20px;
              letter-spacing:2px;
              font-weight:bold;
              color:#111;
            ">
              ${student.password}
            </div>

            <p style="color:#666;font-size:13px;">
              ⚠ Do not share this password with anyone.
            </p>

            <hr style="border:none;border-top:1px solid #eee;margin:20px 0;">

            <p style="color:#888;font-size:12px;">
              © ${new Date().getFullYear()} IntraPing — Campus Communication Platform
            </p>
          </div>
        </div>
      </div>
      `
    });

    res.status(200).json({ message: 'Password sent to email' });

  } catch (err) {
    console.error('Student mail error:', err);
    res.status(500).json({
      message: 'Failed to send password',
      error: err.message
    });
  }
};


/* =========================
   VERIFY STUDENT PASSWORD
========================= */
exports.verifyStudentPassword = async (req, res) => {
  const { enrollmentNo, password, email } = req.body;

  try {
    const student = await StudentMaster.findOne({ enrollmentNo });

    if (!student) {
      return res.status(404).json({ message: 'Invalid enrollment number' });
    }

    // 👇 HARD LOGS
    console.log("DB password:", student.password);
    console.log("Input password:", password);

    if (String(student.password).trim() !== String(password).trim()) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    // 👇 SAFETY CHECK
    if (!student._id) {
      return res.status(500).json({ message: 'Student ID missing' });
    }

    const displayName = generateAnonName(student._id);

    let user = await User.findOne({ email });

if (!user) {
  user = await User.create({
    role: 'student',
    enrollmentNo,
    email,
    isAnonymous: true,
    displayName
  });
} else {
  // update missing fields
  if (!user.displayName) user.displayName = displayName;
  if (!user.enrollmentNo) user.enrollmentNo = enrollmentNo;

  await user.save();
}

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      token,
      user: {
        id: user._id,
        role: user.role,
        displayName: user.displayName,
        email: user.email
      }
    });

  } catch (err) {
    console.error("VERIFY ERROR FULL:", err); // 👈 IMPORTANT
    return res.status(500).json({ message: 'Verification failed' });
  }
};



/* =========================
   TEACHER LOGIN
========================= */
exports.teacherLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const teacher = await Teacher.findOne({ email });

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    if (teacher.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    // Ensure User exists with teacher data
    let user = await User.findOne({ email, role: 'teacher' });

    if (!user) {
      // Create new User document for teacher
      user = await User.create({
        email: teacher.email,
        role: 'teacher',
        realName: teacher.realName,
        isAnonymous: false
      });
    } else {
      // Always sync realName from Teacher to User
      if (user.realName !== teacher.realName) {
        user.realName = teacher.realName;
        await user.save();
      }
    }

    const token = jwt.sign(
      { id: user._id, role: 'teacher' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Teacher login successful',
      token,
      user: {
        id: user._id,
        role: user.role,
        realName: user.realName,
        email: user.email
      }
    });

  } catch (err) {
    console.error('Teacher login error:', err);
    res.status(500).json({ message: 'Teacher login failed' });
  }
};
