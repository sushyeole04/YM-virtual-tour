const Appointment = require('../models/Appointment');
const { AppError } = require('../middleware/errorHandler');

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Public
exports.createAppointment = async (req, res, next) => {
  try {
    const appointmentData = {
      visitorName: req.body.visitorName,
      email: req.body.email,
      phone: req.body.phone,
      preferredDate: req.body.preferredDate,
      preferredTime: req.body.preferredTime,
      tourType: req.body.tourType,
      numberOfVisitors: req.body.numberOfVisitors || 1,
      specialRequests: req.body.specialRequests
    };

    const appointment = await Appointment.create(appointmentData);

    res.status(201).json({
      success: true,
      message: 'Appointment request submitted successfully',
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private (Admin or own appointments)
exports.getAppointments = async (req, res, next) => {
  try {
    const { status, tourType, startDate, endDate, page = 1, limit = 10 } = req.query;
    
    // Build filter
    const filter = {};
    
    if (status) filter.status = status;
    if (tourType) filter.tourType = tourType;
    
    if (startDate || endDate) {
      filter.preferredDate = {};
      if (startDate) filter.preferredDate.$gte = new Date(startDate);
      if (endDate) filter.preferredDate.$lte = new Date(endDate);
    }
    
    // If not admin, only show user's own appointments
    if (req.user.role !== 'admin' && req.query.email) {
      filter.email = req.query.email;
    }

    const skip = (page - 1) * limit;
    
    const appointments = await Appointment.find(filter)
      .populate('confirmedBy', 'username email')
      .sort({ preferredDate: 1, createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await Appointment.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: {
        appointments,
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

// @desc    Get single appointment
// @route   GET /api/appointments/:id
// @access  Private
exports.getAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('confirmedBy', 'username email');
    
    if (!appointment) {
      return next(new AppError('Appointment not found', 404));
    }

    res.status(200).json({
      success: true,
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update appointment
// @route   PUT /api/appointments/:id
// @access  Private (Admin)
exports.updateAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) {
      return next(new AppError('Appointment not found', 404));
    }

    // Update allowed fields
    const allowedUpdates = ['status', 'notes', 'preferredDate', 'preferredTime'];
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        appointment[field] = req.body[field];
      }
    });

    // If confirming, add confirmation details
    if (req.body.status === 'confirmed' && appointment.status !== 'confirmed') {
      appointment.confirmedBy = req.user._id;
      appointment.confirmationDate = new Date();
    }

    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment updated successfully',
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete/Cancel appointment
// @route   DELETE /api/appointments/:id
// @access  Private
exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) {
      return next(new AppError('Appointment not found', 404));
    }

    // Instead of deleting, mark as cancelled
    appointment.status = 'cancelled';
    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get appointment statistics
// @route   GET /api/appointments/stats
// @access  Private (Admin)
exports.getAppointmentStats = async (req, res, next) => {
  try {
    const stats = await Appointment.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalAppointments = await Appointment.countDocuments();
    const upcomingAppointments = await Appointment.countDocuments({
      preferredDate: { $gte: new Date() },
      status: { $in: ['pending', 'confirmed'] }
    });

    res.status(200).json({
      success: true,
      data: {
        total: totalAppointments,
        upcoming: upcomingAppointments,
        byStatus: stats
      }
    });
  } catch (error) {
    next(error);
  }
};
