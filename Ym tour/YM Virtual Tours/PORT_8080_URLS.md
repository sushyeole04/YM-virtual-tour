# 🌐 Updated URLs for Port 8080

Since you changed Apache to port **8080**, use these URLs:

---

## 📱 **Frontend URLs**

### **Public Pages:**
```
Homepage:
http://localhost:8080/ym-college-tour/frontend/index.html

Virtual Tour (360°):
http://localhost:8080/ym-college-tour/frontend/virtual-tour.html

Student Login:
http://localhost:8080/ym-college-tour/frontend/login.html

Programs:
http://localhost:8080/ym-college-tour/frontend/tours.html

Blogs:
http://localhost:8080/ym-college-tour/frontend/blogs.html

Student Voice:
http://localhost:8080/ym-college-tour/frontend/student.html
```

### **Student Portal (Login Required):**
```
Dashboard:
http://localhost:8080/ym-college-tour/frontend/student-dashboard.html
```

### **Admin Portal:**
```
Admin Login:
http://localhost:8080/ym-college-tour/frontend/admin/login.html

Admin Dashboard:
http://localhost:8080/ym-college-tour/frontend/admin/dashboard.html

Analytics:
http://localhost:8080/ym-college-tour/frontend/admin/analytics.html

Appointments:
http://localhost:8080/ym-college-tour/frontend/admin/appointments.html
```

---

## 🔌 **Backend API URLs**

### **Base URL:**
```
http://localhost:8080/ym-college-tour/php-backend
```

### **API Endpoints:**
```
Health Check:
http://localhost:8080/ym-college-tour/php-backend/

Authentication:
http://localhost:8080/ym-college-tour/php-backend/api/auth/register
http://localhost:8080/ym-college-tour/php-backend/api/auth/login
http://localhost:8080/ym-college-tour/php-backend/api/auth/verify-otp

Analytics:
http://localhost:8080/ym-college-tour/php-backend/api/analytics/track
http://localhost:8080/ym-college-tour/php-backend/api/analytics/dashboard
http://localhost:8080/ym-college-tour/php-backend/api/analytics/progress
http://localhost:8080/ym-college-tour/php-backend/api/analytics/chatbot
http://localhost:8080/ym-college-tour/php-backend/api/analytics/bookmark
```

---

## 🗄️ **Database URLs**

### **phpMyAdmin:**
```
http://localhost:8080/phpmyadmin
```

---

## ✅ **Quick Test**

### **1. Test Apache:**
```
http://localhost:8080
```
Should show XAMPP dashboard.

### **2. Test phpMyAdmin:**
```
http://localhost:8080/phpmyadmin
```
Should show phpMyAdmin login.

### **3. Test API:**
```
http://localhost:8080/ym-college-tour/php-backend/
```
Should return JSON with API info.

### **4. Test Frontend:**
```
http://localhost:8080/ym-college-tour/frontend/index.html
```
Should show YM College homepage.

### **5. Test Virtual Tour:**
```
http://localhost:8080/ym-college-tour/frontend/virtual-tour.html
```
Should show 360° virtual tour.

---

## 🔧 **Configuration Updated**

✅ **frontend/js/config.js**
```javascript
const API_BASE_URL = 'http://localhost:8080/ym-college-tour/php-backend';
```

✅ **php-backend/config/config.php**
```php
define('BASE_URL', 'http://localhost:8080');
define('FRONTEND_URL', 'http://localhost:8080');
```

---

## 🚀 **Start Using**

1. **Start XAMPP Services:**
   - Apache: Port 8080 ✓
   - MySQL: Port 3306 ✓

2. **Import Database:**
   ```
   http://localhost:8080/phpmyadmin
   Import: php-backend/database/schema.sql
   ```

3. **Access Virtual Tour:**
   ```
   http://localhost:8080/ym-college-tour/frontend/virtual-tour.html
   ```

4. **Login as Admin:**
   ```
   URL: http://localhost:8080/ym-college-tour/frontend/admin/login.html
   Email: admin@ymcollege.edu.in
   Password: admin123
   ```

---

## 📝 **Remember**

Always use **:8080** in all URLs since Apache is running on port 8080!

---

**Last Updated:** October 31, 2024
**Apache Port:** 8080
**MySQL Port:** 3306 (default)
