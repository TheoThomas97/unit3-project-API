const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Song title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  artist: {
    type: String,
    required: [true, 'Artist name is required'],
    trim: true,
    maxlength: [100, 'Artist name cannot exceed 100 characters']
  },
  album: {
    type: String,
    trim: true,
    maxlength: [100, 'Album name cannot exceed 100 characters']
  },
  genre: {
    type: String,
    required: [true, 'Genre is required'],
    enum: [
      'Pop', 'Rock', 'Hip-Hop', 'R&B', 'Country', 'Electronic', 
      'Jazz', 'Classical', 'Reggae', 'Blues', 'Folk', 'Indie', 
      'Alternative', 'Metal', 'Punk', 'Other'
    ]
  },
  duration: {
    type: Number, // Duration in seconds
    required: [true, 'Duration is required'],
    min: [1, 'Duration must be at least 1 second'],
    max: [7200, 'Duration cannot exceed 2 hours'] // 2 hours max
  },
  releaseYear: {
    type: Number,
    min: [1900, 'Release year cannot be before 1900'],
    max: [new Date().getFullYear() + 1, 'Release year cannot be in the future']
  },
  rating: {
    type: Number,
    min: [1, 'Rating must be between 1 and 5'],
    max: [5, 'Rating must be between 1 and 5'],
    default: null
  },
  lyrics: {
    type: String,
    maxlength: [5000, 'Lyrics cannot exceed 5000 characters']
  },
  streamCount: {
    type: Number,
    default: 0,
    min: [0, 'Stream count cannot be negative']
  },
  isExplicit: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [30, 'Each tag cannot exceed 30 characters']
  }],
  // Reference to the user who added this song
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for better search performance
songSchema.index({ title: 'text', artist: 'text', album: 'text' });
songSchema.index({ genre: 1 });
songSchema.index({ artist: 1 });
songSchema.index({ addedBy: 1 });

// Virtual for formatted duration
songSchema.virtual('formattedDuration').get(function() {
  const minutes = Math.floor(this.duration / 60);
  const seconds = this.duration % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
});

// Ensure virtual fields are serialized
songSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Song', songSchema);
