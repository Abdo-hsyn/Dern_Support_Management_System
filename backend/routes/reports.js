const express = require('express');
const router = express.Router();
const { getDashboard } = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/auth');

router.get('/dashboard', protect, authorize('admin', 'staff'), getDashboard);

module.exports = router;
