// DOM Elements
const navMenu = document.getElementById('nav-menu');
const navHamburger = document.getElementById('nav-hamburger');
const projectModal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const searchInput = document.getElementById('project-search');

// Animation observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Navigation functionality
function initNavigation() {
    // Mobile menu toggle
    navHamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navHamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navHamburger.classList.remove('active');
        });
    });

    // Update active nav link on scroll
    updateActiveNavOnScroll();
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navHeight = 70; // Height of fixed navbar
        const targetPosition = section.offsetTop - navHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Update active navigation link based on scroll position
function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100; // Offset for navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Project filtering and search functionality
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            filterProjects(filterValue, searchInput.value);
        });
    });

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        filterProjects(activeFilter, searchTerm);
    });

    function filterProjects(filterValue, searchTerm) {
        projectCards.forEach(card => {
            const categories = card.getAttribute('data-category');
            const title = card.getAttribute('data-title');
            const projectText = card.textContent.toLowerCase();
            
            const matchesFilter = filterValue === 'all' || categories.includes(filterValue);
            const matchesSearch = !searchTerm || title.includes(searchTerm) || projectText.includes(searchTerm);
            
            if (matchesFilter && matchesSearch) {
                card.style.display = 'block';
                card.classList.add('fade-in');
                // Re-trigger animation
                card.style.animation = 'none';
                card.offsetHeight; // Trigger reflow
                card.style.animation = null;
            } else {
                card.style.display = 'none';
                card.classList.remove('fade-in');
            }
        });
    }
}

// Project modal functionality
function openProjectModal(projectId) {
    const projectData = getProjectData(projectId);
    if (projectData) {
        modalBody.innerHTML = createModalContent(projectData);
        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Get project data by ID
function getProjectData(projectId) {
    const projects = {
        'sql-injection': {
            title: 'SQL Injection Attack Detection System',
            description: 'Advanced intrusion detection system designed to identify SQL injection attacks using machine learning techniques.',
            fullDescription: `This comprehensive security project implements a sophisticated SQL injection detection system using Naive Bayes classification algorithm combined with network packet analysis tools like Scapy and sklearn. The system is designed to monitor network traffic in real-time and identify potential SQL injection attempts through pattern recognition and anomaly detection.

Key features include:
• Real-time packet analysis and monitoring
• Machine learning-based threat classification
• Engineered features for detecting packet-time delay anomalies
• High accuracy detection with minimal false positives
• Comprehensive logging and alert system

The project demonstrates advanced understanding of cybersecurity principles, machine learning applications in security, and network traffic analysis. It successfully combines theoretical knowledge with practical implementation to create a robust security tool.`,
            technologies: ['Python', 'Naive Bayes', 'Scapy', 'sklearn', 'Network Security', 'Machine Learning'],
            images: ['https://via.placeholder.com/400x300/8b5cf6/ffffff?text=SQL+Injection+Detection'],
            githubUrl: 'https://github.com/rohit-majumder08/sql-injection-detection',
            liveUrl: '#',
            year: '2025',
            category: 'Cyber Security'
        },
        'password-manager': {
            title: 'Secure Password Manager',
            description: 'Full-stack password management application with encrypted credential storage and intuitive user interface.',
            fullDescription: `A comprehensive password management solution built with modern web technologies and security best practices. This application provides users with a secure way to store, manage, and retrieve their passwords using encryption algorithms.

Key features include:
• Caesar Cipher encryption for password storage
• Intuitive and responsive user interface
• Secure credential storage and retrieval
• Password generation with customizable criteria
• Category-based password organization
• Export/import functionality for backup

The application emphasizes both security and user experience, implementing encryption while maintaining ease of use. Built with Bootstrap 5 for responsive design and vanilla JavaScript for core functionality.`,
            technologies: ['Bootstrap 5', 'HTML/CSS', 'JavaScript', 'Caesar Cipher', 'Local Storage', 'Responsive Design'],
            images: ['https://via.placeholder.com/400x300/a78bfa/ffffff?text=Password+Manager'],
            githubUrl: 'https://github.com/rohit-majumder08/password-manager',
            liveUrl: 'https://rohit-password-manager.netlify.app',
            year: '2023',
            category: 'Security Tools'
        },
        'payroll-system': {
            title: 'Payroll Management System',
            description: 'Comprehensive frontend application for managing payroll, attendance, and salary calculations.',
            fullDescription: `A full-featured payroll management system designed to streamline HR processes and employee data management. This frontend-focused application provides an intuitive interface for managing employee information, calculating salaries, and tracking attendance.

Key features include:
• Employee information management
• Attendance tracking and reporting
• Salary calculation with various parameters
• Department-wise employee organization
• Responsive design for all devices
• Data export capabilities
• User-friendly navigation and interface

The system demonstrates proficiency in frontend development, data management, and creating business applications that solve real-world problems. Built with Bootstrap for consistent styling and JavaScript for dynamic functionality.`,
            technologies: ['Bootstrap 5', 'HTML/CSS', 'JavaScript', 'Data Management', 'Responsive Design', 'Chart.js'],
            images: ['https://via.placeholder.com/400x300/c4b5fd/ffffff?text=Payroll+System'],
            githubUrl: 'https://github.com/rohit-majumder08/payroll-management',
            liveUrl: 'https://rohit-payroll-system.netlify.app',
            year: '2022',
            category: 'Web Development'
        },
        'watermarking-tool': {
            title: 'Image Watermarking Tool',
            description: 'Interactive web application for adding watermarks to images with real-time preview functionality.',
            fullDescription: `An advanced image processing web application that allows users to upload images and apply custom watermarks in both text and logo formats. The tool provides real-time preview capabilities and multiple customization options for watermark placement and styling.

Key features include:
• Drag-and-drop image upload interface
• Text and logo watermark options
• Real-time preview with Canvas API
• Customizable watermark positioning
• Opacity and size controls
• Multiple output formats (PNG, JPEG)
• Batch processing capabilities
• Responsive design for all devices

This project showcases advanced JavaScript skills, particularly in working with the Canvas API for image manipulation, file handling, and creating interactive user interfaces. The application demonstrates practical problem-solving for content creators and photographers.`,
            technologies: ['Bootstrap 5', 'HTML/CSS', 'JavaScript', 'Canvas API', 'File API', 'Image Processing'],
            images: ['https://via.placeholder.com/400x300/7c3aed/ffffff?text=Watermarking+Tool'],
            githubUrl: 'https://github.com/rohit-majumder08/image-watermarking-tool',
            liveUrl: 'https://rohit-watermarking-tool.netlify.app',
            year: '2022',
            category: 'Tools & Utilities'
        }
    };

    return projects[projectId] || null;
}

// Create modal content HTML
function createModalContent(project) {
    return `
        <div class="project-modal-content">
            <div class="modal-header">
                <h2 class="modal-title">${project.title}</h2>
                <div class="modal-meta">
                    <span class="modal-year">${project.year}</span>
                    <span class="modal-category">${project.category}</span>
                </div>
            </div>
            
            <div class="modal-images">
                ${project.images.map(img => `
                    <img src="${img}" alt="${project.title} Screenshot" class="modal-image">
                `).join('')}
            </div>
            
            <div class="modal-description">
                <h3>Project Overview</h3>
                <p>${project.fullDescription}</p>
            </div>
            
            <div class="modal-technologies">
                <h3>Technologies Used</h3>
                <div class="modal-tech-tags">
                    ${project.technologies.map(tech => `
                        <span class="tech-tag">${tech}</span>
                    `).join('')}
                </div>
            </div>
            
            <div class="modal-links">
                <a href="${project.githubUrl}" target="_blank" class="btn btn-primary btn-animated">
                    <i class="fab fa-github"></i> View Source Code
                </a>
                ${project.liveUrl !== '#' ? `
                    <a href="${project.liveUrl}" target="_blank" class="btn btn-outline btn-animated">
                        <i class="fas fa-external-link-alt"></i> Live Demo
                    </a>
                ` : ''}
            </div>
        </div>
    `;
}

// Initialize scroll animations
function initScrollAnimations() {
    // Observe all elements with animation classes
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Trigger animations that should start immediately
    setTimeout(() => {
        document.querySelectorAll('.animate-pill').forEach((pill, index) => {
            setTimeout(() => {
                pill.style.animationPlayState = 'running';
            }, index * 100);
        });
    }, 500);
}

// Handle navbar background on scroll with smooth transition
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 50) {
            navbar.style.background = 'rgba(15, 15, 15, 0.98)';
            navbar.style.borderBottom = '1px solid rgba(139, 92, 246, 0.3)';
        } else {
            navbar.style.background = 'rgba(15, 15, 15, 0.95)';
            navbar.style.borderBottom = '1px solid var(--color-grey)';
        }
        
        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Parallax effect for floating elements
function initParallaxEffects() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 0.3;
            element.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });
}

// Handle modal events
function initModalEvents() {
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) {
            closeProjectModal();
        }
    });
}

// Add interactive hover effects
function initInteractiveEffects() {
    // Add tilt effect to cards
    const cards = document.querySelectorAll('.project-card, .skill-category, .timeline-content');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

// Add placeholder images for projects
function addPlaceholderImages() {
    const projectImages = document.querySelectorAll('.project-image img');
    const placeholderColors = ['8b5cf6', 'a78bfa', 'c4b5fd', '7c3aed'];
    const projectNames = ['SQL+Injection', 'Password+Manager', 'Payroll+System', 'Watermarking+Tool'];
    
    projectImages.forEach((img, index) => {
        const color = placeholderColors[index % placeholderColors.length];
        const name = projectNames[index % projectNames.length];
        img.src = `https://via.placeholder.com/400x300/${color}/ffffff?text=${name}`;
        img.alt = `${name.replace(/\+/g, ' ')} Project Screenshot`;
    });
    
    // Add placeholder profile image with better styling
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.src = 'https://via.placeholder.com/150x150/8b5cf6/ffffff?text=RM';
        profileImage.alt = 'Rohit Majumder Profile Photo';
    }
}

// Smooth reveal animations for sections
function initSectionReveal() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease';
    });
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Add loading animation
function initLoadingAnimation() {
    const body = document.body;
    body.style.opacity = '0';
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            body.style.transition = 'opacity 0.5s ease';
            body.style.opacity = '1';
        }, 100);
    });
}

// Performance optimization for animations
function initPerformanceOptimizations() {
    // Reduce animations on slower devices
    if (navigator.hardwareConcurrency <= 2) {
        document.documentElement.style.setProperty('--transition-slow', '0.2s ease');
        document.documentElement.style.setProperty('--transition-normal', '0.15s ease');
    }
    
    // Pause animations when tab is not visible
    document.addEventListener('visibilitychange', () => {
        const animatedElements = document.querySelectorAll('*');
        animatedElements.forEach(el => {
            if (document.hidden) {
                el.style.animationPlayState = 'paused';
            } else {
                el.style.animationPlayState = 'running';
            }
        });
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLoadingAnimation();
    initNavigation();
    initProjectFilters();
    initScrollAnimations();
    initNavbarScroll();
    initParallaxEffects();
    initModalEvents();
    initInteractiveEffects();
    initSectionReveal();
    initPerformanceOptimizations();
    addPlaceholderImages();
    
    console.log('🚀 Portfolio website initialized successfully with enhanced animations!');
});

// Global functions for button onclick events
window.scrollToSection = scrollToSection;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;