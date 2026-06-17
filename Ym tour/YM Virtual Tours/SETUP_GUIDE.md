# Virtual Tour Application - Complete Setup Guide

## Project Overview
This is a full-stack Virtual Tour application with:
- **Email OTP Login** - Passwordless authentication via OTP
- **Social Login** - Google, GitHub, and Apple Sign-In
- **Student Portal** - View tours, book appointments, write reviews
- **Admin Dashboard** - Manage tours, appointments, blogs, testimonials
- **Appointment Booking** - Schedule campus tours
- **Blog System** - Share campus stories and updates

---

## Prerequisites
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MongoDB** (local or Atlas) - [Download](https://www.mongodb.com/try/download/community)
- **XAMPP** - Apache web server for frontend
- **Git** (optional)

---

## Installation & Setup

### 1. Backend Setup

#### Step 1: Install Dependencies
```bash
cd "c:\xampp\htdocs\Virtual Tour"
npm install
```

#### Step 2: Configure Environment Variables
Edit `.env` file in the project root:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/virtual-tour-db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d

# Base URL (for OAuth callbacks)
BASE_URL=http://localhost:3000

# Frontend URL (for CORS and OAuth redirects)
FRONTEND_URL=http://localhost/Virtual%20Tour/frontend

# OAuth Configuration (Google)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# OAuth Configuration (GitHub)
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here

# OAuth Configuration (Apple)
APPLE_CLIENT_ID=your_apple_client_id_here
APPLE_TEAM_ID=your_apple_team_id_here
APPLE_KEY_ID=your_apple_key_id_here
APPLE_PRIVATE_KEY=your_apple_private_key_here

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

#### Step 3: Start MongoDB
```bash
# Windows - if installed locally
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string
```

#### Step 4: Start Backend Server
```bash
npm start
```

You should see:
```
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🎓 Virtual Tour Application Server                 ║
║                                                       ║
║   🚀 Server running on port 3000                     ║
║   🌍 Environment: development                        ║
║   📡 API Base: http://localhost:3000/api             ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
```

---

### 2. Frontend Setup

#### Step 1: Start XAMPP Apache
1. Open XAMPP Control Panel
2. Click "Start" next to Apache
3. Verify it's running on port 80

#### Step 2: Access Frontend
Open your browser and navigate to:
```
http://localhost/Virtual%20Tour/frontend/index.html
```

---

## Authentication Flows

### Email OTP Login
1. Go to: `http://localhost/Virtual%20Tour/frontend/student-login.html`
2. Enter email and password
3. Click "Send OTP"
4. Check server console for OTP code (e.g., `[OTP] user@example.com: 123456`)
5. Enter the 6-digit code
6. Click "Login"

**Note:** OTP codes expire after 5 minutes. For production, integrate SMTP (Gmail, SendGrid, etc.)

### Google Sign-In
1. Go to: `http://localhost/Virtual%20Tour/frontend/student-login.html`
2. Click "Continue with Google"
3. You'll be redirected to Google's login page
4. After consent, you'll be logged in automatically

**Setup Required:**
- Create a Google OAuth app: https://console.cloud.google.com/
- Add redirect URI: `http://localhost:3000/api/auth/oauth/google/callback`
- Copy Client ID and Secret to `.env`

### GitHub Sign-In
1. Go to: `http://localhost/Virtual%20Tour/frontend/student-login.html`
2. Click "Continue with GitHub"
3. You'll be redirected to GitHub's login page
4. After authorization, you'll be logged in automatically

**Setup Required:**
- Create a GitHub OAuth app: https://github.com/settings/developers
- Add redirect URI: `http://localhost:3000/api/auth/oauth/github/callback`
- Copy Client ID and Secret to `.env`

### Apple Sign-In
- Currently shows a setup notice
- Requires additional configuration (service ID, team ID, key ID, private key)
- Contact support for Apple Sign-In setup

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/otp/request` - Request OTP for email
- `POST /api/auth/otp/verify` - Verify OTP and login
- `GET /api/auth/oauth/:provider` - Start OAuth flow (google, github)
- `GET /api/auth/oauth/:provider/callback` - OAuth callback handler
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Appointments
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments/:id` - Get appointment details
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

### Blogs
- `GET /api/blogs` - Get all blogs
- `POST /api/blogs` - Create blog (admin)
- `GET /api/blogs/:id` - Get blog details
- `PUT /api/blogs/:id` - Update blog (admin)
- `DELETE /api/blogs/:id` - Delete blog (admin)

### Testimonials
- `GET /api/testimonials` - Get all testimonials
- `POST /api/testimonials` - Create testimonial
- `GET /api/testimonials/:id` - Get testimonial details

### Highlights
- `GET /api/highlights` - Get all highlights
- `POST /api/highlights` - Create highlight (admin)
- `PUT /api/highlights/:id` - Update highlight (admin)
- `DELETE /api/highlights/:id` - Delete highlight (admin)

---

## Project Structure

```
Virtual Tour/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Auth logic (OTP, OAuth)
│   │   ├── appointmentController.js
│   │   ├── blogController.js
│   │   ├── testimonialController.js
│   │   └── highlightController.js
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── errorHandler.js
│   │   ├── upload.js
│   │   └── validator.js
│   ├── models/
│   │   ├── User.js              # User schema (with provider fields)
│   │   ├── Appointment.js
│   │   ├── Blog.js
│   │   ├── Testimonial.js
│   │   └── CampusHighlight.js
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints (OTP, OAuth)
│   │   ├── appointmentRoutes.js
│   │   ├── blogRoutes.js
│   │   ├── testimonialRoutes.js
│   │   ├── highlightRoutes.js
│   │   └── publicRoutes.js
│   └── server.js                # Express app entry point
├── frontend/
│   ├── admin/
│   │   ├── css/
│   │   ├── js/
│   │   ├── login.html
│   │   ├── dashboard.html
│   │   └── appointments.html
│   ├── css/
│   │   ├── style.css
│   │   └── student.css
│   ├── js/
│   │   ├── config.js
│   │   ├── api.js
│   │   ├── student-login.js     # OTP & OAuth handlers
│   │   ├── student-register.js
│   │   ├── student.js
│   │   ├── appointment.js
│   │   ├── blogs.js
│   │   └── tours.js
│   ├── index.html               # Home page
│   ├── student-login.html       # Login with OTP/OAuth
│   ├── student-register.html
│   ├── student.html
│   ├── appointment.html
│   ├── blogs.html
│   └── tours.html
├── uploads/                     # File uploads directory
├── .env                         # Environment variables
├── package.json
└── README.md
```

---

## Troubleshooting

### Backend won't start
- **Error:** `Cannot find module 'axios'`
  - Solution: `npm install axios querystring`
- **Error:** `MongoDB connection failed`
  - Solution: Ensure MongoDB is running (`mongod` command)
- **Error:** `Port 3000 already in use`
  - Solution: Change PORT in `.env` or kill process on port 3000

### Frontend shows old login page
- **Solution:** Hard refresh browser (Ctrl+F5)
- Clear browser cache: DevTools → Application → Clear storage
- Try incognito/private window

### OAuth buttons don't work
- **Solution:** Verify `.env` has correct CLIENT_ID and CLIENT_SECRET
- Check redirect URIs match exactly in provider dashboards
- Ensure backend is running on port 3000

### OTP not appearing
- **Solution:** Check server console for `[OTP]` log messages
- Verify email is valid format
- OTP expires after 5 minutes

---

## Development Commands

```bash
# Start backend server
npm start

# Start with auto-reload (requires nodemon)
npm run dev

# Create admin user
npm run create-admin

# Run both backend and frontend (requires concurrently)
npm run dev:full
```

---

## Production Deployment

### Before deploying:
1. Change `JWT_SECRET` to a strong random string
2. Set `NODE_ENV=production`
3. Configure real SMTP for email OTP
4. Use MongoDB Atlas instead of local MongoDB
5. Set up proper OAuth redirect URIs for production domain
6. Enable HTTPS (SSL/TLS)
7. Configure CORS for production domain

### Deployment platforms:
- **Backend:** Heroku, AWS, DigitalOcean, Railway
- **Frontend:** Netlify, Vercel, GitHub Pages, AWS S3
- **Database:** MongoDB Atlas, AWS DocumentDB

---

## Support & Documentation

- **Express.js:** https://expressjs.com/
- **MongoDB:** https://docs.mongodb.com/
- **JWT:** https://jwt.io/
- **OAuth 2.0:** https://oauth.net/2/
- **Google OAuth:** https://developers.google.com/identity/protocols/oauth2
- **GitHub OAuth:** https://docs.github.com/en/developers/apps/building-oauth-apps

---

## License
ISC

---

## Last Updated
2024
