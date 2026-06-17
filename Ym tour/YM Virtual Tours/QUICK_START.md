# YM College Virtual Tour - Quick Start Guide

## 🚀 Get Started in 5 Minutes!

---

## Step 1: Install Dependencies (1 minute)

```bash
cd "c:\Users\dahal\Downloads\Ym tour\YM Virtual Tours"
npm install
```

---

## Step 2: Start MongoDB (30 seconds)

Open a new terminal and run:
```bash
mongod
```

Keep this terminal running.

---

## Step 3: Start the Server (30 seconds)

In your project terminal:
```bash
npm start
```

You should see:
```
╔═══════════════════════════════════════════════════════╗
║   🎓 Virtual Tour Application Server                 ║
║   🚀 Server running on port 5000                     ║
╚═══════════════════════════════════════════════════════╝
```

---

## Step 4: Open Your Browser (30 seconds)

Visit these URLs:

### 🏠 **Homepage**
```
http://localhost:5000/index.html
```

### 🌐 **360° Virtual Tour**
```
http://localhost:5000/virtual-tour.html
```

### 🎓 **Student Login**
```
http://localhost:5000/login.html
```

### 👨‍💼 **Admin Login**
```
http://localhost:5000/admin/login.html
```

---

## Step 5: Explore Features (2 minutes)

### Try the Virtual Tour:
1. Click "Start 360° Tour" on homepage
2. Use mouse to look around
3. Click hotspots to navigate
4. Click "Ask SrIsh" to chat
5. Try voice command: "show library"

### Test the Chatbot:
1. Click "Ask SrIsh" button
2. Try: "Tell me about courses"
3. Try: "How do I apply?"
4. Click quick action buttons

### Check Analytics (Admin):
1. Go to admin login
2. Create admin user (see below)
3. View analytics dashboard

---

## 🔑 Create Admin User

Run this command:
```bash
npm run create-admin
```

Or use API:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@ymcollege.edu.in",
    "password": "admin123",
    "role": "admin"
  }'
```

**Admin Credentials:**
- Email: `admin@ymcollege.edu.in`
- Password: `admin123`

---

## 📱 Test Student Features

### Register as Student:
1. Go to: http://localhost:5000/login.html
2. Click "Student" tab
3. Enter email and password
4. Click "Send OTP"
5. Check server console for OTP code
6. Enter OTP and login

### Explore Student Dashboard:
1. After login, go to: http://localhost:5000/student-dashboard.html
2. View tour progress
3. See bookmarked locations
4. Check recent activity

---

## 🎯 Quick Feature Checklist

Try these features:

- [ ] Navigate 360° tour
- [ ] Use Previous/Next buttons
- [ ] Toggle fullscreen
- [ ] Chat with SrIsh
- [ ] Use voice command
- [ ] Click "Apply for Admission"
- [ ] Bookmark a location (when logged in)
- [ ] View student dashboard
- [ ] Check admin analytics
- [ ] Export analytics data

---

## 🔧 Common Issues

### MongoDB not starting?
```bash
# Windows: Start MongoDB service
net start MongoDB

# Or run manually:
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"
```

### Port 5000 already in use?
Change port in `.env`:
```env
PORT=3000
```

### Virtual tour not loading?
- Check browser console (F12)
- Ensure Pannellum CDN is accessible
- Try hard refresh (Ctrl+F5)

### Chatbot not responding?
- Check `chatbot.js` is loaded
- Verify no JavaScript errors
- Test with simple queries first

---

## 📂 Project Structure Overview

```
YM Virtual Tours/
├── frontend/              # All HTML, CSS, JS files
│   ├── virtual-tour.html  # 360° tour page ⭐
│   ├── index.html         # Homepage
│   ├── student-dashboard.html  # Student portal ⭐
│   ├── admin/             # Admin pages
│   │   └── analytics.html # Analytics dashboard ⭐
│   ├── css/               # Stylesheets
│   └── js/                # JavaScript files
│       ├── virtual-tour.js   # Tour logic ⭐
│       ├── chatbot.js        # AI chatbot ⭐
│       └── student-dashboard.js  # Dashboard logic ⭐
├── backend/               # Server-side code
│   ├── models/            # Database schemas
│   │   ├── TourAnalytics.js  # Analytics tracking ⭐
│   │   └── TourProgress.js   # User progress ⭐
│   ├── controllers/       # Business logic
│   ├── routes/            # API endpoints
│   └── server.js          # Main server file
└── uploads/               # File uploads
```

⭐ = New files created for YM College project

---

## 🎨 Customization Quick Tips

### 1. Add Your 360° Images
Edit `frontend/js/virtual-tour.js`:
```javascript
panorama: 'images/panoramas/your-image.jpg'
```

### 2. Update College Info
Edit `frontend/index.html`:
- Contact details
- Social media links
- College description

### 3. Customize Colors
Edit `frontend/css/virtual-tour.css`:
```css
:root {
    --primary-color: #2c5aa0;  /* Your color */
    --accent-color: #f39c12;   /* Your color */
}
```

### 4. Add More Chatbot Responses
Edit `frontend/js/chatbot.js`:
```javascript
const chatbotResponses = {
    yourTopic: {
        keywords: ['keyword1', 'keyword2'],
        response: 'Your response here'
    }
}
```

---

## 📊 View Analytics

### Student Analytics:
1. Login as student
2. Go to dashboard
3. See your tour progress
4. View visited locations
5. Check completion percentage

### Admin Analytics:
1. Login as admin
2. Go to analytics page
3. View visitor trends
4. See popular locations
5. Check chatbot queries
6. Export data as CSV

---

## 🌐 Access URLs Reference

| Page | URL | Auth Required |
|------|-----|---------------|
| Homepage | `/index.html` | No |
| 360° Tour | `/virtual-tour.html` | No |
| Student Login | `/login.html` | No |
| Student Dashboard | `/student-dashboard.html` | Yes (Student) |
| Admin Login | `/admin/login.html` | No |
| Admin Dashboard | `/admin/dashboard.html` | Yes (Admin) |
| Admin Analytics | `/admin/analytics.html` | Yes (Admin) |
| Programs | `/tours.html` | No |
| Blogs | `/blogs.html` | No |
| Student Voice | `/student.html` | No |

---

## 💡 Pro Tips

1. **Use Keyboard Shortcuts in Tour:**
   - Arrow Left/Right: Navigate locations
   - F: Toggle fullscreen
   - Esc: Close chatbot

2. **Voice Commands:**
   - "Show [location name]"
   - "Tell me about courses"
   - "How do I apply?"

3. **Bookmark Locations:**
   - Login as student
   - Visit tour
   - Click bookmark icon
   - Access from dashboard

4. **Track Everything:**
   - All interactions are tracked
   - View in admin analytics
   - Export for reports

---

## 🎯 Next Steps

After getting started:

1. **Add Real Images:**
   - Capture 360° photos of campus
   - Replace placeholder images
   - Update hotspot positions

2. **Customize Content:**
   - Update college information
   - Add actual courses
   - Update contact details

3. **Test Everything:**
   - Try all features
   - Test on mobile
   - Check different browsers

4. **Deploy to Production:**
   - Setup MongoDB Atlas
   - Configure domain
   - Add SSL certificate
   - Deploy to hosting

---

## 📞 Need Help?

**Documentation:**
- `README.md` - Main documentation
- `YM_COLLEGE_PROJECT_GUIDE.md` - Complete guide
- `IMPLEMENTATION_SUMMARY.md` - What's built
- `TROUBLESHOOTING.md` - Common issues

**Contact:**
- Email: info@ymcollege.edu.in
- Check server console for errors
- Check browser console (F12)

---

## ✅ You're All Set!

Your YM College Virtual Tour platform is now running with:

✅ 360° Virtual Tours
✅ AI Chatbot (SrIsh)
✅ Student Portal
✅ Admin Analytics
✅ Progress Tracking
✅ Bookmark System
✅ Direct Admission Link

**Enjoy exploring! 🎓🌟**

---

**Quick Commands:**

```bash
# Start everything
npm start

# Development mode (auto-reload)
npm run dev

# Create admin user
npm run create-admin

# Stop server
Ctrl + C
```

---

**Last Updated:** October 31, 2024
**Version:** 2.0
**Status:** Ready to Use! 🚀
