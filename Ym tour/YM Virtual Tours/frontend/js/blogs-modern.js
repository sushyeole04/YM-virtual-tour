// Modern Blogs Page JavaScript

// Full story content data
const storyContent = {
    1: {
        title: "My Journey at YM College: From Freshman to Final Year",
        author: "Priya Sharma",
        date: "Oct 25, 2024",
        readTime: "5 min read",
        category: "Campus Life",
        content: `
            <p>Three years ago, I walked through the gates of YM College as a nervous freshman, unsure of what lay ahead. Today, as I approach my final year, I can confidently say that this journey has been nothing short of transformative.</p>

            <h3>The Beginning</h3>
            <p>My first day at YM College was overwhelming. The sprawling campus, the diverse student body, and the state-of-the-art facilities were both exciting and intimidating. I remember sitting in my first Computer Science lecture, surrounded by brilliant minds, wondering if I belonged here.</p>

            <p>But the faculty at YM College quickly put those doubts to rest. The professors weren't just teachers; they were mentors who genuinely cared about our growth. They encouraged questions, fostered creativity, and pushed us to think beyond textbooks.</p>

            <h3>Finding My Path</h3>
            <p>In my second year, I joined the college's coding club and participated in my first hackathon. Despite being nervous, my team and I developed a mobile app for campus navigation. We didn't win, but the experience taught me more than any classroom ever could. It taught me teamwork, resilience, and the joy of creating something from scratch.</p>

            <p>The computer labs at YM College became my second home. With access to the latest software and hardware, I could experiment, fail, and learn without limitations. The 24/7 lab access meant I could work on projects at my own pace, often staying late into the night debugging code or exploring new technologies.</p>

            <h3>Beyond Academics</h3>
            <p>YM College taught me that education extends far beyond the classroom. I participated in cultural fests, sports events, and technical symposiums. Each experience added a new dimension to my personality. The annual tech fest, in particular, was a highlight where I got to interact with industry professionals and learn about the latest trends in technology.</p>

            <p>The placement cell played a crucial role in preparing me for the corporate world. From resume building workshops to mock interviews, they left no stone unturned. The soft skills training sessions helped me overcome my fear of public speaking and improved my communication skills significantly.</p>

            <h3>The Support System</h3>
            <p>What truly sets YM College apart is its people. The friendships I've formed here are lifelong. My classmates became my support system, celebrating my successes and helping me through challenges. The senior-junior mentorship program connected me with alumni who provided invaluable career guidance.</p>

            <p>The library, with its vast collection of books and peaceful study spaces, became my sanctuary during exam season. The librarians were always helpful, recommending books and research papers that enriched my understanding of various subjects.</p>

            <h3>Looking Ahead</h3>
            <p>As I enter my final year, I'm filled with gratitude and excitement. YM College has given me the technical skills, confidence, and network to pursue my dreams. I've already secured an internship at a leading IT company, thanks to the college's strong industry connections.</p>

            <p>To future students: embrace every opportunity YM College offers. Join clubs, participate in events, build relationships with your professors, and don't be afraid to step out of your comfort zone. This college has the resources and the environment to help you become the best version of yourself.</p>

            <p>My journey from a nervous freshman to a confident final-year student has been incredible, and I owe it all to YM College – a place that doesn't just educate but transforms lives.</p>
        `
    },
    2: {
        title: "Winning the Inter-College Tech Fest: A Team Effort",
        author: "Rahul Deshmukh",
        date: "Oct 20, 2024",
        readTime: "4 min read",
        category: "Events",
        content: `
            <p>Winning the state-level inter-college tech fest was a dream come true for our team. But the journey to that trophy was filled with challenges, late nights, and invaluable lessons about teamwork and perseverance.</p>

            <h3>The Challenge</h3>
            <p>The competition brief was simple yet daunting: develop an innovative solution to a real-world problem within 48 hours. Our team of five – all from different departments at YM College – decided to tackle the issue of campus waste management using IoT and AI.</p>

            <h3>The Preparation</h3>
            <p>We spent weeks before the competition brainstorming ideas and learning new technologies. The computer science lab at YM College became our war room. Our professors provided guidance, and the college's maker space gave us access to Arduino boards, sensors, and other hardware we needed for prototyping.</p>

            <h3>The Competition</h3>
            <p>The 48-hour hackathon tested not just our technical skills but our ability to work under pressure. We divided tasks based on our strengths – coding, hardware integration, design, and presentation. There were moments of frustration when our code wouldn't compile or sensors wouldn't respond, but we supported each other through it all.</p>

            <h3>The Victory</h3>
            <p>When they announced YM College as the winner, we couldn't believe it. Our solution – a smart waste segregation system with real-time monitoring – had impressed the judges. But more than the trophy, we gained confidence, friendships, and practical skills that no textbook could teach.</p>

            <p>This experience showed me that YM College doesn't just teach theory; it prepares us for real-world challenges. The college's emphasis on practical learning, combined with excellent facilities and supportive faculty, creates an environment where students can truly excel.</p>
        `
    },
    3: {
        title: "Research Opportunities in Microbiology Department",
        author: "Sneha Patil",
        date: "Oct 15, 2024",
        readTime: "6 min read",
        category: "Academics",
        content: `
            <p>When I joined YM College's Microbiology department, I never imagined I would publish a research paper before graduation. But the department's focus on research and the mentorship I received made it possible.</p>

            <h3>World-Class Facilities</h3>
            <p>The microbiology labs at YM College are equipped with the latest instruments – from advanced microscopes to PCR machines. As a second-year student, I got hands-on experience with equipment that many students only read about in textbooks.</p>

            <h3>The Research Culture</h3>
            <p>What sets our department apart is the research culture. Professors actively involve students in their research projects. In my third year, I joined Dr. Sharma's team studying antibiotic resistance in local water bodies. The project taught me research methodology, data analysis, and scientific writing.</p>

            <h3>The Publication</h3>
            <p>After months of sample collection, lab work, and analysis, we submitted our findings to a peer-reviewed journal. When our paper got accepted, it was one of the proudest moments of my life. The college celebrated this achievement and encouraged other students to pursue research.</p>

            <h3>Beyond the Lab</h3>
            <p>The department regularly organizes seminars where industry experts and researchers share their work. These sessions exposed me to cutting-edge research and helped me understand career opportunities in microbiology beyond traditional paths.</p>

            <p>YM College's microbiology department doesn't just teach science; it creates scientists. The combination of excellent infrastructure, dedicated faculty, and research opportunities has prepared me for a career in research and development.</p>
        `
    },
    4: {
        title: "Cultural Fest 2024: A Celebration of Diversity",
        author: "Anjali Mehta",
        date: "Oct 10, 2024",
        readTime: "5 min read",
        category: "Events",
        content: `
            <p>Organizing YM College's annual cultural fest was the most challenging and rewarding experience of my college life. As the event coordinator, I witnessed firsthand how our diverse student body came together to create something magical.</p>

            <h3>The Vision</h3>
            <p>Our theme for 2024 was "Unity in Diversity." We wanted to showcase the rich cultural heritage of our students who come from different states and backgrounds. The planning started six months in advance, with students from all departments volunteering to help.</p>

            <h3>The Challenges</h3>
            <p>Coordinating 50+ events, managing a team of 200 volunteers, and ensuring everything ran smoothly was no easy task. There were budget constraints, logistical challenges, and countless last-minute changes. But the college administration's support and our team's dedication kept us going.</p>

            <h3>The Celebration</h3>
            <p>The three-day fest was a spectacular success. We had classical dance performances, rock band competitions, fashion shows, art exhibitions, and food stalls representing different cuisines. The auditorium was packed for every event, and the energy was electric.</p>

            <h3>The Impact</h3>
            <p>The fest wasn't just about entertainment; it was about building connections. Students who had never interacted before became friends. The arts students collaborated with commerce students on event management, and science students helped with technical setups.</p>

            <p>This experience taught me leadership, crisis management, and the power of teamwork. YM College's emphasis on holistic development – combining academics with extracurricular activities – creates well-rounded individuals ready to face any challenge.</p>
        `
    },
    5: {
        title: "Balancing Sports and Academics: My Experience",
        author: "Amit Kulkarni",
        date: "Oct 5, 2024",
        readTime: "4 min read",
        category: "Sports",
        content: `
            <p>Being a student-athlete at YM College has taught me discipline, time management, and the importance of pursuing passions alongside academics. My journey of balancing basketball and physics has been challenging but incredibly fulfilling.</p>

            <h3>The Support System</h3>
            <p>YM College's sports department and academic faculty work together to support student-athletes. When I had important matches during exam season, my professors were understanding and helped me plan my study schedule. The college's sports complex, with its excellent basketball court and gym, provided the perfect training environment.</p>

            <h3>Time Management</h3>
            <p>Balancing early morning practice sessions with lectures and lab work required strict discipline. I learned to optimize my study time, using breaks between classes effectively and staying organized with assignments. The college library's extended hours were a blessing during exam preparation.</p>

            <h3>Achievements</h3>
            <p>In my second year, I was selected for the state-level basketball team while maintaining a distinction in physics. This wouldn't have been possible without the college's flexible approach and the encouragement from both my coach and professors.</p>

            <h3>Life Lessons</h3>
            <p>Sports taught me teamwork and resilience – qualities that helped me in group projects and research work. Physics taught me analytical thinking – skills that improved my game strategy. YM College showed me that excellence in one field doesn't mean compromising another.</p>

            <p>To fellow students: don't give up on your passions. YM College provides the environment and support to excel in multiple areas. The key is dedication, time management, and making use of the resources available.</p>
        `
    },
    6: {
        title: "From Campus to Corporate: My Placement Journey",
        author: "Vikram Joshi",
        date: "Sep 30, 2024",
        readTime: "7 min read",
        category: "Placement",
        content: `
            <p>Landing my dream job at a top IT company was the culmination of three years of hard work, preparation, and the excellent support from YM College's placement cell. Here's my complete placement journey.</p>

            <h3>The Preparation Phase</h3>
            <p>The placement cell started preparing us from the second year itself. They organized workshops on resume building, aptitude tests, and interview skills. Guest lectures from industry professionals gave us insights into what companies look for in candidates.</p>

            <h3>Skill Development</h3>
            <p>Beyond academics, I focused on building practical skills. I completed online certifications in data structures, algorithms, and web development. The college's computer lab provided 24/7 access, allowing me to practice coding problems and work on personal projects.</p>

            <h3>Mock Interviews</h3>
            <p>The placement cell conducted multiple rounds of mock interviews. Initially, I struggled with technical questions and communication. But with each session, I improved. The feedback from faculty and alumni who conducted these mocks was invaluable.</p>

            <h3>The Campus Drive</h3>
            <p>When my target company visited campus, I was nervous but prepared. The written test covered aptitude, technical knowledge, and coding. Thanks to the preparation, I cleared it and moved to the technical interview round.</p>

            <h3>The Interview Experience</h3>
            <p>The technical interview tested my problem-solving skills and coding ability. The interviewers were impressed with my projects and the depth of my knowledge. The HR round focused on my goals, teamwork abilities, and cultural fit.</p>

            <h3>The Offer</h3>
            <p>Receiving the offer letter was an emotional moment. It validated all the hard work and late nights. But more importantly, it showed how YM College's holistic approach – combining strong academics, practical skills, and soft skills training – prepares students for successful careers.</p>

            <h3>Advice for Juniors</h3>
            <p>Start preparing early. Make use of the placement cell's resources. Build projects that showcase your skills. Practice coding regularly. Work on communication skills. And most importantly, stay confident and believe in yourself.</p>

            <p>YM College doesn't just provide education; it builds careers. The placement cell's dedication, faculty support, and excellent infrastructure create an ecosystem where students can achieve their career goals.</p>
        `
    }
};

// Open story modal
function openStory(storyId) {
    const story = storyContent[storyId];
    if (!story) return;

    const modalBody = document.getElementById('storyModalBody');
    modalBody.innerHTML = `
        <div class="story-header">
            <h2>${story.title}</h2>
            <div class="story-meta">
                <div class="story-meta-item">
                    <i class="fas fa-user"></i>
                    <span>${story.author}</span>
                </div>
                <div class="story-meta-item">
                    <i class="fas fa-calendar"></i>
                    <span>${story.date}</span>
                </div>
                <div class="story-meta-item">
                    <i class="fas fa-clock"></i>
                    <span>${story.readTime}</span>
                </div>
                <div class="story-meta-item">
                    <i class="fas fa-tag"></i>
                    <span>${story.category}</span>
                </div>
            </div>
        </div>
        <div class="story-content">
            ${story.content}
        </div>
    `;

    const modal = document.getElementById('storyModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close story modal
function closeStory() {
    const modal = document.getElementById('storyModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Check login and open write blog modal
function checkLoginAndWrite() {
    const token = localStorage.getItem('token');
    
    if (!token) {
        alert('Please login to write a blog. You will be redirected to the login page.');
        window.location.href = 'auth.html';
        return;
    }

    openBlogModal();
}

// Open write blog modal
function openBlogModal() {
    const modal = document.getElementById('writeBlogModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close write blog modal
function closeBlogModal() {
    const modal = document.getElementById('writeBlogModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Character counter for blog content
document.addEventListener('DOMContentLoaded', function() {
    const blogContent = document.getElementById('blogContent');
    const charCount = document.getElementById('charCount');

    if (blogContent && charCount) {
        blogContent.addEventListener('input', function() {
            charCount.textContent = this.value.length;
        });
    }

    // Handle blog form submission
    const blogForm = document.getElementById('blogForm');
    if (blogForm) {
        blogForm.addEventListener('submit', handleBlogSubmit);
    }

    // Close modals on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeStory();
            closeBlogModal();
        }
    });
});

// Handle blog submission
async function handleBlogSubmit(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBlogBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    // Show loading state
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';
    submitBtn.disabled = true;

    // Get form data
    const formData = {
        title: document.getElementById('blogTitle').value,
        author: document.getElementById('blogAuthor').value,
        category: document.getElementById('blogCategory').value,
        content: document.getElementById('blogContent').value,
        tags: document.getElementById('blogTags').value
    };

    try {
        // Simulate API call (replace with actual API endpoint)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Show success message
        document.getElementById('blogSuccessMessage').style.display = 'flex';
        document.getElementById('blogForm').reset();
        document.getElementById('charCount').textContent = '0';

        // Close modal after 3 seconds
        setTimeout(() => {
            closeBlogModal();
            document.getElementById('blogSuccessMessage').style.display = 'none';
        }, 3000);

    } catch (error) {
        alert('Error submitting blog. Please try again.');
    } finally {
        // Reset button state
        btnText.style.display = 'inline-flex';
        btnLoader.style.display = 'none';
        submitBtn.disabled = false;
    }
}

// File handling functionality
function handleFileSelect(input, previewId) {
    const preview = document.getElementById(previewId);
    const files = input.files;
    
    if (!files || files.length === 0) return;
    
    preview.innerHTML = '';
    
    Array.from(files).forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-preview-item';
        
        const fileInfo = document.createElement('div');
        fileInfo.className = 'file-preview-info';
        
        // Check file type and create appropriate preview
        if (file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.src = URL.createObjectURL(file);
            fileItem.appendChild(img);
        } else if (file.type.startsWith('video/')) {
            const video = document.createElement('video');
            video.src = URL.createObjectURL(file);
            video.controls = true;
            fileItem.appendChild(video);
        } else if (file.type === 'application/pdf') {
            const icon = document.createElement('i');
            icon.className = 'fas fa-file-pdf';
            icon.style.fontSize = '2rem';
            icon.style.color = '#e74c3c';
            fileItem.appendChild(icon);
        }
        
        // File info
        const fileName = document.createElement('strong');
        fileName.textContent = file.name;
        fileInfo.appendChild(fileName);
        
        const fileSize = document.createElement('small');
        fileSize.textContent = formatFileSize(file.size);
        fileInfo.appendChild(fileSize);
        
        fileItem.appendChild(fileInfo);
        
        // Remove button
        const removeBtn = document.createElement('button');
        removeBtn.className = 'file-remove-btn';
        removeBtn.type = 'button';
        removeBtn.innerHTML = '<i class="fas fa-times"></i>';
        removeBtn.onclick = function() {
            fileItem.remove();
            // Clear the input if no more files
            if (preview.children.length === 0) {
                input.value = '';
            }
        };
        fileItem.appendChild(removeBtn);
        
        preview.appendChild(fileItem);
    });
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Smooth scroll animation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
