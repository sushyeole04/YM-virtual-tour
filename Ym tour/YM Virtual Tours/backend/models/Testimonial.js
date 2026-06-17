const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  program: {
    type: String,
    required: [true, 'Program is required'],
    trim: true,
    maxlength: [150, 'Program name cannot exceed 150 characters']
  },
  graduationYear: {
    type: Number,
    required: [true, 'Graduation year is required'],
    min: [1900, 'Invalid graduation year'],
    max: [2100, 'Invalid graduation year']
  },
  content: {
    type: String,
    required: [true, 'Testimonial content is required'],
    maxlength: [1000, 'Testimonial cannot exceed 1000 characters']
  },
  avatar: {
    type: String,
    default: '/images/default-avatar.jpg'
  },
  rating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5'],
    default: 5
  },
  position: {
    type: String,
    trim: true,
    maxlength: [100, 'Position cannot exceed 100 characters']
  },
  company: {
    type: String,
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvalDate: {
    type: Date
  },
  featured: {
    type: Boolean,
    default: false
  },
  displayOrder: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for efficient queries
testimonialSchema.index({ isApproved: 1, featured: -1, displayOrder: 1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
