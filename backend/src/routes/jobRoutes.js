const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  createJob,
  getUserJobs,
  getJobById,
  updateJob,
  deleteJob
} = require('../controllers/jobController');

const router = express.Router();

// All routes are protected
router.use(express.json({ limit: '10mb' })); // Ensure JSON parsing with larger limit
router.use(express.urlencoded({ extended: true, limit: '10mb' })); // URL encoded parsing

router.route('/')
  .post(protect, createJob)
  .get(protect, getUserJobs);

router.route('/:id')
  .get(protect, getJobById)
  .put(protect, updateJob)
  .delete(protect, deleteJob);

module.exports = router;