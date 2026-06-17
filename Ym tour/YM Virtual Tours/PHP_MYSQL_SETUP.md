# YM College Virtual Tour - PHP + MySQL Setup Guide

## 🎯 Complete Migration to PHP + MySQL Backend

---

## 📁 New Backend Structure

```
php-backend/
├── config/
│   ├── database.php          # Database connection
│   └── config.php             # App configuration
├── database/
│   └── schema.sql             # MySQL database schema
├── utils/
│   └── JWT.php                # JWT token handling
├── middleware/
│   └── auth.php               # Authentication middleware
├── api/
│   ├── auth/
│   │   ├── register.php       # User registration
│   │   ├── login.php          # User login
│   │   └── verify-otp.php     # OTP verification
│   └── analytics/
│       ├── track.php          # Track tour events
│       ├── dashboard.php      # Admin analytics
│       ├── progress.php       # User progress
│       ├── chatbot.php        # Chatbot tracking
│       └── bookmark.php       # Bookmark management
└── .htaccess                  # URL rewriting
```

---

## 🚀 Installation Steps

### Step 1: Install XAMPP

1. **Download XAMPP:**
   - Visit: https://www.apachefriends.org/
   - Download for Windows
   - Install to default location: `C:\xampp`

2. **Start Services:**
   - Open XAMPP Control Panel
   - Start **Apache** (for PHP)
   - Start **MySQL** (for database)

---

### Step 2: Setup Database

1. **Open phpMyAdmin:**
   ```
   http://localhost/phpmyadmin
   ```

2. **Import Database Schema:**
   - Click "Import" tab
   - Choose file: `php-backend/database/schema.sql`
   - Click "Go"

   **Or run SQL manually:**
   - Click "SQL" tab
   - Copy contents from `schema.sql`
   - Click "Go"

3. **Verify Database:**
   - Database `ym_college_tour` should be created
   - 8 tables should exist:
     - users
     - tour_analytics
     - chatbot_interactions
     - tour_progress
     - appointments
     - blogs
     - testimonials
     - campus_highlights

---

### Step 3: Configure PHP Backend

1. **Copy Project to XAMPP:**
   ```
   Copy entire project to: C:\xampp\htdocs\ym-college-tour\
   ```

2. **Update Database Config:**
   Edit `php-backend/config/database.php`:
   ```php
   private $host = "localhost";
   private $db_name = "ym_college_tour";
   private $username = "root";
   private $password = ""; // Your MySQL password
   ```

3. **Update JWT Secret:**
   Edit `php-backend/config/config.php`:
   ```php
   define('JWT_SECRET', 'your_super_secret_jwt_key_change_in_production');
   ```

---

### Step 4: Configure Frontend

The frontend is already configured to use PHP backend!

**File:** `frontend/js/config.js`
```javascript
const API_BASE_URL = 'http://localhost/ym-college-tour/php-backend';
```

**If you need to change the path:**
- Update `API_BASE_URL` to match your XAMPP folder structure

---

### Step 5: Test the Setup

1. **Test PHP Backend:**
   ```
   http://localhost/ym-college-tour/php-backend/api/auth/register.php
   ```
   Should return: "Email and password are required"

2. **Test Frontend:**
   ```
   http://localhost/ym-college-tour/frontend/index.html
   ```

3. **Test Virtual Tour:**
   ```
   http://localhost/ym-college-tour/frontend/virtual-tour.html
   ```

---

## 🔑 Default Admin Account

**Credentials:**
- Email: `admin@ymcollege.edu.in`
- Password: `admin123`

**Login at:**
```
http://localhost/ym-college-tour/frontend/admin/login.html
```

⚠️ **Change password after first login!**

---

## 📊 API Endpoints

### Authentication
```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - Login (sends OTP)
POST   /api/auth/verify-otp     - Verify OTP and get token
```

### Analytics (Public)
```
POST   /api/analytics/track     - Track tour events
POST   /api/analytics/chatbot   - Track chatbot interactions
```

### Analytics (Authenticated)
```
GET    /api/analytics/progress  - Get user progress
POST   /api/analytics/progress  - Save user progress
POST   /api/analytics/bookmark  - Bookmark location
DELETE /api/analytics/bookmark/:id - Remove bookmark
```

### Analytics (Admin Only)
```
GET    /api/analytics/dashboard - Get dashboard statistics
```

---

## 🧪 Testing the API

### 1. Register User
```bash
curl -X POST http://localhost/ym-college-tour/php-backend/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "password123",
    "name": "Test Student"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful. OTP sent to your email.",
  "data": {
    "user_id": 2,
    "email": "student@test.com",
    "otp": "123456"
  }
}
```

### 2. Login
```bash
curl -X POST http://localhost/ym-college-tour/php-backend/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "password123"
  }'
```

### 3. Verify OTP
```bash
curl -X POST http://localhost/ym-college-tour/php-backend/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "otp": "123456"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "user": {
      "id": 2,
      "email": "student@test.com",
      "name": "Test Student",
      "role": "user"
    }
  }
}
```

### 4. Track Analytics (with token)
```bash
curl -X POST http://localhost/ym-college-tour/php-backend/api/analytics/track \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "event": "tour_started",
    "sessionId": "session_123",
    "data": {}
  }'
```

---

## 🔧 Configuration Files

### 1. Database Configuration
**File:** `php-backend/config/database.php`
```php
private $host = "localhost";
private $db_name = "ym_college_tour";
private $username = "root";
private $password = "";
```

### 2. App Configuration
**File:** `php-backend/config/config.php`
```php
define('JWT_SECRET', 'your_secret_key');
define('JWT_EXPIRE', 604800); // 7 days
define('OTP_EXPIRE', 300); // 5 minutes
```

### 3. Frontend Configuration
**File:** `frontend/js/config.js`
```javascript
const API_BASE_URL = 'http://localhost/ym-college-tour/php-backend';
```

---

## 📋 Database Tables

### users
- id, username, email, password, name, role
- is_verified, otp, otp_expires_at
- google_id, github_id
- created_at, updated_at

### tour_analytics
- id, user_id, session_id, event
- data (JSON), location_id, location_name
- duration, device, browser, ip_address
- created_at

### chatbot_interactions
- id, user_id, session_id
- query, response, category
- was_helpful, created_at

### tour_progress
- id, user_id, current_location
- visited_locations (JSON)
- bookmarked_locations (JSON)
- total_visits, total_duration
- completion_percentage
- last_visit, created_at, updated_at

### appointments
- id, name, email, phone
- date, time, message, status
- created_at, updated_at

### blogs
- id, title, content, author
- image, category, status, views
- created_at, updated_at

### testimonials
- id, name, email, program, year
- rating, message, image, status
- created_at, updated_at

### campus_highlights
- id, title, description, image
- category, is_active, display_order
- created_at, updated_at

---

## 🛠️ Troubleshooting

### Issue: "Connection error"
**Solution:**
- Check MySQL is running in XAMPP
- Verify database credentials in `database.php`
- Ensure database `ym_college_tour` exists

### Issue: "404 Not Found"
**Solution:**
- Check project is in correct XAMPP folder
- Verify Apache is running
- Check `.htaccess` file exists
- Enable `mod_rewrite` in Apache config

### Issue: "CORS Error"
**Solution:**
- Check CORS headers in `config.php`
- Verify `.htaccess` has CORS rules
- Clear browser cache

### Issue: "Invalid Token"
**Solution:**
- Check JWT_SECRET is set correctly
- Verify token is being sent in Authorization header
- Check token hasn't expired (7 days)

### Issue: "OTP Expired"
**Solution:**
- OTP expires in 5 minutes
- Request new OTP by logging in again
- Check server time is correct

---

## 🔐 Security Considerations

### Production Checklist:
- [ ] Change JWT_SECRET to strong random value
- [ ] Remove OTP from API responses
- [ ] Setup email service for OTP delivery
- [ ] Enable HTTPS/SSL
- [ ] Set strong MySQL password
- [ ] Restrict CORS to specific domains
- [ ] Enable error logging (not display)
- [ ] Add rate limiting
- [ ] Validate and sanitize all inputs
- [ ] Use prepared statements (already done)

---

## 📧 Email Configuration (Optional)

To send OTP via email in production:

1. **Install PHPMailer:**
   ```bash
   composer require phpmailer/phpmailer
   ```

2. **Configure SMTP:**
   Edit `config/config.php`:
   ```php
   define('SMTP_HOST', 'smtp.gmail.com');
   define('SMTP_PORT', 587);
   define('SMTP_USER', 'your_email@gmail.com');
   define('SMTP_PASS', 'your_app_password');
   ```

3. **Update auth files to send emails**

---

## 🚀 Deployment to Production

### Option 1: Shared Hosting
1. Upload `php-backend` folder via FTP
2. Import `schema.sql` via cPanel phpMyAdmin
3. Update `database.php` with hosting credentials
4. Update `config.php` with production URLs
5. Test all endpoints

### Option 2: VPS (Linux)
1. Install Apache, PHP 7.4+, MySQL
2. Configure virtual host
3. Import database
4. Set file permissions
5. Enable SSL certificate
6. Configure firewall

---

## ✅ Verification Checklist

- [ ] XAMPP installed and running
- [ ] Database created and tables imported
- [ ] PHP backend accessible
- [ ] Frontend loads correctly
- [ ] Can register new user
- [ ] Can login with OTP
- [ ] Can access virtual tour
- [ ] Analytics tracking works
- [ ] Admin login works
- [ ] Dashboard shows data

---

## 📞 Support

**Common Issues:**
- Check XAMPP error logs: `C:\xampp\apache\logs\error.log`
- Check PHP errors: Enable in `php.ini`
- Check MySQL: `C:\xampp\mysql\data\`

**Resources:**
- XAMPP Documentation: https://www.apachefriends.org/docs/
- PHP Manual: https://www.php.net/manual/
- MySQL Documentation: https://dev.mysql.com/doc/

---

## 🎯 Quick Start Commands

```bash
# Start XAMPP services
xampp-control.exe

# Access phpMyAdmin
http://localhost/phpmyadmin

# Access Project
http://localhost/ym-college-tour/frontend/index.html

# Test API
http://localhost/ym-college-tour/php-backend/api/auth/register.php
```

---

**Your PHP + MySQL backend is ready! 🎉**

**Next Steps:**
1. Start XAMPP
2. Import database schema
3. Test API endpoints
4. Open virtual tour
5. Enjoy!

---

**Last Updated:** October 31, 2024
**Version:** 2.0 (PHP + MySQL)
**Status:** Ready to Use! 🚀
