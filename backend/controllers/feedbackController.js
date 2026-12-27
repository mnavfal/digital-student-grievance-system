const Feedback = require('../models/Feedback');
const Complaint = require('../models/Complaint');

exports.createFeedback = async (req, res) => {
  try {
    const { complaintId, rating, comment } = req.body;

    const complaint = await Complaint.findById(complaintId);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaint.status !== 'Resolved') {
      return res.status(400).json({ message: 'Can only provide feedback for resolved complaints' });
    }

    const existingFeedback = await Feedback.findOne({ complaintId, studentId: req.user._id });
    if (existingFeedback) {
      return res.status(400).json({ message: 'Feedback already submitted' });
    }

    const feedback = new Feedback({
      complaintId,
      studentId: req.user._id,
      rating,
      comment
    });

    await feedback.save();

    res.status(201).json({ message: 'Feedback submitted successfully', feedback });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting feedback', error: error.message });
  }
};

exports.getFeedbackByComplaint = async (req, res) => {
  try {
    const feedback = await Feedback.findOne({ complaintId: req.params.complaintId })
      .populate('studentId', 'name email');
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedback', error: error.message });
  }
};

exports.getAllFeedbacks = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'officer') {
      const complaints = await Complaint.find({
        assignedOfficer: req.user._id
      }).select('_id');

      const complaintIds = complaints.map(c => c._id);
      query = { complaintId: { $in: complaintIds } };
    }

    const feedbacks = await Feedback.find(query)
      .populate('studentId', 'name email')
      .populate('complaintId', 'complaintId description')
      .sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedbacks', error: error.message });
  }
};
