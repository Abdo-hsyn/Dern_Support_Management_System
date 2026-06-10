const express = require('express');
const router = express.Router();
const { getUsers, getUserById, createUser, updateUser, deleteUser, getTechnicians } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.get('/technicians', protect, authorize('staff', 'admin'), getTechnicians);
router.get('/', protect, authorize('admin'), getUsers);
router.get('/:id', protect, authorize('admin', 'staff'), getUserById);
router.post('/', protect, authorize('admin'), createUser);
router.put('/:id', protect, authorize('admin'), updateUser);
router.delete('/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
