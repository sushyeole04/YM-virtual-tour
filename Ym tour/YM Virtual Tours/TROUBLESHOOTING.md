# Troubleshooting Guide - Virtual Tour Login Issues

## Problem: Login Page Not Showing Google/GitHub Buttons

### Root Causes & Solutions

---

## 1. Browser Cache Issue (Most Common)

**Symptoms:**
- You see the old login page without Google/GitHub buttons
- Changes to HTML don't appear

**Solutions:**

#### Option A: Hard Refresh (Fastest)
1. Open the login page: `http://localhost/Virtual%20Tour/frontend/student-login.html`
2. Press **Ctrl+F5** (Windows/Linux) or **Cmd+Shift+R** (Mac)
3. Wait for page to reload completely

#### Option B: Clear Browser Cache
**Chrome/Edge:**
1. Press **F12** to open DevTools
2. Right-click the refresh button
3. Select **"Empty cache and hard refresh"**

**Firefox:**
1. Press **Ctrl+Shift+Delete**
2. Select "Cookies and Site Data"
3. Click "Clear Now"

#### Option C: Incognito/Private Window
1. Press **Ctrl+Shift+N** (Chrome) or **Ctrl+Shift+P** (Firefox)
2. Navigate to: `http://localhost/Virtual%20Tour/frontend/student-login.html`
3. You should see the updated page

---

## 2. Backend Server Not Running

**Symptoms:**
- Clicking Google/GitHub buttons does nothing
- Console shows 404 or connection refused errors
- OTP button doesn't work

**Solutions:**

#### Check if Server is Running
```bash
# Open Command Prompt and run:
netstat -ano | findstr :3000
```

If no output, server is NOT running.

#### Start the Server

**Method 1: Using Batch File (Easiest)**
1. Navigate to: `c:\xampp\htdocs\Virtual Tour`
2. Double-click: `start-server.bat`
3. A command window will open showing server status
4. You should see:
```
╔═══════════════════════════════════════════════════════╗
║   🎓 Virtual Tour Application Server                 ║
║   🚀 Server running on port 3000                     ║
╚═══════════════════════════════════════════════════════╝
```

**Method 2: Using Command Prompt**
```bash
cd "c:\xampp\htdocs\Virtual Tour"
npm start
```

**Method 3: Using PowerShell**
```powershell
cd "c:\xampp\htdocs\Virtual Tour"
npm start
```

#### Verify Server is Running
```bash
# Should show a process listening on port 3000
netstat -ano | findstr :3000
```

---

## 3. MongoDB Not Running

**Symptoms:**
- Backend server starts but crashes immediately
- Error: `MongoDB connection failed`
- Error: `connect ECONNREFUSED 127.0.0.1:27017`

**Solutions:**

#### Start MongoDB

**If installed locally:**
```bash
# Open Command Prompt and run:
mongod
```

**If using MongoDB Atlas (Cloud):**
1. Update `.env` with your Atlas connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/virtual-tour-db
```

#### Verify MongoDB is Running
```bash
# Should show mongod process
netstat -ano | findstr :27017
```

---

## 4. XAMPP Apache Not Running

**Symptoms:**
- Frontend page shows "Connection refused"
- Can't access `http://localhost/Virtual%20Tour/frontend/`

**Solutions:**

1. Open XAMPP Control Panel
2. Look for "Apache" row
3. If it says "Stopped", click the "Start" button
4. Wait for it to show "Running"
5. Try accessing the page again

---

## 5. Incorrect File Path

**Symptoms:**
- Page loads but buttons are missing
- Console shows 404 errors for CSS/JS files

**Solutions:**

Verify you're accessing the correct URL:
```
http://localhost/Virtual%20Tour/frontend/student-login.html
```

NOT:
- `file:///c:/xampp/htdocs/Virtual%20Tour/frontend/student-login.html` (file:// protocol)
- `http://localhost/student-login.html` (wrong path)
- `http://127.0.0.1/Virtual%20Tour/frontend/student-login.html` (use localhost)

---

## 6. OAuth Buttons Not Redirecting

**Symptoms:**
- Clicking Google/GitHub buttons does nothing
- No error message appears

**Solutions:**

#### Check Backend is Running
```bash
netstat -ano | findstr :3000
```

#### Check Browser Console for Errors
1. Press **F12** to open DevTools
2. Go to **Console** tab
3. Look for red error messages
4. Common errors:
   - `GET http://localhost:3000/api/auth/oauth/google 404` → Backend not running
   - `Mixed Content` → HTTPS/HTTP mismatch

#### Verify OAuth Endpoints Exist
1. Open browser and visit: `http://localhost:3000/api/health`
2. You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

If you get 404, backend is not running.

---

## 7. OTP Not Appearing in Console

**Symptoms:**
- Click "Send OTP" but no code appears in server console
- Backend console shows no `[OTP]` message

**Solutions:**

#### Check Backend Console
1. Look at the command window where you started the server
2. You should see: `[OTP] email@example.com: 123456`
3. If not visible, scroll up in the console window

#### Verify Email Format
- Enter a valid email format: `user@example.com`
- Invalid formats won't trigger OTP

#### Check Network Tab
1. Press **F12** in browser
2. Go to **Network** tab
3. Click "Send OTP"
4. Look for request to `http://localhost:3000/api/auth/otp/request`
5. Check response status:
   - 200 = Success (check server console for OTP)
   - 400 = Bad request (check email format)
   - 404 = Backend not running

---

## 8. Port 3000 Already in Use

**Symptoms:**
- Error: `EADDRINUSE: address already in use :::3000`
- Server won't start

**Solutions:**

#### Find Process Using Port 3000
```bash
netstat -ano | findstr :3000
```

Output example:
```
TCP    127.0.0.1:3000    0.0.0.0:0    LISTENING    12345
```

#### Kill the Process
```bash
# Replace 12345 with the PID from above
taskkill /PID 12345 /F
```

#### Or Change Port in .env
```env
PORT=3001
```

Then restart server and update login page links to `http://localhost:3001/api/auth/oauth/google`

---

## 9. CSS/Styling Issues

**Symptoms:**
- Buttons appear but styling looks wrong
- Buttons not clickable or misaligned

**Solutions:**

#### Clear CSS Cache
1. Press **F12** to open DevTools
2. Right-click refresh button
3. Select **"Empty cache and hard refresh"**

#### Check CSS Files Load
1. Press **F12** in browser
2. Go to **Network** tab
3. Reload page
4. Look for CSS files:
   - `css/style.css` - should be 200 OK
   - `css/admin.css` - should be 200 OK
   - Font Awesome CDN - should be 200 OK

If any show 404, the file path is wrong.

---

## 10. Complete Reset Procedure

If nothing works, try this complete reset:

### Step 1: Stop Everything
```bash
# Kill Node server
taskkill /F /IM node.exe

# Stop MongoDB
taskkill /F /IM mongod.exe

# Stop Apache in XAMPP Control Panel
```

### Step 2: Clear Cache
- Chrome: Settings → Privacy → Clear browsing data → All time
- Firefox: History → Clear Recent History → Everything
- Edge: Settings → Privacy → Clear browsing data

### Step 3: Restart Everything
```bash
# Terminal 1: Start MongoDB
mongod

# Terminal 2: Start Backend
cd "c:\xampp\htdocs\Virtual Tour"
npm start

# Terminal 3: Start XAMPP Apache (via Control Panel)
```

### Step 4: Test
1. Open incognito window
2. Visit: `http://localhost/Virtual%20Tour/frontend/student-login.html`
3. You should see Google/GitHub buttons

---

## 11. Check File Exists

Verify the login HTML file has the buttons:

```bash
# Search for "Continue with Google" in the file
findstr /C:"Continue with Google" "c:\xampp\htdocs\Virtual Tour\frontend\student-login.html"
```

If no output, the file wasn't updated properly.

---

## 12. Enable Debug Logging

Add this to the top of `frontend/js/student-login.js` to see what's happening:

```javascript
console.log('Login page loaded');
console.log('API Base URL:', window.API_BASE_URL || '/api');
console.log('Google button href:', document.querySelector('a[href*="google"]')?.href);
console.log('GitHub button href:', document.querySelector('a[href*="github"]')?.href);
```

Then check browser console (F12) for these messages.

---

## Quick Checklist

- [ ] Backend server running on port 3000
- [ ] MongoDB running on port 27017
- [ ] XAMPP Apache running
- [ ] Browser cache cleared (Ctrl+F5)
- [ ] Accessing correct URL: `http://localhost/Virtual%20Tour/frontend/student-login.html`
- [ ] No errors in browser console (F12)
- [ ] No errors in server console
- [ ] Google/GitHub buttons visible on page
- [ ] Clicking buttons redirects to provider login

---

## Still Not Working?

1. Check server console for error messages
2. Check browser console (F12) for error messages
3. Verify all services are running:
   ```bash
   netstat -ano | findstr :3000
   netstat -ano | findstr :27017
   netstat -ano | findstr :80
   ```
4. Try the complete reset procedure above
5. Check file paths are correct
6. Ensure no typos in .env file

---

## Support

If you're still having issues:
1. Share the error message from server console
2. Share the error message from browser console (F12)
3. Confirm which services are running
4. Verify file paths are correct
