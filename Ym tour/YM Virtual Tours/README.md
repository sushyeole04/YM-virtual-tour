# YM College Virtual Tour - Full-Stack Application

A comprehensive full-stack web application for Yashwantrao Mohite College featuring immersive 360° virtual tours, AI chatbot guide, and complete analytics system with **PHP + MySQL** backend.

## 🎉 **NEW: Migrated to PHP + MySQL Backend!**

This project now runs on **PHP + MySQL** instead of Node.js + MongoDB, making it easier to deploy on shared hosting and XAMPP environments.

## ✨ Features

### 🌐 Public Features
- 🎥 **360° Virtual Tour** - Immersive Pannellum-powered campus exploration
- 🤖 **AI Chatbot (SrIsh)** - Intelligent guide with voice input support
- 🏛️ Interactive campus highlights gallery
- 💬 Student testimonials showcase
- 📅 Online appointment booking system
- 📱 Fully responsive design
- 🎨 Modern glassmorphism UI
- 🎓 Direct admission portal integration

### 👨‍🎓 Student Features
- 📊 Personal dashboard with tour statistics
- 📍 Tour progress tracking with completion percentage
- 🔖 Bookmark favorite locations
- 📈 Recent activity feed
- ⚙️ Profile management
- 🎯 Quick actions (Continue Tour, Apply, Review)

### 👨‍💼 Admin Features
- 🔐 Secure JWT-based authentication with OTP
- 📊 Comprehensive analytics dashboard
- 📈 Real-time visitor statistics with Chart.js
- 🗺️ Popular locations tracking
- 💬 Chatbot query analysis
- 📋 Appointment management
- ✍️ Blog management (CRUD operations)
- ⭐ Testimonial moderation
- 🏫 Campus highlights management
- 📥 CSV export functionality

## 🛠️ Technology Stack

### Backend (PHP + MySQL)
- **Language:** PHP 7.4+
- **Database:** MySQL 5.7+ with PDO
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** bcrypt password hashing, prepared statements
- **Server:** Apache with mod_rewrite
- **CORS:** Configured for cross-origin requests

### Frontend
- **HTML5, CSS3, JavaScript (ES6+)**
- **Pannellum** - 360° panoramic viewer
- **Chart.js** - Analytics visualizations
- **Font Awesome** - Icons
- **AJAX/Fetch API** - Dynamic content
- **Responsive** design with mobile-first approach
- **Glassmorphism** UI effects

## 🚀 Installation

### Prerequisites
- **XAMPP** (includes Apache + MySQL + PHP)
- **Web Browser** (Chrome, Firefox, Edge recommended)
- **Text Editor** (VS Code, Sublime, etc.)

### Quick Setup (3 Steps)

**Step 1: Install XAMPP**
```bash
Download from: https://www.apachefriends.org/
Install to: C:\xampp
```

**Step 2: Setup Database**
```bash
1. Start XAMPP Control Panel
2. Start Apache and MySQL
3. Open: http://localhost/phpmyadmin
4. Import: php-backend/database/schema.sql
```

**Step 3: Copy Project**
```bash
Copy entire project to: C:\xampp\htdocs\ym-college-tour\
```

### Detailed Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd "c:\xampp\htdocs\Virtual Tour"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env` file and update the values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/virtual-tour-db
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=7d
   ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Default connection: `mongodb://localhost:27017`

5. **Run the application**
   
   **Development mode (with auto-reload):**
   ```bash
   npm run dev
   ```
   
   **Production mode:**
   ```bash
   npm start
   ```

6. **Access the application**
   - Frontend: `http://localhost:5000`
   - API: `http://localhost:5000/api`
   - Admin Panel: `http://localhost:5000/admin/login.html`

## Project Structure

```
virtual-tour-app/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── appointmentController.js
│   │   ├── blogController.js
│   │   ├── testimonialController.js
│   │   └── highlightController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Appointment.js
│   │   ├── Blog.js
│   │   ├── Testimonial.js
│   │   └── CampusHighlight.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── blogRoutes.js
│   │   ├── testimonialRoutes.js
│   │   ├── highlightRoutes.js
│   │   └── publicRoutes.js
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── errorHandler.js      # Error handling
│   │   ├── upload.js            # File upload
│   │   └── validator.js         # Input validation
│   └── server.js                # Main server file
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── config.js            # API configuration
│   │   ├── api.js               # API service layer
│   │   ├── main.js              # Homepage logic
│   │   └── appointment.js       # Appointment form
│   ├── admin/
│   │   ├── css/
│   │   │   └── admin.css
│   │   ├── js/
│   │   │   ├── login.js
│   │   │   ├── auth.js
│   │   │   ├── dashboard.js
│   │   │   └── appointments.js
│   │   ├── login.html
│   │   ├── dashboard.html
│   │   └── appointments.html
│   ├── index.html
│   └── appointment.html
├── uploads/                     # File uploads directory
├── .env                         # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new admin
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout

### Appointments (Public)
- `POST /api/appointments` - Create appointment

### Appointments (Admin)
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get single appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment
- `GET /api/appointments/stats` - Get statistics

### Public Content
- `GET /api/public/blogs` - Get published blogs
- `GET /api/public/testimonials` - Get approved testimonials
- `GET /api/public/highlights` - Get active highlights

### Admin Content Management
- Blogs: `GET, POST, PUT, DELETE /api/blogs`
- Testimonials: `GET, POST, PUT, DELETE /api/testimonials`
- Highlights: `GET, POST, PUT, DELETE /api/highlights`

## Creating First Admin User

Use an API client (Postman, Insomnia, or curl) to create the first admin:

```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@virtualtour.edu",
  "password": "admin123",
  "role": "admin"
}
```

**Important:** In production, restrict the register endpoint to prevent unauthorized admin creation.

## Default Login Credentials

After creating an admin user, login at:
- URL: `http://localhost:5000/admin/login.html`
- Email: `admin@virtualtour.edu`
- Password: `admin123`

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Protected admin routes
- ✅ Input validation and sanitization
- ✅ CORS configuration
- ✅ Helmet security headers
- ✅ Error handling middleware

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run server` - Start backend only
- `npm run client` - Start frontend only (requires live-server)

### Adding New Features

1. Create model in `backend/models/`
2. Create controller in `backend/controllers/`
3. Create routes in `backend/routes/`
4. Register routes in `backend/server.js`
5. Update frontend API service in `frontend/js/api.js`

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or check Windows Services
- Verify connection string in `.env`
- Check firewall settings

### Port Already in Use
- Change PORT in `.env` file
- Kill process using port 5000: `netstat -ano | findstr :5000`

### CORS Errors
- Update `FRONTEND_URL` in `.env`
- Check CORS configuration in `server.js`

## Future Enhancements

- [ ] Email notifications for appointments
- [ ] Image upload for blogs and highlights
- [ ] Advanced search and filtering
- [ ] User roles and permissions
- [ ] Analytics and reporting
- [ ] Virtual tour 360° integration
- [ ] Real-time chat support
- [ ] Multi-language support

## License

ISC

## Support

For issues and questions, please contact the development team.

---

**Built with ❤️ for educational institutions**
