const mongoose = require('mongoose');

const chatbotInteractionSchema = new mongoose.Schema({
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
    query: {
        type: String,
        required: true
    },
    response: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: [
            'courses',
            'admission',
            'facilities',
            'contact',
            'fees',
            'scholarship',
            'placements',
            'hostel',
            'library',
            'sports',
            'events',
            'location',
            'navigation',
            'general',
            'unknown'
        ],
        default: 'unknown'
    },
    wasHelpful: {
        type: Boolean,
        default: null
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
}, {
    timestamps: true
});

// Indexes
chatbotInteractionSchema.index({ category: 1, timestamp: -1 });
chatbotInteractionSchema.index({ sessionId: 1, timestamp: -1 });

// Static method to get popular queries
chatbotInteractionSchema.statics.getPopularQueries = async function(limit = 10) {
    return this.aggregate([
        {
            $group: {
                _id: '$query',
                count: { $sum: 1 },
                category: { $first: '$category' }
            }
        },
        {
            $sort: { count: -1 }
        },
        {
            $limit: limit
        }
    ]);
};

// Static method to get category distribution
chatbotInteractionSchema.statics.getCategoryDistribution = async function() {
    return this.aggregate([
        {
            $group: {
                _id: '$category',
                count: { $sum: 1 }
            }
        },
        {
            $sort: { count: -1 }
        }
    ]);
};

// Static method to get helpfulness rating
chatbotInteractionSchema.statics.getHelpfulnessRating = async function() {
    const stats = await this.aggregate([
        {
            $match: {
                wasHelpful: { $ne: null }
            }
        },
        {
            $group: {
                _id: null,
                total: { $sum: 1 },
                helpful: {
                    $sum: { $cond: ['$wasHelpful', 1, 0] }
                }
            }
        },
        {
            $project: {
                total: 1,
                helpful: 1,
                percentage: {
                    $multiply: [
                        { $divide: ['$helpful', '$total'] },
                        100
                    ]
                }
            }
        }
    ]);
    
    return stats[0] || { total: 0, helpful: 0, percentage: 0 };
};

module.exports = mongoose.model('ChatbotInteraction', chatbotInteractionSchema);
