const express = require('express');
const router = express.Router();
const { getRepairs, getRepairById, createRepair, updateRepair } = require('../controllers/repairController');
const { addNote } = require('../controllers/noteController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, getRepairs);
router.get('/:id', protect, getRepairById);
router.post('/', protect, authorize('customer'), createRepair);
router.put('/:id', protect, authorize('staff', 'admin', 'technician', 'customer'), updateRepair);
router.post('/:id/notes', protect, authorize('technician'), addNote);

module.exports = router;
