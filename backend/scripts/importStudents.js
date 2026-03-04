const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const StudentMaster = require('../src/model/StudentMaster');
const students = require('../data/ipstudent.json'); // your JSON file

require('dotenv').config();

async function importStudents() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('DB connected');

    for (const student of students) {
      const exists = await StudentMaster.findOne({
        enrollmentNo: student.enrollmentNo
      });

      if (exists) {
        console.log(`Skipped ${student.enrollmentNo} (already exists)`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(student.password, 10);

      await StudentMaster.create({
        enrollmentNo: student.enrollmentNo,
        password: hashedPassword
      });

      console.log(`Inserted ${student.enrollmentNo}`);
    }

    console.log('✅ Student data import completed');
    process.exit();
  } catch (err) {
    console.error('❌ Import failed:', err);
    process.exit(1);
  }
}

importStudents();
