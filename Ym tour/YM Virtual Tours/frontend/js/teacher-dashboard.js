// Teacher Dashboard JavaScript

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadDashboardData();
    initializeEventListeners();
});

// Check if user is authenticated
function checkAuth() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!token || user.role !== 'teacher') {
        window.location.href = 'auth.html';
        return;
    }
    
    // Display user info
    document.getElementById('teacherName').textContent = user.name || 'Teacher';
    document.getElementById('teacherEmail').textContent = user.email || '';
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'auth.html';
    }
}

// Initialize event listeners
function initializeEventListeners() {
    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            if (!this.classList.contains('logout')) {
                e.preventDefault();
                const section = this.dataset.section;
                if (section) {
                    showSection(section);
                }
            }
        });
    });
    
    // Form submissions
    document.getElementById('profileForm')?.addEventListener('submit', handleProfileUpdate);
    document.getElementById('passwordForm')?.addEventListener('submit', handlePasswordChange);
}

// Show specific section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId)?.classList.add('active');
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === sectionId) {
            item.classList.add('active');
        }
    });
    
    // Load section-specific data
    loadSectionData(sectionId);
}

// Load dashboard data
function loadDashboardData() {
    // Mock data - Replace with actual API calls
    const mockData = {
        totalStudents: 156,
        totalCourses: 4,
        pendingAssignments: 23,
        avgAttendance: 87
    };
    
    document.getElementById('totalStudents').textContent = mockData.totalStudents;
    document.getElementById('totalCourses').textContent = mockData.totalCourses;
    document.getElementById('pendingAssignments').textContent = mockData.pendingAssignments;
    document.getElementById('avgAttendance').textContent = mockData.avgAttendance + '%';
    
    loadRecentActivity();
}

// Load recent activity
function loadRecentActivity() {
    const activities = [
        {
            icon: 'fa-check-circle',
            color: '#43e97b',
            title: 'Assignment Submitted',
            description: 'John Doe submitted Physics Assignment 3',
            time: '2 hours ago'
        },
        {
            icon: 'fa-user-plus',
            color: '#4facfe',
            title: 'New Student Enrolled',
            description: 'Sarah Smith joined Computer Science course',
            time: '5 hours ago'
        },
        {
            icon: 'fa-calendar-check',
            color: '#f5576c',
            title: 'Class Scheduled',
            description: 'Advanced Physics lecture scheduled for tomorrow',
            time: '1 day ago'
        },
        {
            icon: 'fa-file-upload',
            color: '#feca57',
            title: 'Resource Uploaded',
            description: 'Study material for Chapter 5 uploaded',
            time: '2 days ago'
        }
    ];
    
    const activityList = document.getElementById('recentActivity');
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon" style="background: ${activity.color};">
                <i class="fas ${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <h4>${activity.title}</h4>
                <p>${activity.description} • ${activity.time}</p>
            </div>
        </div>
    `).join('');
}

// Load section-specific data
function loadSectionData(sectionId) {
    switch(sectionId) {
        case 'students':
            loadStudents();
            break;
        case 'courses':
            loadCourses();
            break;
        case 'assignments':
            loadAssignments();
            break;
        case 'attendance':
            loadAttendanceData();
            break;
        case 'schedule':
            loadSchedule();
            break;
        case 'resources':
            loadResources();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

// Load students
function loadStudents() {
    const students = [
        { name: 'John Doe', rollNo: 'CS001', course: 'Computer Science', attendance: '92%', performance: 'Excellent' },
        { name: 'Sarah Smith', rollNo: 'CS002', course: 'Computer Science', attendance: '88%', performance: 'Good' },
        { name: 'Mike Johnson', rollNo: 'PH001', course: 'Physics', attendance: '95%', performance: 'Excellent' },
        { name: 'Emily Brown', rollNo: 'PH002', course: 'Physics', attendance: '85%', performance: 'Good' },
        { name: 'David Wilson', rollNo: 'CH001', course: 'Chemistry', attendance: '90%', performance: 'Very Good' }
    ];
    
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.name}</td>
            <td>${student.rollNo}</td>
            <td>${student.course}</td>
            <td><span class="badge" style="background: #43e97b;">${student.attendance}</span></td>
            <td><span class="badge" style="background: #4facfe;">${student.performance}</span></td>
            <td>
                <button class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" onclick="viewStudent('${student.rollNo}')">
                    <i class="fas fa-eye"></i> View
                </button>
            </td>
        </tr>
    `).join('');
    
    // Populate course filter
    const courses = [...new Set(students.map(s => s.course))];
    const courseFilter = document.getElementById('courseFilter');
    courseFilter.innerHTML = '<option value="">All Courses</option>' + 
        courses.map(course => `<option value="${course}">${course}</option>`).join('');
}

// Load courses
function loadCourses() {
    const courses = [
        {
            name: 'Computer Science Fundamentals',
            code: 'CS101',
            students: 45,
            schedule: 'Mon, Wed, Fri - 10:00 AM',
            status: 'Active'
        },
        {
            name: 'Advanced Physics',
            code: 'PH201',
            students: 38,
            schedule: 'Tue, Thu - 2:00 PM',
            status: 'Active'
        },
        {
            name: 'Organic Chemistry',
            code: 'CH301',
            students: 42,
            schedule: 'Mon, Wed - 11:00 AM',
            status: 'Active'
        },
        {
            name: 'Data Structures',
            code: 'CS201',
            students: 31,
            schedule: 'Tue, Thu, Fri - 9:00 AM',
            status: 'Active'
        }
    ];
    
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = courses.map(course => `
        <div class="course-card">
            <div class="course-header">
                <h3>${course.name}</h3>
                <p style="opacity: 0.9; margin-top: 0.5rem;">${course.code}</p>
            </div>
            <div class="course-body">
                <p><i class="fas fa-users"></i> ${course.students} Students</p>
                <p><i class="fas fa-clock"></i> ${course.schedule}</p>
                <p><span class="badge" style="background: #43e97b;">${course.status}</span></p>
                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <button class="btn-primary" style="flex: 1; padding: 0.5rem; font-size: 0.85rem;" onclick="editCourse('${course.code}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-primary" style="flex: 1; padding: 0.5rem; font-size: 0.85rem;" onclick="viewCourse('${course.code}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load assignments
function loadAssignments() {
    const assignments = [
        {
            title: 'Physics Lab Report',
            course: 'Advanced Physics',
            dueDate: '2024-11-15',
            submissions: 28,
            total: 38,
            status: 'Active'
        },
        {
            title: 'Programming Assignment 3',
            course: 'Computer Science',
            dueDate: '2024-11-18',
            submissions: 35,
            total: 45,
            status: 'Active'
        },
        {
            title: 'Chemistry Experiment Analysis',
            course: 'Organic Chemistry',
            dueDate: '2024-11-20',
            submissions: 20,
            total: 42,
            status: 'Active'
        }
    ];
    
    const assignmentsList = document.getElementById('assignmentsList');
    assignmentsList.innerHTML = assignments.map(assignment => `
        <div class="course-card" style="margin-bottom: 1rem;">
            <div class="course-body">
                <h3 style="margin-bottom: 0.5rem;">${assignment.title}</h3>
                <p><i class="fas fa-book"></i> ${assignment.course}</p>
                <p><i class="fas fa-calendar"></i> Due: ${assignment.dueDate}</p>
                <p><i class="fas fa-check-circle"></i> Submissions: ${assignment.submissions}/${assignment.total}</p>
                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <button class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" onclick="viewSubmissions('${assignment.title}')">
                        <i class="fas fa-eye"></i> View Submissions
                    </button>
                    <button class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" onclick="editAssignment('${assignment.title}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load attendance data
function loadAttendanceData() {
    const attendanceCourse = document.getElementById('attendanceCourse');
    attendanceCourse.innerHTML = `
        <option value="">Select Course</option>
        <option value="CS101">Computer Science Fundamentals</option>
        <option value="PH201">Advanced Physics</option>
        <option value="CH301">Organic Chemistry</option>
        <option value="CS201">Data Structures</option>
    `;
    
    // Set today's date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('attendanceDate').value = today;
}

// Load attendance
function loadAttendance() {
    const course = document.getElementById('attendanceCourse').value;
    const date = document.getElementById('attendanceDate').value;
    
    if (!course) {
        alert('Please select a course');
        return;
    }
    
    const students = [
        { id: 1, name: 'John Doe', rollNo: 'CS001' },
        { id: 2, name: 'Sarah Smith', rollNo: 'CS002' },
        { id: 3, name: 'Mike Johnson', rollNo: 'CS003' },
        { id: 4, name: 'Emily Brown', rollNo: 'CS004' },
        { id: 5, name: 'David Wilson', rollNo: 'CS005' }
    ];
    
    const attendanceGrid = document.getElementById('attendanceGrid');
    attendanceGrid.innerHTML = `
        <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h3 style="margin-bottom: 1rem;">Mark Attendance for ${date}</h3>
            ${students.map(student => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border-bottom: 1px solid #e2e8f0;">
                    <div>
                        <strong>${student.name}</strong>
                        <p style="color: #7f8c8d; font-size: 0.9rem;">${student.rollNo}</p>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="radio" name="attendance_${student.id}" value="present" checked>
                            <span style="color: #43e97b;">Present</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="radio" name="attendance_${student.id}" value="absent">
                            <span style="color: #f5576c;">Absent</span>
                        </label>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Save attendance
function saveAttendance() {
    alert('Attendance saved successfully!');
}

// Load schedule
function loadSchedule() {
    const scheduleCalendar = document.getElementById('scheduleCalendar');
    scheduleCalendar.innerHTML = `
        <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h3 style="margin-bottom: 1.5rem;">Weekly Schedule</h3>
            <div style="display: grid; gap: 1rem;">
                <div style="padding: 1rem; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border-radius: 8px;">
                    <strong>Monday</strong>
                    <p>10:00 AM - Computer Science Fundamentals (CS101)</p>
                    <p>11:00 AM - Organic Chemistry (CH301)</p>
                </div>
                <div style="padding: 1rem; background: linear-gradient(135deg, #f093fb, #f5576c); color: white; border-radius: 8px;">
                    <strong>Tuesday</strong>
                    <p>9:00 AM - Data Structures (CS201)</p>
                    <p>2:00 PM - Advanced Physics (PH201)</p>
                </div>
                <div style="padding: 1rem; background: linear-gradient(135deg, #4facfe, #00f2fe); color: white; border-radius: 8px;">
                    <strong>Wednesday</strong>
                    <p>10:00 AM - Computer Science Fundamentals (CS101)</p>
                    <p>11:00 AM - Organic Chemistry (CH301)</p>
                </div>
                <div style="padding: 1rem; background: linear-gradient(135deg, #43e97b, #38f9d7); color: white; border-radius: 8px;">
                    <strong>Thursday</strong>
                    <p>9:00 AM - Data Structures (CS201)</p>
                    <p>2:00 PM - Advanced Physics (PH201)</p>
                </div>
                <div style="padding: 1rem; background: linear-gradient(135deg, #feca57, #ff9ff3); color: white; border-radius: 8px;">
                    <strong>Friday</strong>
                    <p>9:00 AM - Data Structures (CS201)</p>
                    <p>10:00 AM - Computer Science Fundamentals (CS101)</p>
                </div>
            </div>
        </div>
    `;
}

// Load resources
function loadResources() {
    const resources = [
        { name: 'Chapter 5 Notes.pdf', type: 'PDF', size: '2.5 MB', course: 'Physics', date: '2024-11-01' },
        { name: 'Lab Manual.docx', type: 'DOCX', size: '1.8 MB', course: 'Chemistry', date: '2024-10-28' },
        { name: 'Programming Examples.zip', type: 'ZIP', size: '5.2 MB', course: 'Computer Science', date: '2024-10-25' },
        { name: 'Practice Problems.pdf', type: 'PDF', size: '1.2 MB', course: 'Physics', date: '2024-10-20' }
    ];
    
    const resourcesGrid = document.getElementById('resourcesGrid');
    resourcesGrid.innerHTML = resources.map(resource => `
        <div class="course-card">
            <div class="course-body">
                <div style="text-align: center; margin-bottom: 1rem;">
                    <i class="fas fa-file-${resource.type.toLowerCase()}" style="font-size: 3rem; color: #667eea;"></i>
                </div>
                <h4 style="margin-bottom: 0.5rem;">${resource.name}</h4>
                <p><i class="fas fa-book"></i> ${resource.course}</p>
                <p><i class="fas fa-hdd"></i> ${resource.size}</p>
                <p><i class="fas fa-calendar"></i> ${resource.date}</p>
                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <button class="btn-primary" style="flex: 1; padding: 0.5rem; font-size: 0.85rem;">
                        <i class="fas fa-download"></i> Download
                    </button>
                    <button class="btn-danger" style="flex: 1; padding: 0.5rem; font-size: 0.85rem;">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load settings
function loadSettings() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    document.getElementById('settingsName').value = user.name || '';
    document.getElementById('settingsEmail').value = user.email || '';
}

// Handle profile update
function handleProfileUpdate(e) {
    e.preventDefault();
    alert('Profile updated successfully!');
}

// Handle password change
function handlePasswordChange(e) {
    e.preventDefault();
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (newPassword !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    alert('Password changed successfully!');
    e.target.reset();
}

// Modal functions (placeholders)
function openAddCourseModal() {
    alert('Add Course modal - To be implemented');
}

function openAddAssignmentModal() {
    alert('Add Assignment modal - To be implemented');
}

function openAddScheduleModal() {
    alert('Add Schedule modal - To be implemented');
}

function openUploadResourceModal() {
    alert('Upload Resource modal - To be implemented');
}

function viewStudent(rollNo) {
    alert('View student: ' + rollNo);
}

function editCourse(code) {
    alert('Edit course: ' + code);
}

function viewCourse(code) {
    alert('View course: ' + code);
}

function viewSubmissions(title) {
    alert('View submissions for: ' + title);
}

function editAssignment(title) {
    alert('Edit assignment: ' + title);
}
