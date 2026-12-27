const User = require('../models/User');

exports.getAllOfficers = async (req, res) => {
  try {
    const officers = await User.find({ role: 'officer' }).select('-password');
    res.json(officers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching officers', error: error.message });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching students', error: error.message });
  }
};

exports.getUserStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalOfficers = await User.countDocuments({ role: 'officer' });
    const totalAdmins = await User.countDocuments({ role: 'admin' });

    res.json({
      totalStudents,
      totalOfficers,
      totalAdmins
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};
