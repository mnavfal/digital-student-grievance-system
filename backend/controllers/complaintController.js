const Complaint = require('../models/Complaint');
const Tag = require('../models/Tag');
const User = require('../models/User');
const sendEmail = require('../config/email');

const generateComplaintId = () => {
  return 'GRV' + Date.now() + Math.floor(Math.random() * 1000);
};

exports.createComplaint = async (req, res) => {
  try {
    const { department, tag, priority, description, isAnonymous } = req.body;
    const studentId = req.user._id;

    const tagDoc = await Tag.findOne({ name: tag });
    let assignedOfficer = null;

    if (tagDoc) {
      assignedOfficer = tagDoc.assignedOfficer;
    }

    const complaint = new Complaint({
      complaintId: generateComplaintId(),
      studentId,
      isAnonymous: isAnonymous || false,
      department,
      tag,
      priority,
      description,
      image: req.file ? req.file.filename : null,
      assignedOfficer,
      timeline: [{
        action: 'Complaint Submitted',
        updatedBy: 'Student'
      }]
    });

    if (assignedOfficer) {
      complaint.timeline.push({
        action: 'Assigned to Officer',
        updatedBy: 'System'
      });
    }

    await complaint.save();

    const student = await User.findById(studentId);
    sendEmail(
      student.email,
      'Complaint Submitted Successfully',
      `<h3>Your complaint has been submitted</h3>
       <p>Complaint ID: ${complaint.complaintId}</p>
       <p>Status: ${complaint.status}</p>
       <p>We will update you on the progress.</p>`
    ).catch(err => console.log('Email error:', err.message));

    res.status(201).json({
      message: 'Complaint submitted successfully',
      complaint
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating complaint', error: error.message });
  }
};

exports.getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ studentId: req.user._id })
      .populate('assignedOfficer', 'name email')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching complaints', error: error.message });
  }
};

exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('studentId', 'name email department')
      .populate('assignedOfficer', 'name email');

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching complaint', error: error.message });
  }
};

exports.getAssignedComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ assignedOfficer: req.user._id })
      .populate('studentId', 'name email department')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching complaints', error: error.message });
  }
};

exports.updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findById(req.params.id).populate('studentId', 'email');

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = status;
    complaint.updatedAt = new Date();
    complaint.timeline.push({
      action: `Status changed to ${status}`,
      updatedBy: req.user.name
    });

    if (status === 'Resolved' && !complaint.resolvedAt) {
      complaint.resolvedAt = new Date();
    }

    await complaint.save();

    if (status === 'Resolved') {
      sendEmail(
        complaint.studentId.email,
        'Complaint Resolved',
        `<h3>Your complaint has been resolved</h3>
         <p>Complaint ID: ${complaint.complaintId}</p>
         <p>Please provide your feedback.</p>`
      ).catch(err => console.log('Email error:', err.message));
    }

    res.json({ message: 'Status updated successfully', complaint });
  } catch (error) {
    res.status(500).json({ message: 'Error updating status', error: error.message });
  }
};

exports.getAllComplaints = async (req, res) => {
  try {
    const { startDate, endDate, category } = req.query;
    const query = {};

    if (startDate && endDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);

      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);

      query.createdAt = {
        $gte: start,
        $lte: end
      };
    }

    if (category) {
      query.tag = category;
    }

    const complaints = await Complaint.find(query)
      .populate('studentId', 'name email department')
      .populate('assignedOfficer', 'name email')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching complaints', error: error.message });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();

    const complaintsByStatus = await Complaint.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const complaintsByTag = await Complaint.aggregate([
      { $group: { _id: '$tag', count: { $sum: 1 } } }
    ]);

    const complaintsByDepartment = await Complaint.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } }
    ]);

    const complaintsByPriority = await Complaint.aggregate([
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);

    res.json({
      totalComplaints,
      complaintsByStatus,
      complaintsByTag,
      complaintsByDepartment,
      complaintsByPriority
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analytics', error: error.message });
  }
};

exports.resolveComplaint = async (req, res) => {
  try {
    const { resolutionRemarks } = req.body;
    const complaint = await Complaint.findById(req.params.id).populate('studentId', 'email');

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = 'Resolved';
    complaint.resolutionImage = req.file ? req.file.filename : null;
    complaint.resolutionRemarks = resolutionRemarks || '';
    complaint.resolvedAt = new Date();
    complaint.updatedAt = new Date();
    complaint.timeline.push({
      action: 'Complaint Resolved with proof',
      updatedBy: req.user.name
    });

    await complaint.save();

    sendEmail(
      complaint.studentId.email,
      'Your Complaint Has Been Resolved',
      `<h3>Your complaint has been resolved</h3>
       <p>Complaint ID: ${complaint.complaintId}</p>
       <p>Status: Resolved</p>
       <p>Officer Remarks: ${complaint.resolutionRemarks}</p>
       <p>Please check your dashboard to view the resolution proof.</p>`
    ).catch(err => console.log('Email error:', err.message));

    res.json({ message: 'Complaint resolved successfully', complaint });
  } catch (error) {
    res.status(500).json({ message: 'Error resolving complaint', error: error.message });
  }
};
