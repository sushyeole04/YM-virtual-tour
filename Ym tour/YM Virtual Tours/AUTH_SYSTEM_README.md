# 🔐 YM College Virtual Tour - Unified Authentication System

## 📋 Overview

Complete authentication system with three distinct user roles:
- **Student**: Can register and login instantly
- **Teacher**: Must apply for access; login only after admin approval
- **Admin**: Can login directly and approve teacher applications

## 🎯 Features

### ✅ Student Features
- Instant registration
- Email/password login
- Social login (Google, GitHub, Facebook)
- Access to virtual tours
- Dashboard with progress tracking

### ✅ Teacher Features
- Application submission
- Admin approval workflow
- Login after approval
- Teacher dashboard
- Student management

### ✅ Admin Features
- Direct login access
- Approve/reject teacher applications
- View all users
- System analytics
- User management

## 📁 File Structure

```
/YM Virtual Tours
├── /frontend
│   ├── auth-unified.html          # Main role selection page
│   ├── student-login.html         # Student login
│   ├── student-register.html      # Student registration
│   ├── teacher-login.html         # Teacher login
│   ├── teacher-apply.html         # Teacher application
│   ├── admin-login.html           # Admin login
│   ├── admin-dashboard.html       # Admin dashboard
│   ├── student-dashboard.html     # Student dashboard
│   └── teacher-dashboard.html     # Teacher dashboard
│
├── /backend
│   ├── db.php                     # Database connection & utilities
│   ├── register_student.php       # Student registration handler
│   ├── login_student.php          # Student login handler
│   ├── apply_teacher.php          # Teacher application handler
│   ├── login_teacher.php          # Teacher login handler
│   ├── login_admin.php            # Admin login handler
│   ├── approve_teacher.php        # Approve/reject teachers
│   ├── get_pending_teachers.php   # Get pending applications
│   └── database_schema.sql        # Complete database schema
│
└── AUTH_SYSTEM_README.md          # This file
```

## 🗃️ Database Schema

### Tables Created:
1. **students** - Student accounts
2. **teachers** - Teacher accounts with approval status
3. **admins** - Admin accounts
4. **social_logins** - OAuth integration data
5. **login_history** - Login tracking
6. **password_reset_tokens** - Password reset functionality

### Default Admin Credentials:
- **Email**: admin@ymcollege.edu.in
- **Password**: Admin@123

⚠️ **IMPORTANT**: Change the default admin password immediately after first login!

## 🚀 Installation Steps

### 1. Database Setup

```bash
# Import the database schema
mysql -u root -p < backend/database_schema.sql
```

Or use phpMyAdmin:
1. Open phpMyAdmin
2. Create database: `ym_college_auth`
3. Import `backend/database_schema.sql`

### 2. Configure Database Connection

Edit `backend/db.php`:

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'your_mysql_username');
define('DB_PASS', 'your_mysql_password');
define('DB_NAME', 'ym_college_auth');
```

### 3. Set Permissions

```bash
# Make backend files executable (Linux/Mac)
chmod 755 backend/*.php

# Set proper ownership
chown www-data:www-data backend/*.php
```

### 4. Test the System

1. Open `frontend/auth-unified.html` in browser
2. Select a role (Student/Teacher/Admin)
3. Test registration/login flows

## 🔑 Password Requirements

All passwords must contain:
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character (@$!%*?&)

## 📱 Social Login Integration

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs
6. Update `backend/social_login_google.php` with credentials

### GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create new OAuth App
3. Set Authorization callback URL
4. Update `backend/social_login_github.php` with credentials

### Facebook OAuth Setup

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create new app
3. Add Facebook Login product
4. Configure OAuth redirect URIs
5. Update `backend/social_login_facebook.php` with credentials

## 🔒 Security Features

### Implemented:
- ✅ Password hashing (bcrypt)
- ✅ SQL injection prevention (prepared statements)
- ✅ XSS protection (input sanitization)
- ✅ CSRF protection (session tokens)
- ✅ Login attempt tracking
- ✅ Session management
- ✅ Password strength validation

### Recommended Additional Security:
- Rate limiting for login attempts
- Two-factor authentication (2FA)
- Email verification
- Password reset functionality
- Account lockout after failed attempts
- SSL/TLS encryption (HTTPS)

## 📊 API Endpoints

### Student Endpoints

**Register Student**
```
POST /backend/register_student.php
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass@123",
  "program": "Computer Science",
  "batch": "2020-2024",
  "phone": "9876543210"
}
```

**Login Student**
```
POST /backend/login_student.php
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass@123"
}
```

### Teacher Endpoints

**Apply as Teacher**
```
POST /backend/apply_teacher.php
Content-Type: application/json

{
  "name": "Dr. Jane Smith",
  "email": "jane@example.com",
  "password": "SecurePass@123",
  "qualifications": "Ph.D. in Computer Science",
  "department": "Computer Science",
  "phone": "9876543210",
  "experience_years": 10
}
```

**Login Teacher**
```
POST /backend/login_teacher.php
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "SecurePass@123"
}
```

### Admin Endpoints

**Login Admin**
```
POST /backend/login_admin.php
Content-Type: application/json

{
  "email": "admin@ymcollege.edu.in",
  "password": "Admin@123"
}
```

**Get Pending Teachers**
```
GET /backend/get_pending_teachers.php
Requires: Admin session
```

**Approve/Reject Teacher**
```
POST /backend/approve_teacher.php
Content-Type: application/json
Requires: Admin session

{
  "teacher_id": 1,
  "action": "approve"  // or "reject"
  "reason": "Reason for rejection" // Required if action is "reject"
}
```

## 🎨 Frontend Integration

### Example: Student Registration

```javascript
async function registerStudent(formData) {
    try {
        const response = await fetch('../backend/register_student.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Redirect to dashboard
            window.location.href = result.data.redirect;
        } else {
            // Show error message
            alert(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Registration failed. Please try again.');
    }
}
```

## 🐛 Troubleshooting

### Common Issues:

**1. Database Connection Failed**
- Check MySQL service is running
- Verify database credentials in `db.php`
- Ensure database `ym_college_auth` exists

**2. CORS Errors**
- Add proper CORS headers in PHP files
- Use a local server (XAMPP, WAMP, MAMP)
- Don't open files directly in browser

**3. Session Not Working**
- Check PHP session is enabled
- Verify session save path permissions
- Clear browser cookies

**4. Password Hash Not Matching**
- Ensure using same hashing algorithm
- Check password is not being trimmed
- Verify bcrypt is available

## 📧 Email Configuration (Optional)

For sending approval/rejection emails, configure SMTP in `backend/email_config.php`:

```php
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USER', 'your-email@gmail.com');
define('SMTP_PASS', 'your-app-password');
define('FROM_EMAIL', 'noreply@ymcollege.edu.in');
define('FROM_NAME', 'YM College Virtual Tour');
```

## 📝 Testing Credentials

### Sample Student:
- Email: anish@example.com
- Password: Admin@123

### Sample Teacher (Pending):
- Email: rajesh@example.com
- Password: Admin@123

### Admin:
- Email: admin@ymcollege.edu.in
- Password: Admin@123

## 🔄 Workflow Diagram

```
┌─────────────┐
│   Student   │
│  Registers  │
└──────┬──────┘
       │
       ├─> Instant Access
       │
       └─> Login ──> Student Dashboard


┌─────────────┐
│   Teacher   │
│   Applies   │
└──────┬──────┘
       │
       ├─> Status: Pending
       │
       ├─> Admin Reviews
       │
       ├─> Approved? ──Yes──> Login ──> Teacher Dashboard
       │
       └─> Rejected ──> Notification


┌─────────────┐
│    Admin    │
│   Logs In   │
└──────┬──────┘
       │
       ├─> View Pending Applications
       │
       ├─> Approve/Reject Teachers
       │
       └─> Manage System
```

## ✅ Checklist

- [x] Database schema created
- [x] PHP backend files created
- [x] Student registration/login
- [x] Teacher application/login
- [x] Admin login/dashboard
- [x] Password hashing implemented
- [x] Input validation
- [x] SQL injection prevention
- [x] Session management
- [x] Login history tracking
- [ ] Social login integration (Google, GitHub, Facebook)
- [ ] Email notifications
- [ ] Password reset functionality
- [ ] Two-factor authentication
- [ ] Rate limiting

## 📚 Next Steps

1. **Implement Social Login**:
   - Set up OAuth providers
   - Create social login handlers
   - Test integration

2. **Add Email Notifications**:
   - Configure SMTP
   - Create email templates
   - Send approval/rejection emails

3. **Enhance Security**:
   - Add rate limiting
   - Implement 2FA
   - Add email verification
   - Create password reset flow

4. **UI/UX Improvements**:
   - Add loading indicators
   - Improve error messages
   - Add success animations
   - Mobile responsiveness

## 🤝 Support

For issues or questions:
- Email: support@ymcollege.edu.in
- Developer: Anish Dahal

## 📄 License

© 2024 YM College Virtual Tour. All Rights Reserved.

---

**Last Updated**: November 3, 2024
**Version**: 1.0.0
