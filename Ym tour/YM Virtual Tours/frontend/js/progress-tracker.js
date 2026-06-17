/**
 * Progress Tracking & Badges System
 * YM College Virtual Tour
 */

class ProgressTracker {
    constructor() {
        this.storageKey = 'tour_progress';
        this.badgesKey = 'earned_badges';
        this.init();
    }

    init() {
        // Initialize progress data
        if (!localStorage.getItem(this.storageKey)) {
            const initialProgress = {
                toursCompleted: [],
                totalTimeSpent: 0,
                lastVisit: new Date().toISOString(),
                visitCount: 0,
                bookmarks: [],
                blogsRead: []
            };
            localStorage.setItem(this.storageKey, JSON.stringify(initialProgress));
        }

        // Initialize badges
        if (!localStorage.getItem(this.badgesKey)) {
            localStorage.setItem(this.badgesKey, JSON.stringify([]));
        }
    }

    // Mark tour as completed
    completeTour(tourId, tourName, timeSpent) {
        const progress = this.getProgress();
        
        if (!progress.toursCompleted.find(t => t.id === tourId)) {
            progress.toursCompleted.push({
                id: tourId,
                name: tourName,
                completedAt: new Date().toISOString(),
                timeSpent: timeSpent
            });
            
            progress.totalTimeSpent += timeSpent;
            progress.visitCount++;
            
            this.saveProgress(progress);
            this.checkBadges();
            
            // Show completion notification
            this.showCompletionNotification(tourName);
        }
    }

    // Get progress data
    getProgress() {
        return JSON.parse(localStorage.getItem(this.storageKey));
    }

    // Save progress
    saveProgress(progress) {
        localStorage.setItem(this.storageKey, JSON.stringify(progress));
    }

    // Get completion percentage
    getCompletionPercentage() {
        const progress = this.getProgress();
        const totalTours = 8; // Update based on your tours
        return Math.round((progress.toursCompleted.length / totalTours) * 100);
    }

    // Check and award badges
    checkBadges() {
        const progress = this.getProgress();
        const badges = this.getEarnedBadges();
        const newBadges = [];

        // Define badge criteria
        const badgeDefinitions = [
            {
                id: 'first_tour',
                name: 'First Steps',
                description: 'Complete your first tour',
                icon: '🎯',
                criteria: () => progress.toursCompleted.length >= 1
            },
            {
                id: 'explorer',
                name: 'Explorer',
                description: 'Complete 3 tours',
                icon: '🗺️',
                criteria: () => progress.toursCompleted.length >= 3
            },
            {
                id: 'campus_expert',
                name: 'Campus Expert',
                description: 'Complete all 8 tours',
                icon: '🏆',
                criteria: () => progress.toursCompleted.length >= 8
            },
            {
                id: 'bookworm',
                name: 'Bookworm',
                description: 'Visit the library',
                icon: '📚',
                criteria: () => progress.toursCompleted.some(t => t.name.toLowerCase().includes('library'))
            },
            {
                id: 'scientist',
                name: 'Scientist',
                description: 'Visit all science labs',
                icon: '🔬',
                criteria: () => {
                    const labs = progress.toursCompleted.filter(t => 
                        t.name.toLowerCase().includes('lab') || 
                        t.name.toLowerCase().includes('laboratory')
                    );
                    return labs.length >= 3;
                }
            },
            {
                id: 'dedicated',
                name: 'Dedicated Explorer',
                description: 'Spend 30+ minutes exploring',
                icon: '⏱️',
                criteria: () => progress.totalTimeSpent >= 1800 // 30 minutes in seconds
            },
            {
                id: 'social',
                name: 'Social Butterfly',
                description: 'Read 5 blogs',
                icon: '🦋',
                criteria: () => progress.blogsRead.length >= 5
            },
            {
                id: 'regular',
                name: 'Regular Visitor',
                description: 'Visit 5 times',
                icon: '🌟',
                criteria: () => progress.visitCount >= 5
            }
        ];

        // Check each badge
        badgeDefinitions.forEach(badge => {
            const alreadyEarned = badges.find(b => b.id === badge.id);
            if (!alreadyEarned && badge.criteria()) {
                newBadges.push({
                    ...badge,
                    earnedAt: new Date().toISOString()
                });
                badges.push({
                    ...badge,
                    earnedAt: new Date().toISOString()
                });
            }
        });

        // Save updated badges
        if (newBadges.length > 0) {
            localStorage.setItem(this.badgesKey, JSON.stringify(badges));
            this.showBadgeNotification(newBadges);
        }
    }

    // Get earned badges
    getEarnedBadges() {
        return JSON.parse(localStorage.getItem(this.badgesKey));
    }

    // Show completion notification
    showCompletionNotification(tourName) {
        const notification = document.createElement('div');
        notification.className = 'tour-completion-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <div>
                    <h4>Tour Completed!</h4>
                    <p>${tourName}</p>
                </div>
            </div>
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Show badge notification
    showBadgeNotification(badges) {
        badges.forEach((badge, index) => {
            setTimeout(() => {
                const notification = document.createElement('div');
                notification.className = 'badge-notification';
                notification.innerHTML = `
                    <div class="badge-content">
                        <div class="badge-icon">${badge.icon}</div>
                        <div class="badge-info">
                            <h4>Badge Earned!</h4>
                            <p><strong>${badge.name}</strong></p>
                            <p class="badge-desc">${badge.description}</p>
                        </div>
                    </div>
                `;
                document.body.appendChild(notification);

                setTimeout(() => {
                    notification.classList.add('show');
                }, 100);

                setTimeout(() => {
                    notification.classList.remove('show');
                    setTimeout(() => notification.remove(), 300);
                }, 4000);
            }, index * 500);
        });
    }

    // Add bookmark
    addBookmark(tourId, tourName) {
        const progress = this.getProgress();
        if (!progress.bookmarks.find(b => b.id === tourId)) {
            progress.bookmarks.push({
                id: tourId,
                name: tourName,
                addedAt: new Date().toISOString()
            });
            this.saveProgress(progress);
            return true;
        }
        return false;
    }

    // Remove bookmark
    removeBookmark(tourId) {
        const progress = this.getProgress();
        progress.bookmarks = progress.bookmarks.filter(b => b.id !== tourId);
        this.saveProgress(progress);
    }

    // Mark blog as read
    markBlogRead(blogId, blogTitle) {
        const progress = this.getProgress();
        if (!progress.blogsRead.find(b => b.id === blogId)) {
            progress.blogsRead.push({
                id: blogId,
                title: blogTitle,
                readAt: new Date().toISOString()
            });
            this.saveProgress(progress);
            this.checkBadges();
        }
    }

    // Get stats for dashboard
    getStats() {
        const progress = this.getProgress();
        const badges = this.getEarnedBadges();
        
        return {
            toursCompleted: progress.toursCompleted.length,
            totalTours: 8,
            completionPercentage: this.getCompletionPercentage(),
            totalTimeSpent: this.formatTime(progress.totalTimeSpent),
            badgesEarned: badges.length,
            totalBadges: 8,
            bookmarks: progress.bookmarks.length,
            blogsRead: progress.blogsRead.length,
            visitCount: progress.visitCount
        };
    }

    // Format time
    formatTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        }
        return `${minutes}m`;
    }

    // Generate completion certificate
    generateCertificate() {
        const progress = this.getProgress();
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        
        if (progress.toursCompleted.length >= 8) {
            return {
                name: userData.name || 'Student',
                completionDate: new Date().toLocaleDateString(),
                toursCompleted: progress.toursCompleted.length,
                totalTime: this.formatTime(progress.totalTimeSpent),
                badgesEarned: this.getEarnedBadges().length
            };
        }
        return null;
    }
}

// Initialize progress tracker
const progressTracker = new ProgressTracker();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProgressTracker;
}
