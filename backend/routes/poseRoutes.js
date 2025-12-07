const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect, optionalAuth } = require('../middleware/auth');
const {
  extractPose,
  getPoseById,
  getAllPoses,
  getPoseByImageId,
  deletePose
} = require('../controllers/poseController');

/**
 * @route   GET /api/poses/test or /api/pose/test
 * @desc    Test endpoint to verify connectivity
 * @access  Public
 */
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Pose routes are working!',
    endpoints: [
      'POST /api/pose/extract',
      'POST /api/poses/extract',
      'POST /api/poses/extract-pose'
    ]
  });
});

/**
 * @route   POST /api/poses/extract-pose
 * @desc    Upload image and extract pose using MediaPipe
 * @access  Public (temporarily for development without SQL DB)
 */
router.post('/extract-pose', optionalAuth, upload.single('image'), extractPose);

/**
 * @route   POST /api/poses/extract (alternative endpoint for compatibility)
 * @desc    Upload image and extract pose using MediaPipe
 * @access  Public
 */
router.post('/extract', optionalAuth, upload.single('image'), extractPose);

/**
 * @route   GET /api/poses
 * @desc    Get all pose data with pagination
 * @access  Public
 */
router.get('/', getAllPoses);

/**
 * @route   GET /api/poses/image/:imageId
 * @desc    Get pose data by MongoDB image ID
 * @access  Public
 */
router.get('/image/:imageId', getPoseByImageId);

/**
 * @route   GET /api/poses/:id
 * @desc    Get pose data by SQL record ID (integer)
 * @access  Public
 */
router.get('/:id', getPoseById);

/**
 * @route   DELETE /api/poses/:id
 * @desc    Delete pose data and associated image
 * @access  Public
 */
router.delete('/:id', deletePose);

module.exports = router;
