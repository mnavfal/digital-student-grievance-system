const express = require('express');
const router = express.Router();
const tagController = require('../controllers/tagController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/', authenticate, authorize('admin'), tagController.createTag);
router.get('/', authenticate, tagController.getAllTags);
router.put('/:id', authenticate, authorize('admin'), tagController.updateTag);
router.delete('/:id', authenticate, authorize('admin'), tagController.deleteTag);

module.exports = router;
