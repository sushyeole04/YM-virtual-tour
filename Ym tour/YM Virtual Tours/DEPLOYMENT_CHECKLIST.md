# YM College Virtual Tour - Deployment Checklist

## ✅ Pre-Deployment Checklist

### 1. Environment Configuration
- [ ] Update `.env` file with production values
- [ ] Set strong `JWT_SECRET` (use random generator)
- [ ] Configure MongoDB Atlas connection string
- [ ] Update `FRONTEND_URL` to production domain
- [ ] Set `NODE_ENV=production`
- [ ] Configure OAuth credentials (if using)

### 2. Content Updates
- [ ] Replace placeholder 360° images with actual YM College photos
- [ ] Update contact information (phone, email, address)
- [ ] Update social media links
- [ ] Add actual course information
- [ ] Update college description and about text
- [ ] Add real testimonials (if any)

### 3. Security Checks
- [ ] Change default admin password
- [ ] Enable HTTPS/SSL certificate
- [ ] Configure CORS for production domain only
- [ ] Enable rate limiting on API endpoints
- [ ] Review and update security headers
- [ ] Disable debug/verbose logging
- [ ] Remove any test/development endpoints

### 4. Performance Optimization
- [ ] Compress 360° images (< 2MB each)
- [ ] Enable gzip compression (already configured)
- [ ] Add caching headers for static assets
- [ ] Optimize database indexes
- [ ] Enable CDN for static files (optional)
- [ ] Minify CSS and JavaScript (optional)

### 5. Database Setup
- [ ] Create MongoDB Atlas account
- [ ] Create production database
- [ ] Configure database backup schedule
- [ ] Set up database monitoring
- [ ] Create admin user in production
- [ ] Test database connection

### 6. Testing
- [ ] Test all authentication flows
- [ ] Test virtual tour on different devices
- [ ] Test chatbot responses
- [ ] Test analytics tracking
- [ ] Test apply button link
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test mobile responsiveness
- [ ] Test admin dashboard
- [ ] Test student dashboard

### 7. Monitoring & Logging
- [ ] Set up error logging (e.g., Sentry)
- [ ] Configure application monitoring (e.g., PM2, New Relic)
- [ ] Set up uptime monitoring
- [ ] Configure email alerts for errors
- [ ] Set up analytics dashboard access

### 8. Backup & Recovery
- [ ] Set up automated database backups
- [ ] Test backup restoration process
- [ ] Document recovery procedures
- [ ] Store backups in secure location

---

## 🚀 Deployment Steps

### Option 1: Deploy to VPS (DigitalOcean, AWS EC2, etc.)

#### Step 1: Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB (or use Atlas)
# See: https://docs.mongodb.com/manual/installation/

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Nginx (reverse proxy)
sudo apt install -y nginx
```

#### Step 2: Upload Project
```bash
# Clone or upload your project
git clone <your-repo-url>
cd "YM Virtual Tours"

# Install dependencies
npm install --production
```

#### Step 3: Configure Environment
```bash
# Create .env file
nano .env

# Add production values:
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ym-college
JWT_SECRET=your_super_secret_production_key_here
FRONTEND_URL=https://yourdomain.com
```

#### Step 4: Start with PM2
```bash
# Start application
pm2 start backend/server.js --name "ym-college-tour"

# Save PM2 configuration
pm2 save

# Set PM2 to start on boot
pm2 startup
```

#### Step 5: Configure Nginx
```bash
# Create Nginx configuration
sudo nano /etc/nginx/sites-available/ym-college

# Add configuration (see below)
# Enable site
sudo ln -s /etc/nginx/sites-available/ym-college /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Step 6: SSL Certificate (Let's Encrypt)
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal is configured automatically
```

---

### Option 2: Deploy to Heroku

#### Step 1: Prepare Project
```bash
# Create Procfile
echo "web: node backend/server.js" > Procfile

# Create .gitignore (if not exists)
echo "node_modules/
.env
uploads/" > .gitignore
```

#### Step 2: Deploy
```bash
# Login to Heroku
heroku login

# Create app
heroku create ym-college-tour

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret_here
heroku config:set FRONTEND_URL=https://ym-college-tour.herokuapp.com

# Deploy
git push heroku main

# Open app
heroku open
```

---

### Option 3: Deploy to Netlify (Frontend) + MongoDB Atlas (Backend)

#### Frontend (Netlify):
1. Push frontend folder to GitHub
2. Connect to Netlify
3. Set build command: (none for static)
4. Set publish directory: `frontend`
5. Deploy

#### Backend (Heroku/Railway):
1. Deploy backend separately
2. Update API_BASE_URL in frontend/js/config.js
3. Redeploy frontend

---

## 📋 Post-Deployment Checklist

### 1. Verification
- [ ] Visit production URL
- [ ] Test homepage loads correctly
- [ ] Test virtual tour works
- [ ] Test chatbot responds
- [ ] Test student login/registration
- [ ] Test admin login
- [ ] Test analytics dashboard
- [ ] Test apply button link
- [ ] Check SSL certificate is valid
- [ ] Verify all images load

### 2. Performance
- [ ] Run Google PageSpeed Insights
- [ ] Check mobile performance
- [ ] Test load time (< 3 seconds)
- [ ] Verify CDN is working (if configured)

### 3. SEO & Analytics
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Analytics (optional)
- [ ] Add meta tags for social sharing
- [ ] Test social media previews

### 4. Documentation
- [ ] Update README with production URLs
- [ ] Document admin credentials (securely)
- [ ] Create user guide for admins
- [ ] Document backup procedures

### 5. Monitoring
- [ ] Verify error logging is working
- [ ] Check application monitoring dashboard
- [ ] Test email alerts
- [ ] Set up uptime monitoring

---

## 🔧 Production Environment Variables

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ym-college-tour?retryWrites=true&w=majority

# JWT
JWT_SECRET=generate_a_strong_random_secret_here_min_32_chars
JWT_EXPIRE=7d

# URLs
BASE_URL=https://yourdomain.com
FRONTEND_URL=https://yourdomain.com

# OAuth (Optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Email (Optional - for OTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

---

## 🛠️ Maintenance Tasks

### Daily
- [ ] Check error logs
- [ ] Monitor server uptime
- [ ] Check database size

### Weekly
- [ ] Review analytics data
- [ ] Check backup status
- [ ] Update content if needed

### Monthly
- [ ] Update dependencies (security patches)
- [ ] Review and optimize database
- [ ] Check SSL certificate expiry
- [ ] Review user feedback

---

## 🆘 Troubleshooting Production Issues

### Server Not Starting
```bash
# Check PM2 logs
pm2 logs ym-college-tour

# Check Nginx logs
sudo tail -f /var/log/nginx/error.log

# Check application logs
tail -f logs/error.log
```

### Database Connection Issues
```bash
# Test MongoDB connection
mongo "mongodb+srv://cluster.mongodb.net/test" --username username

# Check environment variables
pm2 env 0
```

### High Memory Usage
```bash
# Check memory
pm2 monit

# Restart application
pm2 restart ym-college-tour
```

---

## 📞 Support Contacts

- **Hosting Support:** [Your hosting provider]
- **Database Support:** MongoDB Atlas Support
- **Domain Support:** [Your domain registrar]
- **SSL Support:** Let's Encrypt Community

---

## 🎯 Success Criteria

Your deployment is successful when:

✅ All pages load without errors
✅ Virtual tour works smoothly
✅ Chatbot responds correctly
✅ Authentication works (student & admin)
✅ Analytics are being tracked
✅ Apply button links to admission portal
✅ SSL certificate is valid
✅ Mobile version works perfectly
✅ No console errors in browser
✅ Server uptime > 99.9%

---

**Last Updated:** October 31, 2024
**Version:** 2.0
**Status:** Ready for Production Deployment 🚀
