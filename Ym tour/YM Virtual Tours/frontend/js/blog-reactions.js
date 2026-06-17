/**
 * Blog Reactions & Comments System
 * YM College Virtual Tour
 */

class BlogReactions {
    constructor() {
        this.reactionsKey = 'blog_reactions';
        this.commentsKey = 'blog_comments';
        this.init();
    }

    init() {
        // Initialize reactions storage
        if (!localStorage.getItem(this.reactionsKey)) {
            localStorage.setItem(this.reactionsKey, JSON.stringify({}));
        }

        // Initialize comments storage
        if (!localStorage.getItem(this.commentsKey)) {
            localStorage.setItem(this.commentsKey, JSON.stringify({}));
        }
    }

    // Get all reactions for a blog
    getReactions(blogId) {
        const reactions = JSON.parse(localStorage.getItem(this.reactionsKey));
        return reactions[blogId] || {
            like: 0,
            love: 0,
            wow: 0,
            laugh: 0,
            userReaction: null
        };
    }

    // Add or update reaction
    addReaction(blogId, reactionType) {
        const reactions = JSON.parse(localStorage.getItem(this.reactionsKey));
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        const userId = userData.email || 'anonymous';

        if (!reactions[blogId]) {
            reactions[blogId] = {
                like: 0,
                love: 0,
                wow: 0,
                laugh: 0,
                users: {}
            };
        }

        // Remove previous reaction if exists
        const previousReaction = reactions[blogId].users[userId];
        if (previousReaction) {
            reactions[blogId][previousReaction]--;
        }

        // Add new reaction
        if (previousReaction === reactionType) {
            // Remove reaction if clicking same one
            delete reactions[blogId].users[userId];
        } else {
            reactions[blogId][reactionType]++;
            reactions[blogId].users[userId] = reactionType;
        }

        localStorage.setItem(this.reactionsKey, JSON.stringify(reactions));
        return this.getReactions(blogId);
    }

    // Get user's reaction for a blog
    getUserReaction(blogId) {
        const reactions = JSON.parse(localStorage.getItem(this.reactionsKey));
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        const userId = userData.email || 'anonymous';

        if (reactions[blogId] && reactions[blogId].users) {
            return reactions[blogId].users[userId] || null;
        }
        return null;
    }

    // Get all comments for a blog
    getComments(blogId) {
        const comments = JSON.parse(localStorage.getItem(this.commentsKey));
        return comments[blogId] || [];
    }

    // Add comment
    addComment(blogId, commentText) {
        const comments = JSON.parse(localStorage.getItem(this.commentsKey));
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');

        if (!comments[blogId]) {
            comments[blogId] = [];
        }

        const comment = {
            id: Date.now(),
            text: commentText,
            author: userData.name || 'Anonymous',
            authorEmail: userData.email || 'anonymous',
            timestamp: new Date().toISOString(),
            likes: 0,
            replies: []
        };

        comments[blogId].push(comment);
        localStorage.setItem(this.commentsKey, JSON.stringify(comments));

        return comment;
    }

    // Add reply to comment
    addReply(blogId, commentId, replyText) {
        const comments = JSON.parse(localStorage.getItem(this.commentsKey));
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');

        if (comments[blogId]) {
            const comment = comments[blogId].find(c => c.id === commentId);
            if (comment) {
                const reply = {
                    id: Date.now(),
                    text: replyText,
                    author: userData.name || 'Anonymous',
                    authorEmail: userData.email || 'anonymous',
                    timestamp: new Date().toISOString()
                };
                comment.replies.push(reply);
                localStorage.setItem(this.commentsKey, JSON.stringify(comments));
                return reply;
            }
        }
        return null;
    }

    // Like comment
    likeComment(blogId, commentId) {
        const comments = JSON.parse(localStorage.getItem(this.commentsKey));
        
        if (comments[blogId]) {
            const comment = comments[blogId].find(c => c.id === commentId);
            if (comment) {
                comment.likes = (comment.likes || 0) + 1;
                localStorage.setItem(this.commentsKey, JSON.stringify(comments));
                return comment.likes;
            }
        }
        return 0;
    }

    // Delete comment (only by author)
    deleteComment(blogId, commentId) {
        const comments = JSON.parse(localStorage.getItem(this.commentsKey));
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');

        if (comments[blogId]) {
            const commentIndex = comments[blogId].findIndex(c => c.id === commentId);
            if (commentIndex !== -1) {
                const comment = comments[blogId][commentIndex];
                // Check if user is the author
                if (comment.authorEmail === userData.email) {
                    comments[blogId].splice(commentIndex, 1);
                    localStorage.setItem(this.commentsKey, JSON.stringify(comments));
                    return true;
                }
            }
        }
        return false;
    }

    // Format timestamp
    formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = Math.floor((now - date) / 1000); // seconds

        if (diff < 60) return 'Just now';
        if (diff < 3600) return Math.floor(diff / 60) + ' minutes ago';
        if (diff < 86400) return Math.floor(diff / 3600) + ' hours ago';
        if (diff < 604800) return Math.floor(diff / 86400) + ' days ago';
        return date.toLocaleDateString();
    }

    // Render reactions UI
    renderReactions(blogId, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const reactions = this.getReactions(blogId);
        const userReaction = this.getUserReaction(blogId);

        const reactionTypes = [
            { type: 'like', emoji: '👍', label: 'Like' },
            { type: 'love', emoji: '❤️', label: 'Love' },
            { type: 'wow', emoji: '😮', label: 'Wow' },
            { type: 'laugh', emoji: '😂', label: 'Haha' }
        ];

        container.innerHTML = `
            <div class="reactions-container">
                <div class="reactions-buttons">
                    ${reactionTypes.map(r => `
                        <button class="reaction-btn ${userReaction === r.type ? 'active' : ''}" 
                                onclick="blogReactions.addReaction('${blogId}', '${r.type}'); blogReactions.renderReactions('${blogId}', '${containerId}')">
                            <span class="reaction-emoji">${r.emoji}</span>
                            <span class="reaction-count">${reactions[r.type] || 0}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // Render comments UI
    renderComments(blogId, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const comments = this.getComments(blogId);
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');

        container.innerHTML = `
            <div class="comments-section">
                <h3 class="comments-title">💬 Comments (${comments.length})</h3>
                
                <div class="comment-form">
                    <textarea id="commentInput-${blogId}" placeholder="Write a comment..." rows="3"></textarea>
                    <button class="btn-post-comment" onclick="blogReactions.postComment('${blogId}', '${containerId}')">
                        <i class="fas fa-paper-plane"></i> Post Comment
                    </button>
                </div>

                <div class="comments-list">
                    ${comments.map(comment => `
                        <div class="comment-item" data-comment-id="${comment.id}">
                            <div class="comment-avatar">${comment.author.charAt(0).toUpperCase()}</div>
                            <div class="comment-content">
                                <div class="comment-header">
                                    <span class="comment-author">${comment.author}</span>
                                    <span class="comment-time">${this.formatTime(comment.timestamp)}</span>
                                </div>
                                <div class="comment-text">${comment.text}</div>
                                <div class="comment-actions">
                                    <button class="comment-action-btn" onclick="blogReactions.likeComment('${blogId}', ${comment.id}); blogReactions.renderComments('${blogId}', '${containerId}')">
                                        <i class="fas fa-thumbs-up"></i> ${comment.likes || 0}
                                    </button>
                                    <button class="comment-action-btn" onclick="blogReactions.showReplyBox(${comment.id})">
                                        <i class="fas fa-reply"></i> Reply
                                    </button>
                                    ${comment.authorEmail === userData.email ? `
                                        <button class="comment-action-btn delete" onclick="blogReactions.deleteComment('${blogId}', ${comment.id}); blogReactions.renderComments('${blogId}', '${containerId}')">
                                            <i class="fas fa-trash"></i> Delete
                                        </button>
                                    ` : ''}
                                </div>
                                
                                <div class="reply-box" id="replyBox-${comment.id}" style="display: none;">
                                    <textarea id="replyInput-${comment.id}" placeholder="Write a reply..." rows="2"></textarea>
                                    <button class="btn-post-reply" onclick="blogReactions.postReply('${blogId}', ${comment.id}, '${containerId}')">
                                        Post Reply
                                    </button>
                                </div>

                                ${comment.replies && comment.replies.length > 0 ? `
                                    <div class="replies-list">
                                        ${comment.replies.map(reply => `
                                            <div class="reply-item">
                                                <div class="comment-avatar small">${reply.author.charAt(0).toUpperCase()}</div>
                                                <div class="reply-content">
                                                    <div class="comment-header">
                                                        <span class="comment-author">${reply.author}</span>
                                                        <span class="comment-time">${this.formatTime(reply.timestamp)}</span>
                                                    </div>
                                                    <div class="comment-text">${reply.text}</div>
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // Post comment
    postComment(blogId, containerId) {
        const input = document.getElementById(`commentInput-${blogId}`);
        const text = input.value.trim();

        if (text) {
            this.addComment(blogId, text);
            this.renderComments(blogId, containerId);
            
            // Show success notification
            this.showNotification('Comment posted!', 'success');
        }
    }

    // Show reply box
    showReplyBox(commentId) {
        const replyBox = document.getElementById(`replyBox-${commentId}`);
        if (replyBox) {
            replyBox.style.display = replyBox.style.display === 'none' ? 'block' : 'none';
        }
    }

    // Post reply
    postReply(blogId, commentId, containerId) {
        const input = document.getElementById(`replyInput-${commentId}`);
        const text = input.value.trim();

        if (text) {
            this.addReply(blogId, commentId, text);
            this.renderComments(blogId, containerId);
            
            // Show success notification
            this.showNotification('Reply posted!', 'success');
        }
    }

    // Show notification
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// Initialize
const blogReactions = new BlogReactions();

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BlogReactions;
}
