# 🚀 QUICK SETUP GUIDE - Teacher Application System

## ⚠️ **Why "Application submission failed"?**

This error occurs because the backend PHP files need a proper server environment to run. You cannot run PHP files directly in a browser.

---

## ✅ **SOLUTION: Setup Local Server**

### **Option 1: XAMPP (Recommended for Windows)**

1. **Download XAMPP**
   - Go to: https://www.apachefriends.org/
   - Download for Windows
   - Install it

2. **Move Your Project**
   ```
   Move the entire "YM Virtual Tours" folder to:
   C:\xampp\htdocs\
   ```

3. **Start Services**
   - Open XAMPP Control Panel
   - Click "Start" for Apache
   - Click "Start" for MySQL

4. **Import Database**
   - Open browser: http://localhost/phpmyadmin
   - Click "New" to create database
   - Name it: `ym_college_auth`
   - Click "Import" tab
   - Choose file: `YM Virtual Tours/backend/database_schema.sql`
   - Click "Go"

5. **Configure Database**
   - Open: `YM Virtual Tours/backend/db.php`
   - Update lines 8-11:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_USER', 'root');
   define('DB_PASS', '');  // Leave empty for XAMPP
   define('DB_NAME', 'ym_college_auth');
   ```

6. **Test It!**
   - Open browser: http://localhost/YM%20Virtual%20Tours/frontend/auth.html
   - Click "Teacher" card
   - Fill the application form
   - Submit!

---

### **Option 2: WAMP (Alternative for Windows)**

1. Download WAMP from: http://www.wampserver.com/
2. Install and start services
3. Move project to: `C:\wamp64\www\`
4. Follow same database steps as XAMPP

---

### **Option 3: MAMP (For Mac)**

1. Download MAMP from: https://www.mamp.info/
2. Install and start servers
3. Move project to: `/Applications/MAMP/htdocs/`
4. Follow same database steps

---

## 🔧 **Quick Checklist:**

- [ ] Local server installed (XAMPP/WAMP/MAMP)
- [ ] Apache and MySQL running
- [ ] Project moved to correct folder (htdocs/www)
- [ ] Database created: `ym_college_auth`
- [ ] Database schema imported
- [ ] `backend/db.php` configured
- [ ] Access via: http://localhost/YM%20Virtual%20Tours/frontend/auth.html

---

## 🎯 **Test URLs:**

After setup, test these URLs:

1. **Main Auth Page:**
   ```
   http://localhost/YM%20Virtual%20Tours/frontend/auth.html
   ```

2. **Teacher Application:**
   ```
   http://localhost/YM%20Virtual%20Tours/frontend/teacher-apply.html
   ```

3. **Teacher Login:**
   ```
   http://localhost/YM%20Virtual%20Tours/frontend/teacher-login.html
   ```

4. **Admin Login:**
   ```
   http://localhost/YM%20Virtual%20Tours/frontend/admin-login.html
   ```

5. **Backend Test:**
   ```
   http://localhost/YM%20Virtual%20Tours/backend/db.php
   ```
   (Should show blank page or success message, not error)

---

## 🐛 **Common Issues & Fixes:**

### **Issue 1: "Application submission failed"**
**Cause:** Not using a local server
**Fix:** Install XAMPP and access via http://localhost/

### **Issue 2: "Database connection failed"**
**Cause:** MySQL not running or wrong credentials
**Fix:** 
- Start MySQL in XAMPP Control Panel
- Check `backend/db.php` credentials

### **Issue 3: "Table doesn't exist"**
**Cause:** Database schema not imported
**Fix:** Import `backend/database_schema.sql` in phpMyAdmin

### **Issue 4: "CORS error"**
**Cause:** Opening HTML files directly (file://)
**Fix:** Always use http://localhost/

### **Issue 5: "404 Not Found"**
**Cause:** Wrong project location
**Fix:** Move project to `C:\xampp\htdocs\`

---

## 📝 **Default Credentials:**

### **Admin Login:**
- Email: `admin@ymcollege.edu.in`
- Password: `Admin@123`

### **Sample Student:**
- Email: `anish@example.com`
- Password: `Admin@123`

### **Sample Teacher (Pending):**
- Email: `rajesh@example.com`
- Password: `Admin@123`

---

## 🎉 **Success Indicators:**

When everything is working:
1. ✅ Teacher application submits successfully
2. ✅ "Application submitted successfully!" message appears
3. ✅ Redirects to teacher-login.html
4. ✅ Admin can see pending applications
5. ✅ Teacher can login after approval

---

## 📞 **Still Having Issues?**

Check browser console (F12) for error messages and verify:
1. Apache is running (green in XAMPP)
2. MySQL is running (green in XAMPP)
3. URL starts with http://localhost/
4. Database exists and has tables
5. `backend/db.php` has correct credentials

---

## 🔗 **Helpful Links:**

- XAMPP Download: https://www.apachefriends.org/
- phpMyAdmin: http://localhost/phpmyadmin
- XAMPP Documentation: https://www.apachefriends.org/docs.html

---

**Once setup is complete, your teacher application system will work perfectly!** 🚀
