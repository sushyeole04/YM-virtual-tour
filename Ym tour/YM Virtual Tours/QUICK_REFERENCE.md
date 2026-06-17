# 🎓 YM College Virtual Tour - QUICK REFERENCE CARD

## ⚡ INSTANT SETUP (3 Steps)

```
1. Start XAMPP (Apache + MySQL) ✓
2. Import: php-backend/database/schema.sql ✓
3. Open: http://localhost/ym-college-tour/frontend/virtual-tour.html ✓
```

---

## 🌐 ACCESS URLS

```
Frontend:     http://localhost/ym-college-tour/frontend/index.html
Virtual Tour: http://localhost/ym-college-tour/frontend/virtual-tour.html
Student Login: http://localhost/ym-college-tour/frontend/login.html
Admin Login:  http://localhost/ym-college-tour/frontend/admin/login.html
API Backend:  http://localhost/ym-college-tour/php-backend/
```

---

## 🔑 DEFAULT CREDENTIALS

**Admin:**
- Email: `admin@ymcollege.edu.in`
- Password: `admin123`

**Database:**
- Host: `localhost`
- Database: `ym_college_tour`
- User: `root`
- Password: (empty)

---

## 📡 API ENDPOINTS

```
POST /api/auth/register       - Register
POST /api/auth/login          - Login (OTP)
POST /api/auth/verify-otp     - Verify OTP
POST /api/analytics/track     - Track events
POST /api/analytics/chatbot   - Track chatbot
GET  /api/analytics/progress  - Get progress
POST /api/analytics/bookmark  - Add bookmark
GET  /api/analytics/dashboard - Admin stats
```

---

## 🗄️ DATABASE TABLES

```
1. users                  - User accounts
2. tour_analytics         - Event tracking
3. chatbot_interactions   - Chatbot logs
4. tour_progress          - User progress
5. appointments           - Bookings
6. blogs                  - Blog posts
7. testimonials           - Reviews
8. campus_highlights      - Photos
```

---

## 📁 KEY FILES

**Backend:**
```
php-backend/config/database.php    - DB config
php-backend/config/config.php      - App config
php-backend/database/schema.sql    - Database
php-backend/api/auth/*.php         - Auth API
php-backend/api/analytics/*.php    - Analytics API
```

**Frontend:**
```
frontend/virtual-tour.html         - 360° tour
frontend/student-dashboard.html    - Student portal
frontend/admin/analytics.html      - Admin dashboard
frontend/js/config.js              - API config
frontend/js/virtual-tour.js        - Tour logic
frontend/js/chatbot.js             - Chatbot
```

---

## 🔧 CONFIGURATION

**Database:** `php-backend/config/database.php`
```php
$host = "localhost";
$db_name = "ym_college_tour";
$username = "root";
$password = "";
```

**API URL:** `frontend/js/config.js`
```javascript
const API_BASE_URL = 'http://localhost/ym-college-tour/php-backend';
```

**JWT Secret:** `php-backend/config/config.php`
```php
define('JWT_SECRET', 'your_secret_key');
```

---

## 🧪 QUICK TEST

**Test API:**
```
http://localhost/ym-college-tour/php-backend/
```

**Test Registration:**
```bash
curl -X POST http://localhost/ym-college-tour/php-backend/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

---

## 🛠️ TROUBLESHOOTING

**Issue: Connection error**
- Check MySQL running in XAMPP
- Verify database credentials
- Check database exists

**Issue: 404 Not Found**
- Check Apache running
- Verify project in htdocs
- Check .htaccess exists

**Issue: CORS Error**
- Check CORS in config.php
- Clear browser cache
- Verify API URL

---

## 📚 DOCUMENTATION

```
START_HERE.md              - Quick start
PHP_MYSQL_SETUP.md         - Setup guide
PHP_BACKEND_COMPLETE.md    - Implementation
FINAL_SUMMARY.md           - Complete summary
QUICK_REFERENCE.md         - This file
```

---

## ✅ FEATURES

- ✅ 360° Virtual Tour (8 locations)
- ✅ AI Chatbot (12+ topics)
- ✅ Student Dashboard
- ✅ Admin Analytics
- ✅ Progress Tracking
- ✅ Bookmark System
- ✅ OTP Authentication
- ✅ Real-time Statistics

---

## 🚀 COMMANDS

**Start XAMPP:**
```
xampp-control.exe
```

**Access phpMyAdmin:**
```
http://localhost/phpmyadmin
```

**Import Database:**
```
1. Open phpMyAdmin
2. Click "Import"
3. Choose schema.sql
4. Click "Go"
```

---

## 📞 SUPPORT

**Check Logs:**
- Apache: `C:\xampp\apache\logs\error.log`
- MySQL: `C:\xampp\mysql\data\`

**Resources:**
- PHP: https://www.php.net/manual/
- MySQL: https://dev.mysql.com/doc/
- XAMPP: https://www.apachefriends.org/docs/

---

## 🎯 NEXT STEPS

1. ✅ Start XAMPP
2. ✅ Import database
3. ✅ Test API
4. ✅ Open virtual tour
5. ✅ Login as admin
6. ✅ Explore features
7. 🎨 Customize content
8. 🚀 Deploy to production

---

**🎓 YM College Virtual Tour - Ready to Use! 🌟**

**Version:** 2.0 (PHP + MySQL)
**Status:** ✅ Complete
**Last Updated:** October 31, 2024
