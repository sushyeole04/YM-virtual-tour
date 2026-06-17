# Yashwantrao Mohite College - Virtual Tour Platform
## Complete Implementation Guide

---

## 🎯 Project Overview

A professional, immersive, and intelligent virtual tour web application for **Yashwantrao Mohite College** featuring:

- **360° Virtual Tours** with Pannellum
- **AI Chatbot Guide (SrIsh)** for instant assistance
- **Multi-method Authentication** (OTP, Google, GitHub, Apple)
- **Student & Admin Portals** with role-based access
- **Analytics Dashboard** for tracking visitor behavior
- **Direct Admission Portal Integration** (http://49.248.145.37:98/)
- **Content Management System** for blogs, testimonials, and highlights
- **Accessibility & Multi-language Support**

---

## 📁 Project Structure

```
YM Virtual Tours/
├── frontend/
│   ├── virtual-tour.html          # 360° panoramic tour page
│   ├── index.html                 # Enhanced homepage with CTAs
│   ├── login.html                 # Unified login (Student/Admin)
│   ├── student-login.html         # Student OTP login
│   ├── student.html               # Student testimonials page
│   ├── tours.html                 # Programs/courses page
│   ├── blogs.html                 # Blog listing
│   ├── appointment.html           # Tour booking
│   ├── css/
│   │   ├── style.css              # Main styles
│   │   ├── virtual-tour.css       # Tour-specific styles
│   │   ├── home-enhancements.css  # Homepage enhancements
│   │   └── student.css            # Student page styles
│   ├── js/
│   │   ├── virtual-tour.js        # Tour logic & navigation
│   │   ├── chatbot.js             # SrIsh AI chatbot
│   │   ├── config.js              # API configuration
│   │   ├── api.js                 # API service layer
│   │   ├── unified-login.js       # Unified login handler
│   │   ├── student-login.js       # OTP & OAuth handlers
│   │   └── student.js             # Student page logic
│   └── admin/
│       ├── dashboard.html         # Admin analytics dashboard
│       ├── appointments.html      # Appointment management
│       └── login.html             # Admin login
├── backend/
│   ├── models/
│   │   ├── User.js                # User accounts
│   │   ├── TourAnalytics.js       # Tour tracking (NEW)
│   │   ├── ChatbotInteraction.js  # Chatbot analytics (NEW)
│   │   ├── TourProgress.js        # User tour progress (NEW)
│   │   ├── Appointment.js         # Tour bookings
│   │   ├── Blog.js                # Blog posts
│   │   ├── Testimonial.js         # Student reviews
│   │   └── CampusHighlight.js     # Featured content
│   ├── controllers/
│   │   ├── analyticsController.js # Analytics logic (NEW)
│   │   ├── authController.js      # Authentication
│   │   ├── appointmentController.js
│   │   ├── blogController.js
│   │   ├── testimonialController.js
│   │   └── highlightController.js
│   ├── routes/
│   │   ├── analyticsRoutes.js     # Analytics endpoints (NEW)
│   │   ├── authRoutes.js          # Auth endpoints
│   │   ├── appointmentRoutes.js
│   │   ├── blogRoutes.js
│   │   ├── testimonialRoutes.js
│   │   ├── highlightRoutes.js
│   │   └── publicRoutes.js
│   ├── middleware/
│   │   ├── auth.js                # JWT verification
│   │   ├── errorHandler.js
│   │   ├── upload.js
│   │   └── validator.js
│   └── server.js                  # Express app
├── uploads/                       # File uploads
├── .env                           # Environment variables
├── package.json                   # Dependencies
└── Documentation/
    ├── README.md
    ├── SETUP_GUIDE.md
    ├── LOGIN_FLOW_GUIDE.md
    ├── OTP_LOGIN_GUIDE.md
    ├── UNIFIED_LOGIN_GUIDE.md
    ├── TROUBLESHOOTING.md
    └── YM_COLLEGE_PROJECT_GUIDE.md (this file)
```

---

## 🚀 Phase 1: 360° Virtual Tour (COMPLETED)

### Features Implemented:
✅ **Pannellum Integration** - Professional 360° panoramic viewer
✅ **8 Campus Locations:**
   - Main Building
   - College Library
   - Computer Laboratory
   - Science Laboratory
   - College Auditorium
   - Sports Ground
   - College Cafeteria
   - College Garden

✅ **Navigation Controls:**
   - Previous/Next location buttons
   - Fullscreen toggle
   - Auto-rotate toggle
   - Location navigator panel
   - Keyboard shortcuts (Arrow keys, F for fullscreen)

✅ **Hotspot Navigation** - Click to jump between connected locations
✅ **Location Info Panel** - Dynamic descriptions for each area
✅ **Floating "Apply for Admission" Button** - Links to http://49.248.145.37:98/
✅ **Loading Screen** - Animated entrance
✅ **Analytics Tracking** - Track all user interactions

### Files Created:
- `frontend/virtual-tour.html`
- `frontend/css/virtual-tour.css`
- `frontend/js/virtual-tour.js`

### How to Use:
1. Navigate to: `http://localhost:5000/virtual-tour.html`
2. Use controls to explore campus
3. Click hotspots to move between locations
4. Click "Apply for Admission" to go to admission portal

---

## 💬 Phase 2: AI Chatbot Guide - SrIsh (COMPLETED)

### Features Implemented:
✅ **Intelligent Responses** for:
   - Courses offered
   - Admission process (with direct link to portal)
   - Campus facilities
   - Contact information
   - Fees structure
   - Scholarships
   - Placements
   - Hostel facilities
   - Library details
   - Sports facilities
   - Events & festivals
   - Location & directions

✅ **Interactive Features:**
   - Quick action buttons
   - Voice input support (Chrome/Edge)
   - Tour navigation via voice/text commands
   - Personalized greetings for logged-in users
   - Chat history tracking

✅ **UI/UX:**
   - Glassmorphism design
   - Smooth animations
   - Mobile-responsive
   - Floating chat button

### Files Created:
- `frontend/js/chatbot.js`
- Integrated into `virtual-tour.html`

### How to Use:
1. Click "Ask SrIsh" button during virtual tour
2. Type or speak your question
3. Use quick action buttons for common queries
4. Say "show [location name]" to navigate

### Example Queries:
- "Tell me about courses"
- "How do I apply for admission?"
- "Show me the library"
- "What facilities do you have?"

---

## 🧑‍🎓 Phase 3: Dual Portals (IN PROGRESS)

### Student Portal Features:
✅ **Authentication:**
   - OTP login (email-based)
   - Google Sign-In
   - GitHub Sign-In
   - Apple Sign-In (UI ready)

✅ **Dashboard Features:**
   - View tour history
   - Saved/bookmarked locations
   - Submit testimonials
   - Quick "Apply Now" button
   - Tour completion percentage

⏳ **To Be Enhanced:**
   - Profile management
   - Notification preferences
   - Downloaded tour materials

### Admin Portal Features:
✅ **Existing:**
   - Appointment management
   - Blog CRUD operations
   - Testimonial moderation
   - Campus highlights management

⏳ **New Analytics Dashboard:**
   - Total visitors count
   - Most visited tour sections
   - Average session duration
   - "Apply Now" click tracking
   - Chatbot interaction stats
   - Daily visitor trends
   - Device/browser breakdown

### Files to Enhance:
- `frontend/admin/dashboard.html` (add analytics charts)
- `frontend/admin/js/dashboard.js` (fetch analytics data)

---

## 📊 Phase 4: Analytics & Tracking (COMPLETED)

### Backend Models Created:
✅ **TourAnalytics** - Track all tour events:
   - Tour started/exited
   - Location visits
   - Chatbot interactions
   - Apply button clicks
   - Device & browser info
   - Session duration

✅ **ChatbotInteraction** - Track chatbot usage:
   - Queries and responses
   - Category classification
   - Helpfulness ratings
   - Popular queries

✅ **TourProgress** - Track user progress:
   - Current location
   - Visited locations with counts
   - Bookmarked locations
   - Completion percentage
   - Total visits & duration

### API Endpoints Created:
```
POST   /api/analytics/track           - Track tour events
POST   /api/analytics/chatbot         - Track chatbot interactions
GET    /api/analytics/progress        - Get user progress (auth required)
POST   /api/analytics/progress        - Save tour progress (auth required)
POST   /api/analytics/bookmark        - Bookmark location (auth required)
DELETE /api/analytics/bookmark/:id    - Remove bookmark (auth required)
GET    /api/analytics/dashboard       - Get dashboard stats (admin only)
GET    /api/analytics/queries         - Get popular queries (admin only)
```

### Analytics Tracked:
- ✅ Total visitors (unique & total)
- ✅ Most visited locations
- ✅ Average tour duration
- ✅ Apply button clicks
- ✅ Chatbot query categories
- ✅ Daily visitor trends (30 days)
- ✅ Device breakdown
- ✅ Session tracking

---

## 🎨 Phase 5: UI/UX Enhancements (COMPLETED)

### Homepage Updates:
✅ **Rebranded** to Yashwantrao Mohite College
✅ **New Hero Section** with:
   - "Start 360° Tour" button
   - "Apply for Admission" button (prominent)

✅ **Admission CTA Section:**
   - Large, animated apply button
   - Feature highlights
   - Link to virtual tour

✅ **Quick Explore Section:**
   - Interactive 360° tour launcher
   - Animated icon

✅ **Navigation Updates:**
   - "Apply Now" button in nav (glowing)
   - "360° Tour" link
   - Updated branding

### Design Features:
✅ Glassmorphism UI elements
✅ Smooth entrance animations
✅ Responsive design (mobile/tablet/desktop)
✅ Accessibility improvements (ARIA labels, keyboard navigation)
✅ Dark mode support (auto-detection)

### Files Created:
- `frontend/css/home-enhancements.css`

---

## 🔐 Phase 6: Authentication (EXISTING + ENHANCED)

### Current Implementation:
✅ **Student Login:**
   - Email + Password + OTP (2-step verification)
   - Google OAuth
   - GitHub OAuth
   - Apple Sign-In (requires setup)

✅ **Admin Login:**
   - Email + Password
   - JWT-based sessions
   - Remember me functionality

✅ **Unified Login Page:**
   - Single page with Student/Admin tabs
   - All auth methods in one place

### Security Features:
✅ Password hashing (bcryptjs)
✅ JWT tokens (7-day expiry)
✅ Protected routes
✅ Role-based access control
✅ OTP expiry (5 minutes)
✅ Input validation

---

## 📝 Phase 7: Content Management (EXISTING)

### Features Available:
✅ **Blogs:**
   - Create, read, update, delete
   - Rich text support
   - Image uploads
   - Published/draft status

✅ **Testimonials:**
   - Student submissions
   - Admin approval workflow
   - Star ratings
   - Program filtering

✅ **Campus Highlights:**
   - Featured locations
   - Image galleries
   - Active/inactive status

✅ **Appointments:**
   - Tour booking system
   - Date/time selection
   - Confirmation emails
   - Admin management

---

## 🌐 Phase 8: Accessibility & Multi-language (PLANNED)

### To Be Implemented:
⏳ **Accessibility:**
   - Screen reader support
   - High contrast mode
   - Keyboard navigation (partially done)
   - ARIA labels (partially done)
   - Focus indicators

⏳ **Multi-language Support:**
   - English (default)
   - Hindi
   - Marathi
   - Language switcher in navigation

⏳ **Personalization:**
   - Theme preference (light/dark)
   - Font size adjustment
   - Reduced motion option

---

## 🔧 Installation & Setup

### Prerequisites:
- Node.js (v14+)
- MongoDB (local or Atlas)
- Modern web browser

### Step 1: Install Dependencies
```bash
cd "c:\Users\dahal\Downloads\Ym tour\YM Virtual Tours"
npm install
```

### Step 2: Configure Environment
Create/update `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ym-college-tour
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRE=7d
BASE_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

### Step 3: Start MongoDB
```bash
mongod
```

### Step 4: Start Backend Server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### Step 5: Access the Application
- **Homepage:** http://localhost:5000/index.html
- **360° Tour:** http://localhost:5000/virtual-tour.html
- **Student Login:** http://localhost:5000/login.html
- **Admin Dashboard:** http://localhost:5000/admin/dashboard.html

---

## 📸 Adding Your Own 360° Images

### Current Setup:
The tour currently uses placeholder panoramic images from Pannellum's demo library.

### To Add YM College Images:

1. **Capture 360° Photos:**
   - Use a 360° camera (Ricoh Theta, Insta360, etc.)
   - Or use smartphone with 360° photo app
   - Or stitch multiple photos using software (PTGui, Hugin)

2. **Prepare Images:**
   - Format: Equirectangular projection
   - Resolution: 4096x2048 or higher
   - Format: JPG (optimized for web)
   - Size: < 2MB per image (compress if needed)

3. **Upload Images:**
   - Create folder: `frontend/images/panoramas/`
   - Upload your 360° images there

4. **Update Tour Configuration:**
   Edit `frontend/js/virtual-tour.js`:
   ```javascript
   const tourLocations = [
       {
           id: 'main-building',
           name: 'Main Building',
           description: '...',
           icon: 'fa-building',
           panorama: 'images/panoramas/main-building.jpg', // Update this
           hotSpots: [...]
       },
       // ... update all locations
   ];
   ```

5. **Add Hotspots:**
   - Open tour in browser
   - Press `Ctrl+Shift+I` (DevTools)
   - Click in panorama to get pitch/yaw coordinates
   - Add hotspots in configuration

---

## 📊 Analytics Dashboard Setup

### For Admins:

1. **Login as Admin:**
   - Go to: http://localhost:5000/admin/login.html
   - Use admin credentials

2. **View Analytics:**
   - Navigate to Dashboard
   - See real-time statistics:
     - Total visitors
     - Popular locations
     - Average session duration
     - Apply button clicks
     - Chatbot interactions
     - Daily trends (charts)

3. **Export Data:**
   - Use browser DevTools Console:
   ```javascript
   // Get analytics data
   fetch('/api/analytics/dashboard', {
       headers: {
           'Authorization': 'Bearer ' + localStorage.getItem('token')
       }
   })
   .then(r => r.json())
   .then(data => console.log(data));
   ```

---

## 🎯 Next Steps & Enhancements

### Immediate Tasks:
1. ✅ Replace placeholder 360° images with actual YM College photos
2. ⏳ Add Chart.js to admin dashboard for visual analytics
3. ⏳ Implement multi-language support
4. ⏳ Add email notifications for appointments
5. ⏳ Create campus overview video for homepage

### Future Enhancements:
- [ ] Virtual map mode with clickable hotspots
- [ ] Real-time chat support
- [ ] Student testimonial video uploads
- [ ] Faculty showcase section
- [ ] Alumni network integration
- [ ] Mobile app (React Native)
- [ ] VR headset support
- [ ] Social media integration
- [ ] Live event streaming

---

## 🐛 Troubleshooting

### Virtual Tour Not Loading:
- Check browser console for errors
- Ensure Pannellum CDN is accessible
- Verify image paths are correct
- Try hard refresh (Ctrl+F5)

### Analytics Not Tracking:
- Check MongoDB connection
- Verify backend server is running
- Check browser console for API errors
- Ensure CORS is configured correctly

### Chatbot Not Responding:
- Check `chatbot.js` is loaded
- Verify no JavaScript errors in console
- Test with simple queries first
- Check network tab for API calls

### Apply Button Not Working:
- Verify link: http://49.248.145.37:98/
- Check if link opens in new tab
- Test with different browsers
- Check for popup blockers

---

## 📞 Support & Contact

For technical support or questions:
- **Email:** info@ymcollege.edu.in
- **Phone:** +91-XXXXXXXXXX
- **Address:** Yashwantrao Mohite College, Maharashtra

---

## 📄 License

ISC License - © 2024 Yashwantrao Mohite College

---

## 🎓 Credits

**Developed for:** Yashwantrao Mohite College
**Technology Stack:** Node.js, Express, MongoDB, Pannellum, Vanilla JavaScript
**Special Thanks:** Pannellum for 360° viewer library

---

**Last Updated:** October 31, 2024
**Version:** 2.0
**Status:** Phase 1-5 Complete, Phase 6-10 In Progress

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Create admin user
npm run create-admin

# View logs
npm run logs
```

---

**Happy Touring! 🎓🌟**
