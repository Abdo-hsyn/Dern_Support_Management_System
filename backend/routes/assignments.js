const express = require('express');
const router = express.Router();
const { getAssignments, createAssignment } = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('staff', 'admin'), getAssignments);
router.post('/', protect, authorize('staff', 'admin'), createAssignment);

module.exports = router;
