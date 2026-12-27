const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/', authenticate, authorize('student'), feedbackController.createFeedback);
router.get('/complaint/:complaintId', authenticate, feedbackController.getFeedbackByComplaint);
router.get('/all', authenticate, authorize('admin', 'officer'), feedbackController.getAllFeedbacks);

module.exports = router;
