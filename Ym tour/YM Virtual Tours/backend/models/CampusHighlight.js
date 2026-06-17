const mongoose = require('mongoose');

const campusHighlightSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [150, 'Title cannot exceed 150 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    caption: {
      type: String,
      maxlength: [200, 'Caption cannot exceed 200 characters']
    },
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  location: {
    name: {
      type: String,
      trim: true
    },
    building: {
      type: String,
      trim: true
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'academic-facilities',
      'residential-halls',
      'sports-facilities',
      'libraries',
      'laboratories',
      'auditoriums',
      'cafeterias',
      'recreational-areas',
      'other'
    ]
  },
  features: [{
    type: String,
    trim: true
  }],
  capacity: {
    type: Number,
    min: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  displayOrder: {
    type: Number,
    default: 0
  },
  virtualTourUrl: {
    type: String,
    trim: true
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for filtering and sorting
campusHighlightSchema.index({ category: 1, isActive: 1, displayOrder: 1 });

// Virtual for primary image
campusHighlightSchema.virtual('primaryImage').get(function() {
  const primary = this.images.find(img => img.isPrimary);
  return primary ? primary.url : (this.images.length > 0 ? this.images[0].url : '/images/default-highlight.jpg');
});

module.exports = mongoose.model('CampusHighlight', campusHighlightSchema);
