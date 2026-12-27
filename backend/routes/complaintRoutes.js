const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const { authenticate, authorize } = require('../middleware/auth');
const { upload, resolutionUpload } = require('../middleware/upload');

router.post('/', authenticate, authorize('student'), upload.single('image'), complaintController.createComplaint);
router.get('/my-complaints', authenticate, authorize('student'), complaintController.getMyComplaints);
router.get('/assigned', authenticate, authorize('officer'), complaintController.getAssignedComplaints);
router.get('/all', authenticate, authorize('admin', 'officer'), complaintController.getAllComplaints);
router.get('/analytics', authenticate, authorize('admin'), complaintController.getAnalytics);
router.get('/:id', authenticate, complaintController.getComplaintById);
router.put('/:id/status', authenticate, authorize('officer', 'admin'), complaintController.updateComplaintStatus);
router.put('/:id/resolve', authenticate, authorize('officer', 'admin'), resolutionUpload.single('resolutionImage'), complaintController.resolveComplaint);

module.exports = router;
