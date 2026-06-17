const mongoose = require('mongoose');

const tourAnalyticsSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    sessionId: {
        type: String,
        required: true,
        index: true
    },
    event: {
        type: String,
        required: true,
        enum: [
            'tour_started',
            'tour_exited',
            'location_visited',
            'location_changed',
            'chatbot_opened',
            'chatbot_interaction',
            'apply_button_clicked',
            'fullscreen_toggled',
            'auto_rotate_toggled'
        ]
    },
    data: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    locationId: {
        type: String,
        index: true
    },
    locationName: {
        type: String
    },
    duration: {
        type: Number, // in seconds
        default: 0
    },
    device: {
        type: String,
        enum: ['desktop', 'mobile', 'tablet', 'unknown'],
        default: 'unknown'
    },
    browser: {
        type: String
    },
    ipAddress: {
        type: String
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
}, {
    timestamps: true
});

// Indexes for efficient querying
tourAnalyticsSchema.index({ event: 1, timestamp: -1 });
tourAnalyticsSchema.index({ locationId: 1, timestamp: -1 });
tourAnalyticsSchema.index({ sessionId: 1, timestamp: -1 });

// Static method to get popular locations
tourAnalyticsSchema.statics.getPopularLocations = async function(limit = 10) {
    return this.aggregate([
        {
            $match: {
                event: 'location_visited',
                locationId: { $exists: true, $ne: null }
            }
        },
        {
            $group: {
                _id: '$locationId',
                locationName: { $first: '$locationName' },
                visitCount: { $sum: 1 },
                uniqueVisitors: { $addToSet: '$sessionId' }
            }
        },
        {
            $project: {
                locationId: '$_id',
                locationName: 1,
                visitCount: 1,
                uniqueVisitors: { $size: '$uniqueVisitors' }
            }
        },
        {
            $sort: { visitCount: -1 }
        },
        {
            $limit: limit
        }
    ]);
};

// Static method to get visitor stats
tourAnalyticsSchema.statics.getVisitorStats = async function(startDate, endDate) {
    const match = {
        event: 'tour_started'
    };
    
    if (startDate && endDate) {
        match.timestamp = {
            $gte: new Date(startDate),
            $lte: new Date(endDate)
        };
    }
    
    const stats = await this.aggregate([
        { $match: match },
        {
            $group: {
                _id: null,
                totalVisitors: { $sum: 1 },
                uniqueSessions: { $addToSet: '$sessionId' }
            }
        },
        {
            $project: {
                totalVisitors: 1,
                uniqueVisitors: { $size: '$uniqueSessions' }
            }
        }
    ]);
    
    return stats[0] || { totalVisitors: 0, uniqueVisitors: 0 };
};

// Static method to get average tour duration
tourAnalyticsSchema.statics.getAverageDuration = async function() {
    const durations = await this.aggregate([
        {
            $match: {
                event: 'tour_exited',
                duration: { $gt: 0 }
            }
        },
        {
            $group: {
                _id: null,
                avgDuration: { $avg: '$duration' },
                maxDuration: { $max: '$duration' },
                minDuration: { $min: '$duration' }
            }
        }
    ]);
    
    return durations[0] || { avgDuration: 0, maxDuration: 0, minDuration: 0 };
};

// Static method to get apply button clicks
tourAnalyticsSchema.statics.getApplyButtonClicks = async function(startDate, endDate) {
    const match = {
        event: 'apply_button_clicked'
    };
    
    if (startDate && endDate) {
        match.timestamp = {
            $gte: new Date(startDate),
            $lte: new Date(endDate)
        };
    }
    
    return this.countDocuments(match);
};

// Static method to get daily visitor trends
tourAnalyticsSchema.statics.getDailyTrends = async function(days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    return this.aggregate([
        {
            $match: {
                event: 'tour_started',
                timestamp: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: {
                    $dateToString: { format: '%Y-%m-%d', date: '$timestamp' }
                },
                visitors: { $sum: 1 },
                uniqueSessions: { $addToSet: '$sessionId' }
            }
        },
        {
            $project: {
                date: '$_id',
                visitors: 1,
                uniqueVisitors: { $size: '$uniqueSessions' }
            }
        },
        {
            $sort: { date: 1 }
        }
    ]);
};

module.exports = mongoose.model('TourAnalytics', tourAnalyticsSchema);
