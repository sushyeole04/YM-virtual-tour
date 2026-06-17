# Unified Login System - Complete Guide

## Overview
The Virtual Tour application now has a unified login page that allows users to choose between **Student** and **Admin** login with support for:
- ✅ Email OTP (One-Time Password)
- ✅ Google Sign-In
- ✅ GitHub Sign-In
- ✅ Apple Sign-In (requires setup)

---

## Access the Unified Login

### URL
```
http://localhost/Virtual%20Tour/frontend/login.html
```

### What You'll See
A login page with two tabs:
- **Student** - For regular users
- **Admin** - For administrators

---

## Student Login Flow

### Option 1: Email OTP Login
1. Click the **Student** tab
2. Enter your email address
3. Enter any password (for OTP flow)
4. Click **"Send OTP"**
5. Check the backend server console for the OTP code (e.g., `[OTP] user@example.com: 123456`)
6. Enter the 6-digit code
7. Click **"Login"**
8. You'll be redirected to the **Student Dashboard** (`student.html`)

### Option 2: Google Sign-In
1. Click the **Student** tab
2. Click **"Continue with Google"**
3. You'll be redirected to Google's login page
4. Sign in with your Google account
5. Grant permissions
6. You'll be automatically logged in and redirected to the **Student Dashboard**

### Option 3: GitHub Sign-In
1. Click the **Student** tab
2. Click **"Continue with GitHub"**
3. You'll be redirected to GitHub's login page
4. Sign in with your GitHub account
5. Authorize the application
6. You'll be automatically logged in and redirected to the **Student Dashboard**

### Option 4: Apple Sign-In
1. Click the **Student** tab
2. Click **"Continue with Apple"**
3. A message will appear indicating Apple Sign-In requires additional setup
4. (Setup instructions available in README)

---

## Admin Login Flow

### Option 1: Email/Password Login
1. Click the **Admin** tab
2. Enter your admin email address
3. Enter your admin password
4. (Optional) Check "Remember me"
5. Click **"Login"**
6. You'll be redirected to the **Admin Dashboard** (`admin/dashboard.html`)

### Option 2: Google Sign-In
1. Click the **Admin** tab
2. Click **"Continue with Google"**
3. You'll be redirected to Google's login page
4. Sign in with your Google account
5. Grant permissions
6. You'll be automatically logged in and redirected to the **Admin Dashboard**

### Option 3: GitHub Sign-In
1. Click the **Admin** tab
2. Click **"Continue with GitHub"**
3. You'll be redirected to GitHub's login page
4. Sign in with your GitHub account
5. Authorize the application
6. You'll be automatically logged in and redirected to the **Admin Dashboard**

### Option 4: Apple Sign-In
1. Click the **Admin** tab
2. Click **"Continue with Apple"**
3. A message will appear indicating Apple Sign-In requires additional setup
4. (Setup instructions available in README)

---

## How It Works Behind the Scenes

### Email OTP Flow
```
User enters email → Backend generates 6-digit code → Code stored in memory (5 min expiry)
→ Code logged to server console → User enters code → Backend verifies → JWT issued
→ User redirected to dashboard
```

### OAuth Flow (Google/GitHub)
```
User clicks provider button → Redirected to provider login → User authenticates
→ Provider redirects back with authorization code → Backend exchanges code for user info
→ Backend creates/updates user in database → JWT issued → User redirected to dashboard
```

### Role-Based Routing
```
OAuth link includes ?role=user or ?role=admin → Backend receives role in state parameter
→ User created/updated with correct role → JWT issued → Frontend redirects to appropriate dashboard
```

---

## File Structure

### Frontend Files
```
frontend/
├── login.html                    # Unified login page (NEW)
├── js/
│   ├── unified-login.js         # Login handler (NEW)
│   ├── student-login.js         # Legacy (still works)
│   └── ...
├── student-login.html           # Legacy (still works)
├── admin/
│   └── login.html               # Legacy (still works)
└── ...
```

### Backend Files
```
backend/
├── controllers/
│   └── authController.js        # Updated with role handling
├── routes/
│   └── authRoutes.js            # OAuth endpoints
└── ...
```

---

## Configuration

### Environment Variables (.env)
```env
# OAuth Configuration (Google)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# OAuth Configuration (GitHub)
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here

# URLs
BASE_URL=http://localhost:3000
FRONTEND_URL=http://localhost/Virtual%20Tour/frontend
```

### OAuth Redirect URIs
Configure these in your provider dashboards:

**Google:**
```
http://localhost:3000/api/auth/oauth/google/callback
```

**GitHub:**
```
http://localhost:3000/api/auth/oauth/github/callback
```

---

## API Endpoints

### OTP Endpoints
```
POST /api/auth/otp/request
- Body: { email: "user@example.com" }
- Response: { success: true, message: "OTP sent if email exists" }

POST /api/auth/otp/verify
- Body: { email: "user@example.com", code: "123456" }
- Response: { success: true, data: { user: {...}, token: "jwt_token" } }
```

### OAuth Endpoints
```
GET /api/auth/oauth/google?role=user
- Redirects to Google login

GET /api/auth/oauth/github?role=user
- Redirects to GitHub login

GET /api/auth/oauth/google/callback
- Handles Google callback (automatic)

GET /api/auth/oauth/github/callback
- Handles GitHub callback (automatic)
```

### Authentication Endpoints
```
POST /api/auth/login
- Body: { email: "admin@example.com", password: "password" }
- Response: { success: true, data: { user: {...}, token: "jwt_token" } }

GET /api/auth/verify
- Headers: { Authorization: "Bearer jwt_token" }
- Response: { success: true, data: { user: {...} } }
```

---

## Troubleshooting

### Login Page Not Loading
1. Hard refresh: **Ctrl+F5**
2. Clear browser cache
3. Try incognito window
4. Verify backend is running on port 3000

### OTP Not Appearing
1. Check backend server console for `[OTP]` messages
2. Verify email format is valid
3. Ensure backend is running

### OAuth Buttons Not Working
1. Verify backend is running on port 3000
2. Check `.env` has correct CLIENT_ID and CLIENT_SECRET
3. Verify redirect URIs in provider dashboards
4. Check browser console (F12) for errors

### Redirecting to Wrong Dashboard
1. Verify role parameter is being passed correctly
2. Check user role in database
3. Verify JWT token contains correct role

---

## Security Notes

### For Development
- OTP codes are stored in-memory (expires after 5 minutes)
- JWT_SECRET should be changed in production
- OAuth credentials should never be committed to git

### For Production
- Move OTP storage to Redis or database
- Implement rate limiting on OTP requests
- Use HTTPS for all OAuth flows
- Implement CSRF protection
- Add email verification for OTP
- Implement account lockout after failed attempts
- Use secure, random JWT_SECRET

---

## Testing Checklist

- [ ] Backend server running on port 3000
- [ ] MongoDB running
- [ ] XAMPP Apache running
- [ ] Can access `http://localhost/Virtual%20Tour/frontend/login.html`
- [ ] Student tab visible with OTP and OAuth options
- [ ] Admin tab visible with password and OAuth options
- [ ] OTP code appears in server console
- [ ] Google/GitHub buttons redirect to provider login
- [ ] After OAuth, redirected to correct dashboard
- [ ] Token stored in localStorage
- [ ] User info stored in localStorage

---

## Legacy Login Pages

The old login pages still work:
- `http://localhost/Virtual%20Tour/frontend/student-login.html` - Student only
- `http://localhost/Virtual%20Tour/frontend/admin/login.html` - Admin only

But the new unified login page is recommended:
- `http://localhost/Virtual%20Tour/frontend/login.html` - Both student and admin

---

## Next Steps

1. **Test Email OTP:**
   - Go to unified login page
   - Select Student tab
   - Enter email and password
   - Click Send OTP
   - Check server console for code

2. **Setup Google OAuth:**
   - Create app at https://console.cloud.google.com/
   - Get Client ID and Secret
   - Add to `.env`
   - Test Google Sign-In

3. **Setup GitHub OAuth:**
   - Create app at https://github.com/settings/developers
   - Get Client ID and Secret
   - Add to `.env`
   - Test GitHub Sign-In

4. **Setup Apple Sign-In (Optional):**
   - Requires Apple Developer account
   - More complex setup
   - Contact support for help

---

## Support

For issues or questions:
1. Check TROUBLESHOOTING.md
2. Check server console for error messages
3. Check browser console (F12) for errors
4. Verify all services are running
5. Verify configuration in .env

---

## Summary

The unified login system provides:
- ✅ Single entry point for all users
- ✅ Multiple authentication methods
- ✅ Role-based routing (Student/Admin)
- ✅ Secure token-based authentication
- ✅ Social login integration
- ✅ OTP for passwordless login
- ✅ Backward compatibility with legacy pages

Enjoy the new unified login experience!
