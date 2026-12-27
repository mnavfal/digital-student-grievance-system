const express = require('express');
const router = express.Router();
const openaiController = require('../controllers/openaiController');

// Use this route for chat-based requests from the frontend.
router.post('/', openaiController.chat);

module.exports = router;
