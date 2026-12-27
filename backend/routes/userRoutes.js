const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/officers', authenticate, authorize('admin'), userController.getAllOfficers);
router.get('/students', authenticate, authorize('admin'), userController.getAllStudents);
router.get('/stats', authenticate, authorize('admin'), userController.getUserStats);

module.exports = router;
