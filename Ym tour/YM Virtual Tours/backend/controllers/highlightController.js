const CampusHighlight = require('../models/CampusHighlight');
const { AppError } = require('../middleware/errorHandler');

// @desc    Get all campus highlights
// @route   GET /api/highlights
// @access  Private (Admin)
exports.getAllHighlights = async (req, res, next) => {
  try {
    const { category, isActive, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (category) filter.category = category;
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const skip = (page - 1) * limit;
    
    const highlights = await CampusHighlight.find(filter)
      .populate('addedBy', 'username')
      .sort({ displayOrder: 1, createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await CampusHighlight.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: {
        highlights,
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

// @desc    Get active campus highlights
// @route   GET /api/public/highlights
// @access  Public
exports.getActiveHighlights = async (req, res, next) => {
  try {
    const { category, limit = 12 } = req.query;
    
    const filter = { isActive: true };
    if (category) filter.category = category;

    const highlights = await CampusHighlight.find(filter)
      .select('-addedBy')
      .sort({ displayOrder: 1, createdAt: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      data: { highlights }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single highlight
// @route   GET /api/highlights/:id
// @access  Public
exports.getHighlight = async (req, res, next) => {
  try {
    const highlight = await CampusHighlight.findById(req.params.id)
      .populate('addedBy', 'username email');
    
    if (!highlight) {
      return next(new AppError('Campus highlight not found', 404));
    }

    res.status(200).json({
      success: true,
      data: { highlight }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new highlight
// @route   POST /api/highlights
// @access  Private (Admin)
exports.createHighlight = async (req, res, next) => {
  try {
    const highlightData = {
      ...req.body,
      addedBy: req.user._id
    };

    const highlight = await CampusHighlight.create(highlightData);

    res.status(201).json({
      success: true,
      message: 'Campus highlight created successfully',
      data: { highlight }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update highlight
// @route   PUT /api/highlights/:id
// @access  Private (Admin)
exports.updateHighlight = async (req, res, next) => {
  try {
    const highlight = await CampusHighlight.findById(req.params.id);
    
    if (!highlight) {
      return next(new AppError('Campus highlight not found', 404));
    }

    Object.assign(highlight, req.body);
    await highlight.save();

    res.status(200).json({
      success: true,
      message: 'Campus highlight updated successfully',
      data: { highlight }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete highlight
// @route   DELETE /api/highlights/:id
// @access  Private (Admin)
exports.deleteHighlight = async (req, res, next) => {
  try {
    const highlight = await CampusHighlight.findById(req.params.id);
    
    if (!highlight) {
      return next(new AppError('Campus highlight not found', 404));
    }

    await highlight.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Campus highlight deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get highlights by category
// @route   GET /api/public/highlights/category/:category
// @access  Public
exports.getHighlightsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    
    const highlights = await CampusHighlight.find({
      category,
      isActive: true
    })
      .select('-addedBy')
      .sort({ displayOrder: 1 });

    res.status(200).json({
      success: true,
      data: { highlights }
    });
  } catch (error) {
    next(error);
  }
};
