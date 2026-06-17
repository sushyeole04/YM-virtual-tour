# 🧪 YM College Virtual Tour - Complete Testing Guide

## Quick Test Checklist

### 1. Homepage Testing ✅

**URL:** `http://localhost:8080/ym-college-tour/frontend/index.html`

**Tests:**
- [ ] Page loads correctly
- [ ] Navigation bar displays all links
- [ ] "Start 360° Tour" button → Goes to virtual-tour.html
- [ ] "Apply for Admission" button → Opens http://49.248.145.37:98/
- [ ] Theme toggle (moon/sun icon) → Switches dark/light mode
- [ ] Language buttons (EN/हिं/मर) → Changes language
- [ ] All navigation links work
- [ ] Departments dropdown shows 6 departments
- [ ] Mobile menu (hamburger) works

---

### 2. About Us Page Testing ✅

**URL:** `http://localhost:8080/ym-college-tour/frontend/about.html`

**Tests:**
- [ ] Page loads with all sections
- [ ] NAAC A++ badge displays
- [ ] Quick stats show correctly
- [ ] Vision & Mission cards display
- [ ] All 6 achievements show
- [ ] Infrastructure section displays
- [ ] All 6 departments listed
- [ ] IIC & E-Cell sections present
- [ ] Principal's message displays
- [ ] Navigation consistent with homepage

---

### 3. Virtual Tour Testing ✅

**URL:** `http://localhost:8080/ym-college-tour/frontend/virtual-tour.html`

**Tests:**
- [ ] 360° panorama loads
- [ ] Can drag to look around
- [ ] "Next" button navigates locations
- [ ] "Ask SrIsh" opens chatbot
- [ ] Chatbot responds to messages
- [ ] Voice input works (if enabled)
- [ ] Location list displays
- [ ] Hotspots are clickable

---

### 4. Blogs Page Testing ✅

**URL:** `http://localhost:8080/ym-college-tour/frontend/blogs.html`

**Tests:**
- [ ] Page loads correctly
- [ ] 5 E-Cell blog cards display
- [ ] Each blog card shows:
  - [ ] Title
  - [ ] Icon
  - [ ] Description
  - [ ] Author
  - [ ] Reading time
  - [ ] "Read on Medium" button
- [ ] "Write a Blog" button present
- [ ] Click "Write a Blog" without login → Redirects to auth.html
- [ ] After login → Can write blog
- [ ] User-generated blogs section displays
- [ ] Navigation shows "Blogs" (not "E-Cell Insights")

---

### 5. Student Voice Page Testing ✅

**URL:** `http://localhost:8080/ym-college-tour/frontend/student.html`

**Tests:**
- [ ] Page loads correctly
- [ ] 6 student reviews display (4 current + 2 alumni)
- [ ] Reviews show:
  - [ ] Pratik Kumbhar (CS, 3rd Year)
  - [ ] Priya Thorat (Commerce, 2nd Year)
  - [ ] Sushil Yeole (Physics, 3rd Year)
  - [ ] Sneha Patil (Microbiology, 2nd Year)
  - [ ] Anish Dahal (Alumni, TCS)
  - [ ] Rahul Deshmukh (Alumni, Deloitte)
- [ ] Filter buttons work:
  - [ ] All Stories
  - [ ] Featured
  - [ ] Computer Science
  - [ ] Commerce
  - [ ] Arts
  - [ ] Physics
  - [ ] Microbiology
  - [ ] Chemistry
- [ ] "Write a Review" button shows inline form
- [ ] Form includes:
  - [ ] Name field
  - [ ] Program field
  - [ ] Year field
  - [ ] Rating stars
  - [ ] Review textarea
  - [ ] Position (optional)
  - [ ] Company (optional)
- [ ] Close button hides form
- [ ] Submit button works
- [ ] Department showcase displays 6 departments
- [ ] All department links work

---

### 6. Contact Page Testing ✅

**URL:** `http://localhost:8080/ym-college-tour/frontend/contact.html`

**Tests:**
- [ ] Page loads correctly
- [ ] Contact form displays with fields:
  - [ ] Full Name (required)
  - [ ] Email (required)
  - [ ] Phone
  - [ ] Subject dropdown (required)
  - [ ] Message textarea (required)
- [ ] Form validation works
- [ ] Submit button → Shows loading state
- [ ] Success message displays after submit
- [ ] Contact information displays:
  - [ ] Address
  - [ ] Phone numbers
  - [ ] Email addresses
  - [ ] Office hours
- [ ] Social media links present
- [ ] Google Maps iframe loads
- [ ] FAQ section displays 4 questions
- [ ] FAQ links work

---

### 7. Authentication Page Testing ✅

**URL:** `http://localhost:8080/ym-college-tour/frontend/auth.html`

**Tests:**
- [ ] Page loads correctly
- [ ] Login form displays
- [ ] Signup form displays
- [ ] Can switch between Login/Signup tabs
- [ ] Social login buttons show:
  - [ ] Google (with "Coming Soon!")
  - [ ] GitHub (with "Coming Soon!")
  - [ ] Apple ID (with "Coming Soon!")
- [ ] Click social buttons → Shows "Coming Soon" message
- [ ] OTP form displays after signup
- [ ] OTP countdown timer works
- [ ] "Resend OTP" button works
- [ ] Form validation works
- [ ] Password visibility toggle works

---

### 8. Department Pages Testing ✅

**Test all 6 department pages:**

1. **Computer Science** - `dept-computer-science.html`
2. **Commerce** - `dept-commerce.html`
3. **Arts** - `dept-arts.html`
4. **Physics** - `dept-physics.html`
5. **Microbiology** - `dept-microbiology.html`
6. **Chemistry** - `dept-chemistry.html`

**For each department page:**
- [ ] Page loads correctly
- [ ] Department name displays
- [ ] Department icon shows
- [ ] HOD information present
- [ ] Department overview displays
- [ ] Key features listed
- [ ] Programs offered section
- [ ] Navigation consistent
- [ ] Theme toggle works
- [ ] Language switcher works

---

### 9. Navigation Testing (All Pages) ✅

**Test on every page:**
- [ ] Navbar displays correctly
- [ ] Logo/brand shows "YM College"
- [ ] All menu items present:
  - [ ] Home
  - [ ] About Us
  - [ ] Departments (dropdown)
  - [ ] Virtual Tour
  - [ ] Blogs
  - [ ] Student Voice
  - [ ] Contact Us
  - [ ] Login
- [ ] Departments dropdown shows 6 items
- [ ] Hover effects work
- [ ] Active page highlighted
- [ ] Mobile hamburger menu works
- [ ] All links navigate correctly

---

### 10. Theme & Language Testing ✅

**Test on all pages:**
- [ ] Theme toggle button visible (top-right)
- [ ] Click moon icon → Switches to dark mode
- [ ] Click sun icon → Switches to light mode
- [ ] Theme persists on page reload
- [ ] Language switcher visible (top-right)
- [ ] EN button active by default
- [ ] Click हिं → Changes to Hindi
- [ ] Click मर → Changes to Marathi
- [ ] Click EN → Returns to English

---

### 11. Responsive Design Testing ✅

**Test on different screen sizes:**

**Desktop (1920x1080):**
- [ ] All content displays properly
- [ ] Navigation bar full width
- [ ] Grids show multiple columns
- [ ] Images scale correctly

**Tablet (768x1024):**
- [ ] Navigation adapts
- [ ] Grids reduce columns
- [ ] Content remains readable
- [ ] Buttons accessible

**Mobile (375x667):**
- [ ] Hamburger menu appears
- [ ] Single column layout
- [ ] Touch-friendly buttons
- [ ] Forms easy to fill
- [ ] All features accessible

---

### 12. Form Functionality Testing ✅

**Contact Form:**
- [ ] Required fields show error if empty
- [ ] Email validation works
- [ ] Submit button disabled during submission
- [ ] Success message displays
- [ ] Form resets after success

**Review Form:**
- [ ] Opens on button click
- [ ] All fields present
- [ ] Star rating works
- [ ] Character counter works
- [ ] Submit validates fields
- [ ] Success message shows
- [ ] Form closes properly

**Blog Form:**
- [ ] Requires login
- [ ] Redirects to auth if not logged in
- [ ] Opens after login
- [ ] Can write and submit blog

**Auth Forms:**
- [ ] Login validates credentials
- [ ] Signup creates account
- [ ] OTP verification works
- [ ] Error messages display
- [ ] Success redirects properly

---

### 13. Button Functionality Testing ✅

**Test all buttons:**

**Homepage:**
- [ ] Start 360° Tour
- [ ] Apply for Admission

**Blogs:**
- [ ] Write a Blog
- [ ] Read More (each blog)
- [ ] Read on Medium

**Student Voice:**
- [ ] Write a Review
- [ ] Close form
- [ ] Submit Review
- [ ] Filter buttons
- [ ] Learn More (departments)

**Contact:**
- [ ] Send Message
- [ ] Social media links

**Auth:**
- [ ] Login
- [ ] Signup
- [ ] Verify OTP
- [ ] Resend OTP
- [ ] Social login buttons

**Navigation:**
- [ ] All nav links
- [ ] Dropdown items
- [ ] Theme toggle
- [ ] Language buttons

---

### 14. Performance Testing ✅

**Check performance:**
- [ ] Pages load within 3 seconds
- [ ] Images optimized
- [ ] No console errors
- [ ] Smooth animations
- [ ] No layout shifts
- [ ] Forms respond quickly

---

### 15. Browser Compatibility Testing ✅

**Test on multiple browsers:**
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

---

## 🐛 Common Issues & Solutions

### Issue: Page Not Found (404)
**Solution:**
- Check XAMPP Apache is running
- Verify project in `C:\xampp\htdocs\ym-college-tour\`
- Use correct URL format

### Issue: Database Connection Error
**Solution:**
- Check MySQL is running
- Verify database `ym_college_tour` exists
- Check credentials in `php-backend/config/database.php`

### Issue: Virtual Tour Not Loading
**Solution:**
- Clear browser cache (Ctrl + F5)
- Check internet connection (Pannellum CDN)
- Check browser console for errors

### Issue: Forms Not Submitting
**Solution:**
- Check browser console for errors
- Verify JavaScript files loaded
- Check API endpoints accessible

### Issue: Theme Not Persisting
**Solution:**
- Check localStorage enabled
- Clear browser cache
- Check browser privacy settings

---

## ✅ Final Verification

**Before marking as complete, verify:**
- [ ] All 15 pages load correctly
- [ ] All navigation links work
- [ ] All forms submit successfully
- [ ] All buttons perform actions
- [ ] Theme toggle works everywhere
- [ ] Language switcher works
- [ ] Responsive on all devices
- [ ] No console errors
- [ ] Professional appearance
- [ ] Fast loading times

---

## 🎯 Testing Summary

**Total Test Cases:** 200+  
**Critical Tests:** 50  
**Pages to Test:** 15  
**Forms to Test:** 5  
**Buttons to Test:** 30+

---

## 📝 Test Report Template

```
Date: ___________
Tester: ___________
Browser: ___________
Device: ___________

Pages Tested: ___/15
Forms Tested: ___/5
Buttons Tested: ___/30
Issues Found: ___

Status: [ ] PASS  [ ] FAIL

Notes:
_______________________
_______________________
```

---

## 🚀 Ready for Production

Once all tests pass:
- ✅ Mark project as production-ready
- ✅ Deploy to server
- ✅ Monitor for issues
- ✅ Collect user feedback

---

**Happy Testing! 🎉**
