const Testimonial = require('../models/Testimonial');
const { AppError } = require('../middleware/errorHandler');

// @desc    Get all testimonials
// @route   GET /api/testimonials
// @access  Private (Admin)
exports.getAllTestimonials = async (req, res, next) => {
  try {
    const { isApproved, featured, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (isApproved !== undefined) filter.isApproved = isApproved === 'true';
    if (featured !== undefined) filter.featured = featured === 'true';

    const skip = (page - 1) * limit;
    
    const testimonials = await Testimonial.find(filter)
      .populate('approvedBy', 'username')
      .sort({ displayOrder: 1, createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await Testimonial.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: {
        testimonials,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get approved testimonials
// @route   GET /api/public/testimonials
// @access  Public
exports.getApprovedTestimonials = async (req, res, next) => {
  try {
    const { featured, limit = 6 } = req.query;
    
    const filter = { isApproved: true };
    if (featured !== undefined) filter.featured = featured === 'true';

    const testimonials = await Testimonial.find(filter)
      .select('-approvedBy')
      .sort({ featured: -1, displayOrder: 1, createdAt: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      data: { testimonials }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single testimonial
// @route   GET /api/testimonials/:id
// @access  Private
exports.getTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id)
      .populate('approvedBy', 'username email');
    
    if (!testimonial) {
      return next(new AppError('Testimonial not found', 404));
    }

    res.status(200).json({
      success: true,
      data: { testimonial }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new testimonial
// @route   POST /api/testimonials
// @access  Private (Admin)
exports.createTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Testimonial created successfully',
      data: { testimonial }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update testimonial
// @route   PUT /api/testimonials/:id
// @access  Private (Admin)
exports.updateTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return next(new AppError('Testimonial not found', 404));
    }

    // If approving for the first time
    if (req.body.isApproved && !testimonial.isApproved) {
      req.body.approvedBy = req.user._id;
      req.body.approvalDate = new Date();
    }

    Object.assign(testimonial, req.body);
    await testimonial.save();

    res.status(200).json({
      success: true,
      message: 'Testimonial updated successfully',
      data: { testimonial }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
// @access  Private (Admin)
exports.deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return next(new AppError('Testimonial not found', 404));
    }

    await testimonial.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Testimonial deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve/Reject testimonial
// @route   PATCH /api/testimonials/:id/approve
// @access  Private (Admin)
exports.approveTestimonial = async (req, res, next) => {
  try {
    const { isApproved } = req.body;
    
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return next(new AppError('Testimonial not found', 404));
    }

    testimonial.isApproved = isApproved;
    if (isApproved) {
      testimonial.approvedBy = req.user._id;
      testimonial.approvalDate = new Date();
    }

    await testimonial.save();

    res.status(200).json({
      success: true,
      message: `Testimonial ${isApproved ? 'approved' : 'rejected'} successfully`,
      data: { testimonial }
    });
  } catch (error) {
    next(error);
  }
};
