-- ================================================
-- BLOG MANAGEMENT SYSTEM - DATABASE SCHEMA
-- YM College Virtual Tour
-- ================================================

USE ym_college_auth;

-- ================================================
-- BLOGS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    excerpt TEXT,
    content LONGTEXT NOT NULL,
    tags VARCHAR(255),
    author_id INT NOT NULL,
    author_type ENUM('student', 'teacher') NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    reviewed_by INT NULL,
    reviewed_at TIMESTAMP NULL,
    rejection_reason TEXT NULL,
    views INT DEFAULT 0,
    likes INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_author (author_id, author_type),
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- BLOG COMMENTS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS blog_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    blog_id INT NOT NULL,
    user_id INT NOT NULL,
    user_type ENUM('student', 'teacher', 'admin') NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (blog_id) REFERENCES blogs(id) ON DELETE CASCADE,
    INDEX idx_blog (blog_id),
    INDEX idx_user (user_id, user_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- BLOG LIKES TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS blog_likes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    blog_id INT NOT NULL,
    user_id INT NOT NULL,
    user_type ENUM('student', 'teacher', 'admin') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (blog_id) REFERENCES blogs(id) ON DELETE CASCADE,
    UNIQUE KEY unique_like (blog_id, user_id, user_type),
    INDEX idx_blog (blog_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- SAMPLE BLOG DATA
-- ================================================
INSERT INTO blogs (title, category, excerpt, content, tags, author_id, author_type, status) VALUES
('My Experience at YM College', 'student-experience', 'Starting my journey at YM College has been an incredible experience.', 'Starting my journey at YM College has been an incredible experience. The campus facilities and faculty support have exceeded my expectations. The virtual tour helped me make an informed decision about joining this institution.', 'campus,experience,facilities', 1, 'student', 'pending'),
('Virtual Tour: A Game Changer', 'campus-life', 'The virtual tour feature helped me explore the campus before admission.', 'The virtual tour feature helped me explore the campus before admission. It''s amazing how technology has made it possible to visit every corner of the campus from home. This feature should be available in all colleges.', 'virtual-tour,technology,innovation', 2, 'student', 'pending'),
('Library Facilities Review', 'facilities', 'The library at YM College is well-equipped with thousands of books.', 'The library at YM College is well-equipped with thousands of books and digital resources. The reading environment is peaceful and conducive to learning. The librarians are very helpful and always ready to assist students.', 'library,facilities,resources', 3, 'student', 'pending'),
('Tips for New Students', 'tips-advice', 'As a senior student, I want to share some valuable tips.', 'As a senior student, I want to share some valuable tips for newcomers. First, make use of the virtual tour to familiarize yourself with the campus. Second, join clubs and societies. Third, maintain a good relationship with faculty members.', 'tips,advice,students', 1, 'student', 'approved'),
('Understanding Data Structures', 'academics', 'Data structures are fundamental to computer science.', 'Data structures are fundamental to computer science. In this blog, I will explain the importance of understanding different data structures and how they apply to real-world problems. We will cover arrays, linked lists, trees, and graphs.', 'computer-science,data-structures,education', 1, 'teacher', 'approved');

-- ================================================
-- VIEWS FOR BLOG STATISTICS
-- ================================================
CREATE OR REPLACE VIEW blog_statistics AS
SELECT 
    b.id,
    b.title,
    b.author_id,
    b.author_type,
    b.status,
    b.views,
    b.likes,
    COUNT(DISTINCT bc.id) as comment_count,
    b.created_at
FROM blogs b
LEFT JOIN blog_comments bc ON b.id = bc.blog_id
GROUP BY b.id;

-- ================================================
-- STORED PROCEDURE: Get Pending Blogs
-- ================================================
DELIMITER //
CREATE PROCEDURE IF NOT EXISTS GetPendingBlogs()
BEGIN
    SELECT 
        b.id,
        b.title,
        b.category,
        b.excerpt,
        b.author_id,
        b.author_type,
        CASE 
            WHEN b.author_type = 'student' THEN s.name
            WHEN b.author_type = 'teacher' THEN t.name
        END as author_name,
        b.created_at,
        DATEDIFF(NOW(), b.created_at) as days_pending
    FROM blogs b
    LEFT JOIN students s ON b.author_id = s.id AND b.author_type = 'student'
    LEFT JOIN teachers t ON b.author_id = t.id AND b.author_type = 'teacher'
    WHERE b.status = 'pending'
    ORDER BY b.created_at ASC;
END //
DELIMITER ;

-- ================================================
-- TRIGGER: Update blog likes count
-- ================================================
DELIMITER //
CREATE TRIGGER IF NOT EXISTS update_blog_likes_count
AFTER INSERT ON blog_likes
FOR EACH ROW
BEGIN
    UPDATE blogs 
    SET likes = (SELECT COUNT(*) FROM blog_likes WHERE blog_id = NEW.blog_id)
    WHERE id = NEW.blog_id;
END //
DELIMITER ;

-- ================================================
-- TRIGGER: Decrement blog likes count on unlike
-- ================================================
DELIMITER //
CREATE TRIGGER IF NOT EXISTS decrement_blog_likes_count
AFTER DELETE ON blog_likes
FOR EACH ROW
BEGIN
    UPDATE blogs 
    SET likes = (SELECT COUNT(*) FROM blog_likes WHERE blog_id = OLD.blog_id)
    WHERE id = OLD.blog_id;
END //
DELIMITER ;
