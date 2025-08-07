const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Song = require('../models/Song');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/songs
// @desc    Get all songs with pagination and filtering
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('genre').optional().isString().withMessage('Genre must be a string'),
  query('artist').optional().isString().withMessage('Artist must be a string'),
  query('search').optional().isString().withMessage('Search must be a string')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter = {};
    
    if (req.query.genre) {
      filter.genre = req.query.genre;
    }
    
    if (req.query.artist) {
      filter.artist = new RegExp(req.query.artist, 'i');
    }
    
    if (req.query.search) {
      // Sanitize search input to prevent injection
      const searchTerm = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$text = { $search: searchTerm };
    }

    // Get songs with pagination
    const songs = await Song.find(filter)
      .populate('addedBy', 'username')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count for pagination
    const total = await Song.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: {
        songs,
        pagination: {
          currentPage: page,
          totalPages,
          totalSongs: total,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get songs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching songs'
    });
  }
});

// @route   GET /api/songs/:id
// @desc    Get a single song by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const song = await Song.findById(req.params.id).populate('addedBy', 'username email');
    
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    res.json({
      success: true,
      data: {
        song
      }
    });
  } catch (error) {
    console.error('Get song error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid song ID format'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while fetching song'
    });
  }
});

// @route   POST /api/songs
// @desc    Create a new song
// @access  Private
router.post('/', [
  auth,
  body('title')
    .notEmpty()
    .withMessage('Song title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),
  body('artist')
    .notEmpty()
    .withMessage('Artist name is required')
    .isLength({ max: 100 })
    .withMessage('Artist name cannot exceed 100 characters'),
  body('album')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Album name cannot exceed 100 characters'),
  body('genre')
    .notEmpty()
    .withMessage('Genre is required')
    .isIn(['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Country', 'Electronic', 'Jazz', 'Classical', 'Reggae', 'Blues', 'Folk', 'Indie', 'Alternative', 'Metal', 'Punk', 'Other'])
    .withMessage('Invalid genre'),
  body('duration')
    .isInt({ min: 1, max: 7200 })
    .withMessage('Duration must be between 1 and 7200 seconds'),
  body('releaseYear')
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage('Invalid release year'),
  body('rating')
    .optional()
    .isFloat({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('lyrics')
    .optional()
    .isLength({ max: 5000 })
    .withMessage('Lyrics cannot exceed 5000 characters'),
  body('isExplicit')
    .optional()
    .isBoolean()
    .withMessage('isExplicit must be a boolean'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Create new song
    const songData = {
      ...req.body,
      addedBy: req.user._id
    };

    const song = new Song(songData);
    await song.save();

    // Populate user data
    await song.populate('addedBy', 'username');

    res.status(201).json({
      success: true,
      message: 'Song created successfully',
      data: {
        song
      }
    });
  } catch (error) {
    console.error('Create song error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating song'
    });
  }
});

// @route   PUT /api/songs/:id
// @desc    Update a song
// @access  Private (only song owner or admin)
router.put('/:id', [
  auth,
  body('title')
    .optional()
    .notEmpty()
    .withMessage('Song title cannot be empty')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),
  body('artist')
    .optional()
    .notEmpty()
    .withMessage('Artist name cannot be empty')
    .isLength({ max: 100 })
    .withMessage('Artist name cannot exceed 100 characters'),
  body('album')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Album name cannot exceed 100 characters'),
  body('genre')
    .optional()
    .isIn(['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Country', 'Electronic', 'Jazz', 'Classical', 'Reggae', 'Blues', 'Folk', 'Indie', 'Alternative', 'Metal', 'Punk', 'Other'])
    .withMessage('Invalid genre'),
  body('duration')
    .optional()
    .isInt({ min: 1, max: 7200 })
    .withMessage('Duration must be between 1 and 7200 seconds'),
  body('releaseYear')
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage('Invalid release year'),
  body('rating')
    .optional()
    .isFloat({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('lyrics')
    .optional()
    .isLength({ max: 5000 })
    .withMessage('Lyrics cannot exceed 5000 characters'),
  body('isExplicit')
    .optional()
    .isBoolean()
    .withMessage('isExplicit must be a boolean'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const song = await Song.findById(req.params.id);
    
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    // Check if user owns the song or is admin
    if (song.addedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this song'
      });
    }

    // Update song
    const updatedSong = await Song.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('addedBy', 'username');

    res.json({
      success: true,
      message: 'Song updated successfully',
      data: {
        song: updatedSong
      }
    });
  } catch (error) {
    console.error('Update song error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid song ID format'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while updating song'
    });
  }
});

// @route   DELETE /api/songs/:id
// @desc    Delete a song
// @access  Private (only song owner or admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    // Check if user owns the song or is admin
    if (song.addedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this song'
      });
    }

    await Song.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Song deleted successfully'
    });
  } catch (error) {
    console.error('Delete song error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid song ID format'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while deleting song'
    });
  }
});

// @route   POST /api/songs/:id/stream
// @desc    Increment stream count for a song
// @access  Public
router.post('/:id/stream', async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(
      req.params.id,
      { $inc: { streamCount: 1 } },
      { new: true }
    ).populate('addedBy', 'username');
    
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    res.json({
      success: true,
      message: 'Stream count updated',
      data: {
        song: {
          _id: song._id,
          title: song.title,
          artist: song.artist,
          streamCount: song.streamCount
        }
      }
    });
  } catch (error) {
    console.error('Stream song error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid song ID format'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while updating stream count'
    });
  }
});

// @route   GET /api/songs/stats/overview
// @desc    Get songs statistics (admin only)
// @access  Private (Admin)
router.get('/stats/overview', [auth, adminAuth], async (req, res) => {
  try {
    const totalSongs = await Song.countDocuments();
    const genreStats = await Song.aggregate([
      { $group: { _id: '$genre', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    const topArtists = await Song.aggregate([
      { $group: { _id: '$artist', songCount: { $sum: 1 }, totalStreams: { $sum: '$streamCount' } } },
      { $sort: { songCount: -1 } },
      { $limit: 10 }
    ]);

    const recentSongs = await Song.find()
      .populate('addedBy', 'username')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        totalSongs,
        genreStats,
        topArtists,
        recentSongs
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching statistics'
    });
  }
});

module.exports = router;
