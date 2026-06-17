const mongoose = require('mongoose');

const tourProgressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    currentLocation: {
        type: String,
        default: 'main-building'
    },
    visitedLocations: [{
        locationId: String,
        locationName: String,
        visitCount: {
            type: Number,
            default: 1
        },
        lastVisited: {
            type: Date,
            default: Date.now
        }
    }],
    bookmarkedLocations: [{
        locationId: String,
        locationName: String,
        bookmarkedAt: {
            type: Date,
            default: Date.now
        }
    }],
    totalVisits: {
        type: Number,
        default: 0
    },
    totalDuration: {
        type: Number, // in seconds
        default: 0
    },
    lastVisit: {
        type: Date,
        default: Date.now
    },
    completionPercentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    }
}, {
    timestamps: true
});

// Method to add visited location
tourProgressSchema.methods.addVisitedLocation = function(locationId, locationName) {
    const existingLocation = this.visitedLocations.find(
        loc => loc.locationId === locationId
    );
    
    if (existingLocation) {
        existingLocation.visitCount += 1;
        existingLocation.lastVisited = new Date();
    } else {
        this.visitedLocations.push({
            locationId,
            locationName,
            visitCount: 1,
            lastVisited: new Date()
        });
    }
    
    this.updateCompletionPercentage();
    return this.save();
};

// Method to bookmark location
tourProgressSchema.methods.bookmarkLocation = function(locationId, locationName) {
    const exists = this.bookmarkedLocations.some(
        loc => loc.locationId === locationId
    );
    
    if (!exists) {
        this.bookmarkedLocations.push({
            locationId,
            locationName,
            bookmarkedAt: new Date()
        });
        return this.save();
    }
    
    return Promise.resolve(this);
};

// Method to remove bookmark
tourProgressSchema.methods.removeBookmark = function(locationId) {
    this.bookmarkedLocations = this.bookmarkedLocations.filter(
        loc => loc.locationId !== locationId
    );
    return this.save();
};

// Method to update completion percentage
tourProgressSchema.methods.updateCompletionPercentage = function() {
    const totalLocations = 8; // Update based on actual number of locations
    const visitedCount = this.visitedLocations.length;
    this.completionPercentage = Math.round((visitedCount / totalLocations) * 100);
};

// Static method to get user progress
tourProgressSchema.statics.getUserProgress = async function(userId) {
    let progress = await this.findOne({ userId });
    
    if (!progress) {
        progress = await this.create({ userId });
    }
    
    return progress;
};

module.exports = mongoose.model('TourProgress', tourProgressSchema);
