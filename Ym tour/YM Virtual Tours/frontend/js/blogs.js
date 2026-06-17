// Blogs Page JavaScript

// Check if user is logged in before writing blog
function checkLoginAndWrite() {
    const token = localStorage.getItem('authToken');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!token || !user.id) {
        // Not logged in - redirect to login with return URL
        localStorage.setItem('returnUrl', 'blogs.html?action=write');
        alert('Please login or create an account to write a blog');
        window.location.href = 'auth.html';
        return;
    }
    
    // User is logged in - open blog modal
    openBlogModal();
}

// Pre-existing blogs data
const preExistingBlogs = [
    {
        id: 1,
        title: "A Day in the Life of a Computer Science Student",
        author: "Pratik Kumbhar",
        category: "Student Stories",
        date: "2024-10-15",
        excerpt: "Ever wondered what it's like to be a CS student? Join me as I take you through my typical day filled with coding challenges, collaborative projects, and late-night debugging sessions...",
        content: "Full blog content here...",
        tags: ["Computer Science", "Student Life", "Technology"],
        image: "https://via.placeholder.com/400x220/667eea/ffffff?text=CS+Student+Life"
    },
    {
        id: 2,
        title: "The Ultimate Guide to Campus Events This Semester",
        author: "Priya Thorat",
        category: "Events",
        date: "2024-10-20",
        excerpt: "From tech talks to cultural festivals, this semester is packed with exciting events! Here's your comprehensive guide to not miss out on any of the action happening around campus...",
        content: "Full blog content here...",
        tags: ["Events", "Campus Life", "Activities"],
        image: "https://via.placeholder.com/400x220/764ba2/ffffff?text=Campus+Events"
    },
    {
        id: 3,
        title: "How Our Robotics Team Won the National Championship",
        author: "Anish Dahal",
        category: "Technology",
        date: "2024-10-18",
        excerpt: "It was a journey of dedication, innovation, and teamwork. Our robotics team competed against 50+ universities and emerged victorious. Here's the inside story of our championship win...",
        content: "Full blog content here...",
        tags: ["Robotics", "Competition", "Technology", "Achievement"],
        image: "https://via.placeholder.com/400x220/f093fb/ffffff?text=Robotics+Team"
    },
    {
        id: 4,
        title: "Balancing Academics and Extracurriculars: My Journey",
        author: "Sushil Yeole",
        category: "Academics",
        date: "2024-10-22",
        excerpt: "Maintaining a 4.0 GPA while being president of three clubs seemed impossible at first. Here are the strategies and time management techniques that helped me succeed...",
        content: "Full blog content here...",
        tags: ["Time Management", "Academics", "Leadership"],
        image: "https://via.placeholder.com/400x220/4facfe/ffffff?text=Academic+Balance"
    },
    {
        id: 5,
        title: "The Art Exhibition That Changed My Perspective",
        author: "Yashi Patel",
        category: "Arts & Culture",
        date: "2024-10-25",
        excerpt: "Last week's student art exhibition wasn't just about paintings and sculptures. It was a powerful display of diverse voices, cultures, and stories that transformed how I see our campus community...",
        content: "Full blog content here...",
        tags: ["Art", "Culture", "Exhibition", "Diversity"],
        image: "https://via.placeholder.com/400x220/00f2fe/ffffff?text=Art+Exhibition"
    }
];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    loadBlogs();
    initBlogForm();
    initWriteBlogButton();
});

function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
}

function loadBlogs() {
    const blogsGrid = document.getElementById('blogsGrid');
    
    // Display pre-existing blogs
    preExistingBlogs.forEach(blog => {
        const blogCard = createBlogCard(blog);
        blogsGrid.appendChild(blogCard);
    });
}

function createBlogCard(blog) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    card.onclick = () => openBlogDetail(blog);
    
    const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    card.innerHTML = `
        <div class="blog-image" style="background: linear-gradient(135deg, ${getRandomGradient()});">
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; font-size: 3rem; color: white;">
                <i class="fas ${getCategoryIcon(blog.category)}"></i>
            </div>
        </div>
        <div class="blog-content">
            <div class="blog-meta">
                <span><i class="fas fa-user"></i> ${blog.author}</span>
                <span><i class="fas fa-calendar"></i> ${formattedDate}</span>
            </div>
            <h3 class="blog-title">${blog.title}</h3>
            <p class="blog-excerpt">${blog.excerpt}</p>
            <div class="blog-tags">
                ${blog.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
            </div>
            <a class="read-more">
                Read More <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `;
    
    return card;
}

function getRandomGradient() {
    const gradients = [
        '#667eea 0%, #764ba2 100%',
        '#f093fb 0%, #f5576c 100%',
        '#4facfe 0%, #00f2fe 100%',
        '#43e97b 0%, #38f9d7 100%',
        '#fa709a 0%, #fee140 100%',
        '#30cfd0 0%, #330867 100%'
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
}

function getCategoryIcon(category) {
    const icons = {
        'Campus Life': 'fa-university',
        'Academics': 'fa-book',
        'Events': 'fa-calendar-alt',
        'Student Stories': 'fa-user-friends',
        'Technology': 'fa-laptop-code',
        'Sports': 'fa-futbol',
        'Arts & Culture': 'fa-palette'
    };
    return icons[category] || 'fa-blog';
}

function openBlogDetail(blog) {
    alert(`Opening blog: ${blog.title}\n\nThis would open a detailed blog view page.`);
    // In production, redirect to blog detail page
    // window.location.href = `blog-detail.html?id=${blog.id}`;
}

// Write Blog Modal Functions
function initWriteBlogButton() {
    const writeBtn = document.getElementById('writeBlogBtn');
    if (writeBtn) {
        writeBtn.addEventListener('click', openBlogModal);
    }
}

function openBlogModal() {
    const modal = document.getElementById('writeBlogModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBlogModal() {
    const modal = document.getElementById('writeBlogModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('blogForm').reset();
    document.getElementById('charCount').textContent = '0';
    document.getElementById('blogSuccessMessage').style.display = 'none';
}

function initBlogForm() {
    const form = document.getElementById('blogForm');
    const contentTextarea = document.getElementById('blogContent');
    const charCount = document.getElementById('charCount');
    
    // Character counter
    if (contentTextarea && charCount) {
        contentTextarea.addEventListener('input', () => {
            const count = contentTextarea.value.length;
            charCount.textContent = count;
            charCount.style.color = count > 4500 ? '#e74c3c' : '#7f8c8d';
        });
    }
    
    // Form submission
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await submitBlog();
        });
    }
    
    // Close modal on outside click
    const modal = document.getElementById('writeBlogModal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBlogModal();
        }
    });
}

async function submitBlog() {
    const form = document.getElementById('blogForm');
    const submitBtn = document.getElementById('submitBlogBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    const successMessage = document.getElementById('blogSuccessMessage');
    
    // Show loading
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';
    
    try {
        const blogData = {
            title: document.getElementById('blogTitle').value,
            author: document.getElementById('blogAuthor').value,
            category: document.getElementById('blogCategory').value,
            content: document.getElementById('blogContent').value,
            tags: document.getElementById('blogTags').value.split(',').map(tag => tag.trim()).filter(tag => tag)
        };
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // In production, call API
        // const response = await api.createBlog(blogData);
        
        // Show success message
        form.style.display = 'none';
        successMessage.style.display = 'flex';
        
        // Close modal after 3 seconds
        setTimeout(() => {
            closeBlogModal();
            form.style.display = 'block';
            // Optionally reload blogs
            // loadBlogs();
        }, 3000);
        
    } catch (error) {
        console.error('Error submitting blog:', error);
        alert('Failed to submit blog. Please try again.');
    } finally {
        submitBtn.disabled = false;
        btnText.style.display = 'inline-block';
        btnLoader.style.display = 'none';
    }
}

// Helper function to check authentication (if needed)
function isAuthenticated() {
    return localStorage.getItem('token') !== null;
}
