# Student Login Flow - Complete Guide

## 🔐 Login Process Overview

The student login system uses a **2-step verification process** with OTP (One-Time Password) for enhanced security.

---

## 📋 Step-by-Step Login Flow

### **Step 1: Enter Email + Password**
- User opens: `http://localhost:5000/student-login.html`
- User sees the login form with:
  - Email Address field
  - Password field (with show/hide toggle)
  - "Send OTP" button (blue)
  - "OR" divider
  - "Continue with Google" button (white)

**User Action:** 
- Enter email address (e.g., `student@example.com`)
- Enter password
- Click **"Send OTP"** button

---

### **Step 2: Click "Send OTP"**
**What Happens:**
- System validates email format
- System validates password is entered
- Button shows loading state: "Sending..."
- System simulates sending OTP to email (1.5 second delay)

**Backend (Future):**
```javascript
// In production, this would:
// 1. Generate 6-digit OTP
// 2. Send email via NodeMailer/SendGrid
// 3. Store OTP in database with expiry time
// 4. Return success response
```

---

### **Step 3: OTP Sent to Email (Simulated)**
**What User Sees:**
- Alert message: "OTP sent to your email! (For demo, use any 6-digit code)"
- Form automatically switches to Step 2
- Email input and password field are hidden
- OTP input field appears

**Email Content (Future):**
```
Subject: Your Login OTP

Hello,

Your OTP for login is: 123456

This code will expire in 10 minutes.

If you didn't request this, please ignore this email.
```

---

### **Step 4: Enter 6-Digit OTP**
**User Sees:**
- OTP input field (accepts only numbers, max 6 digits)
- Text showing: "OTP sent to student@example.com"
- "Change Email" link (to go back to Step 1)
- "Login" button
- "Resend OTP" button

**User Action:**
- Enter the 6-digit OTP received in email
- For demo: Enter any 6-digit code (e.g., `123456`)

---

### **Step 5: Click "Login"**
**What Happens:**
- System validates OTP is 6 digits
- Button shows loading state: "Logging in..."
- System verifies OTP (currently accepts any 6-digit code)
- System authenticates with email + password

**Backend Verification (Future):**
```javascript
// 1. Check if OTP matches database
// 2. Check if OTP is not expired
// 3. Verify password hash
// 4. Check user role is 'student'
// 5. Generate JWT token
// 6. Return user data
```

---

### **Step 6: System Verifies OTP + Password**
**Verification Process:**
1. **OTP Validation:**
   - Check OTP is correct
   - Check OTP hasn't expired
   - Mark OTP as used

2. **Password Validation:**
   - Verify password hash matches
   - Check account is active

3. **User Role Check:**
   - Verify user role is 'user' (student)
   - Reject if role is 'admin'

**If Verification Fails:**
- Error message displayed
- User can try again or resend OTP

---

### **Step 7: User Logged In Successfully!**
**What Happens:**
- JWT token stored in localStorage
- User data stored in localStorage
- Redirect to student dashboard: `student.html`
- User can now:
  - Write reviews
  - View their profile
  - Access student features

**Session Data Stored:**
```javascript
localStorage.setItem('token', 'jwt_token_here');
localStorage.setItem('user', JSON.stringify({
    id: 123,
    name: 'Student Name',
    email: 'student@example.com',
    role: 'user',
    program: 'Computer Science',
    batch: '2024'
}));
```

---

## 🌐 Alternative: Google Login

### **"Continue with Google" Button**
**Current Status:** Placeholder (shows alert)

**Future Implementation:**
1. User clicks "Continue with Google"
2. Redirects to Google OAuth consent screen
3. User authorizes access
4. Google returns user data
5. System creates/updates user account
6. User logged in automatically

**Setup Required:**
- Google Cloud Console project
- OAuth 2.0 credentials
- Authorized redirect URIs
- Backend OAuth handler

---

## 🔄 Additional Features

### **Resend OTP**
- Available in Step 2 (OTP entry)
- Generates new OTP
- Invalidates previous OTP
- Sends new email

### **Change Email**
- Available in Step 2 (OTP entry)
- Returns to Step 1
- Clears entered data
- User can enter different email

### **Password Show/Hide Toggle**
- Eye icon button next to password field
- Click to toggle visibility
- Helps prevent typos

---

## 🎯 Current Implementation Status

| Feature | Status | Notes |
|---------|--------|-------|
| Email + Password Input | ✅ Working | Fully functional |
| Send OTP Button | ✅ Working | Simulated sending |
| OTP Input Field | ✅ Working | 6-digit validation |
| OTP Verification | ✅ Working | Accepts any 6-digit code |
| Password Verification | ✅ Working | Via backend API |
| Login Success | ✅ Working | Redirects to student.html |
| Google Login Button | ⚠️ Placeholder | Shows alert message |
| Resend OTP | ✅ Working | Simulated |
| Change Email | ✅ Working | Returns to Step 1 |
| Error Handling | ✅ Working | Shows error messages |

---

## 🚀 For Production Deployment

### **Backend Requirements:**
1. **OTP Generation:**
   ```javascript
   const otp = Math.floor(100000 + Math.random() * 900000);
   ```

2. **Email Service:**
   - NodeMailer with SMTP
   - SendGrid API
   - AWS SES

3. **Database Schema:**
   ```sql
   CREATE TABLE otps (
       id INT PRIMARY KEY,
       email VARCHAR(255),
       otp VARCHAR(6),
       created_at TIMESTAMP,
       expires_at TIMESTAMP,
       used BOOLEAN DEFAULT FALSE
   );
   ```

4. **API Endpoints:**
   - `POST /api/auth/send-otp` - Send OTP to email
   - `POST /api/auth/verify-otp` - Verify OTP and login
   - `POST /api/auth/resend-otp` - Resend OTP

---

## 📱 Testing Instructions

### **Test the Login Flow:**

1. **Start Server:**
   ```bash
   cd "c:\xampp\htdocs\Virtual Tour"
   npm start
   ```

2. **Open Login Page:**
   ```
   http://localhost:5000/student-login.html
   ```

3. **Test Credentials:**
   - Email: `test@example.com`
   - Password: `password123`
   - OTP: `123456` (any 6-digit code works in demo)

4. **Expected Result:**
   - OTP sent alert appears
   - Form switches to OTP entry
   - After entering OTP and clicking Login
   - Redirects to `student.html`

---

## 🔒 Security Features

✅ **Two-Factor Authentication** - Email + Password + OTP
✅ **Password Masking** - Hidden by default with toggle
✅ **OTP Expiry** - (To be implemented in production)
✅ **Rate Limiting** - (To be implemented in production)
✅ **JWT Tokens** - Secure session management
✅ **Role-Based Access** - Students only

---

## 📞 Support

If you encounter issues:
1. Check browser console for errors (F12)
2. Verify server is running
3. Clear browser cache
4. Try incognito mode
5. Check network tab for API calls

---

**Last Updated:** October 30, 2025
**Version:** 1.0
**Status:** Fully Functional (Demo Mode)
