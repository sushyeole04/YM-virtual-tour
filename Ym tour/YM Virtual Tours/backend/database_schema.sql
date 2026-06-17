-- ================================================
-- YM COLLEGE VIRTUAL TOUR - UNIFIED AUTH SYSTEM
-- Database Schema
-- ================================================

-- Create database
CREATE DATABASE IF NOT EXISTS ym_college_auth;
USE ym_college_auth;

-- ================================================
-- STUDENTS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    program VARCHAR(100),
    batch VARCHAR(50),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    status ENUM('active', 'inactive') DEFAULT 'active',
    INDEX idx_email (email),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- TEACHERS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS teachers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    qualifications TEXT,
    department VARCHAR(100),
    phone VARCHAR(20),
    experience_years INT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_at TIMESTAMP NULL,
    approved_by INT NULL,
    last_login TIMESTAMP NULL,
    rejection_reason TEXT NULL,
    INDEX idx_email (email),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- ADMINS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'admin') DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    status ENUM('active', 'inactive') DEFAULT 'active',
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- SOCIAL LOGINS TABLE (for OAuth integration)
-- ================================================
CREATE TABLE IF NOT EXISTS social_logins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    user_type ENUM('student', 'teacher', 'admin') NOT NULL,
    provider ENUM('google', 'github', 'facebook') NOT NULL,
    provider_id VARCHAR(255) NOT NULL,
    access_token TEXT,
    refresh_token TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_provider_user (provider, provider_id),
    INDEX idx_user (user_id, user_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- LOGIN HISTORY TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS login_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    user_type ENUM('student', 'teacher', 'admin') NOT NULL,
    login_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    user_agent TEXT,
    login_method ENUM('email', 'google', 'github', 'facebook') DEFAULT 'email',
    INDEX idx_user (user_id, user_type),
    INDEX idx_login_time (login_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- PASSWORD RESET TOKENS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL,
    user_type ENUM('student', 'teacher', 'admin') NOT NULL,
    token VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    used BOOLEAN DEFAULT FALSE,
    INDEX idx_token (token),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- INSERT DEFAULT ADMIN
-- Password: Admin@123 (hashed)
-- ================================================
INSERT INTO admins (name, email, password, role) VALUES
('System Administrator', 'admin@ymcollege.edu.in', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'super_admin');

-- Note: The password hash above is for 'Admin@123'
-- In production, generate a new hash using PHP's password_hash() function

-- ================================================
-- SAMPLE DATA (for testing)
-- ================================================

-- Sample Students
INSERT INTO students (name, email, password, program, batch, phone) VALUES
('Anish Dahal', 'anish@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Computer Science', '2020-2024', '9876543210'),
('Priya Sharma', 'priya@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Physics', '2021-2025', '9876543211');

-- Sample Teachers (pending approval)
INSERT INTO teachers (name, email, password, qualifications, department, phone, experience_years) VALUES
('Dr. Rajesh Kumar', 'rajesh@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Ph.D. in Computer Science', 'Computer Science', '9876543212', 10),
('Prof. Meera Patel', 'meera@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'M.Sc. in Physics, B.Ed.', 'Physics', '9876543213', 8);

-- ================================================
-- VIEWS FOR EASY QUERYING
-- ================================================

-- View for pending teacher applications
CREATE OR REPLACE VIEW pending_teacher_applications AS
SELECT 
    id,
    name,
    email,
    qualifications,
    department,
    phone,
    experience_years,
    applied_at,
    DATEDIFF(NOW(), applied_at) as days_pending
FROM teachers
WHERE status = 'pending'
ORDER BY applied_at ASC;

-- View for active users count
CREATE OR REPLACE VIEW active_users_count AS
SELECT 
    'students' as user_type,
    COUNT(*) as count
FROM students
WHERE status = 'active'
UNION ALL
SELECT 
    'teachers' as user_type,
    COUNT(*) as count
FROM teachers
WHERE status = 'approved'
UNION ALL
SELECT 
    'admins' as user_type,
    COUNT(*) as count
FROM admins
WHERE status = 'active';

-- ================================================
-- STORED PROCEDURES
-- ================================================

DELIMITER //

-- Procedure to approve teacher
CREATE PROCEDURE approve_teacher(
    IN p_teacher_id INT,
    IN p_admin_id INT
)
BEGIN
    UPDATE teachers 
    SET status = 'approved',
        approved_at = NOW(),
        approved_by = p_admin_id
    WHERE id = p_teacher_id;
END //

-- Procedure to reject teacher
CREATE PROCEDURE reject_teacher(
    IN p_teacher_id INT,
    IN p_admin_id INT,
    IN p_reason TEXT
)
BEGIN
    UPDATE teachers 
    SET status = 'rejected',
        approved_at = NOW(),
        approved_by = p_admin_id,
        rejection_reason = p_reason
    WHERE id = p_teacher_id;
END //

DELIMITER ;

-- ================================================
-- TRIGGERS
-- ================================================

DELIMITER //

-- Trigger to log login history
CREATE TRIGGER after_student_login
AFTER UPDATE ON students
FOR EACH ROW
BEGIN
    IF NEW.last_login != OLD.last_login THEN
        INSERT INTO login_history (user_id, user_type, login_method)
        VALUES (NEW.id, 'student', 'email');
    END IF;
END //

CREATE TRIGGER after_teacher_login
AFTER UPDATE ON teachers
FOR EACH ROW
BEGIN
    IF NEW.last_login != OLD.last_login THEN
        INSERT INTO login_history (user_id, user_type, login_method)
        VALUES (NEW.id, 'teacher', 'email');
    END IF;
END //

CREATE TRIGGER after_admin_login
AFTER UPDATE ON admins
FOR EACH ROW
BEGIN
    IF NEW.last_login != OLD.last_login THEN
        INSERT INTO login_history (user_id, user_type, login_method)
        VALUES (NEW.id, 'admin', 'email');
    END IF;
END //

DELIMITER ;

-- ================================================
-- GRANT PERMISSIONS (adjust as needed)
-- ================================================
-- CREATE USER 'ym_college_user'@'localhost' IDENTIFIED BY 'your_secure_password';
-- GRANT ALL PRIVILEGES ON ym_college_auth.* TO 'ym_college_user'@'localhost';
-- FLUSH PRIVILEGES;

-- ================================================
-- END OF SCHEMA
-- ================================================
