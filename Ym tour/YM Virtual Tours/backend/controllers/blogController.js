const Blog = require('../models/Blog');
const { AppError } = require('../middleware/errorHandler');

// @desc    Get all blogs (with filters)
// @route   GET /api/blogs
// @access  Private (Admin)
exports.getAllBlogs = async (req, res, next) => {
  try {
    const { category, tags, search, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    
    if (category) filter.category = category;
    if (tags) filter.tags = { $in: tags.split(',') };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    
    const blogs = await Blog.find(filter)
      .populate('author', 'username email')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await Blog.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: {
        blogs,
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

// @desc    Get published blogs
// @route   GET /api/public/blogs
// @access  Public
exports.getPublishedBlogs = async (req, res, next) => {
  try {
    const { category, tags, search, page = 1, limit = 9 } = req.query;
    
    const filter = { isPublished: true };
    
    if (category) filter.category = category;
    if (tags) filter.tags = { $in: tags.split(',') };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    
    const blogs = await Blog.find(filter)
      .populate('author', 'username')
      .select('-content')
      .sort({ publishDate: -1 })
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await Blog.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: {
        blogs,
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

// @desc    Get single blog by ID or slug
// @route   GET /api/blogs/:identifier
// @access  Public
exports.getBlog = async (req, res, next) => {
  try {
    const { identifier } = req.params;
    
    let blog;
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      blog = await Blog.findById(identifier).populate('author', 'username email');
    } else {
      blog = await Blog.findOne({ slug: identifier }).populate('author', 'username email');
    }
    
    if (!blog) {
      return next(new AppError('Blog not found', 404));
    }

    // Increment views
    blog.views += 1;
    await blog.save();

    res.status(200).json({
      success: true,
      data: { blog }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new blog
// @route   POST /api/blogs
// @access  Private (Admin)
exports.createBlog = async (req, res, next) => {
  try {
    const blogData = {
      ...req.body,
      author: req.user._id
    };

    if (req.body.isPublished && !req.body.publishDate) {
      blogData.publishDate = new Date();
    }

    const blog = await Blog.create(blogData);

    res.status(201).json({
      success: true,
      message: 'Blog created successfully',
      data: { blog }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private (Admin)
exports.updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return next(new AppError('Blog not found', 404));
    }

    // If publishing for the first time, set publish date
    if (req.body.isPublished && !blog.isPublished) {
      req.body.publishDate = new Date();
    }

    Object.assign(blog, req.body);
    await blog.save();

    res.status(200).json({
      success: true,
      message: 'Blog updated successfully',
      data: { blog }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private (Admin)
exports.deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return next(new AppError('Blog not found', 404));
    }

    await blog.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
