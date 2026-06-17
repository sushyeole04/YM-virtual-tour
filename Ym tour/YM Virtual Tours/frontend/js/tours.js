// Tours Page JavaScript

let currentDepartment = '';

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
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

// Open tour modal
function openTourModal(departmentName) {
    currentDepartment = departmentName;
    const modal = document.getElementById('tourModal');
    const modalTitle = document.getElementById('modalDepartmentName');
    
    console.log('Opening tour modal for:', departmentName);
    
    modalTitle.textContent = `${departmentName} - Select Tour Area`;
    modal.classList.add('active');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    console.log('Modal should be visible now');
}

// Close tour modal
function closeTourModal() {
    const modal = document.getElementById('tourModal');
    modal.classList.remove('active');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentDepartment = '';
}

// Start tour for specific area
function startTourArea(area) {
    const areaNames = {
        'classes': 'Classes',
        'labs': 'Labs',
        'library': 'Library'
    };
    
    alert(`Starting ${areaNames[area]} tour for ${currentDepartment} department!\n\nThis will launch a 360° virtual tour experience.`);
    
    // In production, this would redirect to the actual virtual tour
    // window.location.href = `virtual-tour.html?dept=${currentDepartment}&area=${area}`;
    
    closeTourModal();
}

// Close modal on outside click
document.addEventListener('click', (e) => {
    const modal = document.getElementById('tourModal');
    if (e.target === modal) {
        closeTourModal();
    }
});
