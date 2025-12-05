// ============================================
// Theme Toggle
// ============================================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light
const savedTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = body. getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    localStorage. setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList. add('fa-moon');
    }
}

// ============================================
// Mobile Navigation
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList. toggle('active');
});

// Close menu when clicking a nav link
navLinks. forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList. remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && ! navMenu.contains(e.target)) {
        hamburger. classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// Smooth Scroll for Navigation Links
// ============================================
document.querySelectorAll('a[href^="#"]'). forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this. getAttribute('href'));
        if (target) {
            target. scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Navbar Background on Scroll
// ============================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--card-shadow)';
    } else {
        navbar.style. boxShadow = 'none';
    }
});

// ============================================
// Active Navigation Link on Scroll
// ============================================
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ============================================
// Intersection Observer for Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target. classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.skill-card, .timeline-item, .project-card, .education-card, .contact-card, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0. 6s ease';
    observer.observe(el);
});

// Add animate-in styles
const style = document.createElement('style');
style. textContent = `
    . animate-in {
        opacity: 1 !important;
        transform: translateY(0) ! important;
    }
`;
document.head. appendChild(style);

// ============================================
// Stagger Animation for Skill Cards
// ============================================
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// ============================================
// Typing Effect for Hero Section (Optional Enhancement)
// ============================================
const heroSubtitle = document.querySelector('.hero-subtitle');
const originalText = heroSubtitle.textContent;

function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text. length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment to enable typing effect
// setTimeout(() => typeWriter(heroSubtitle, originalText, 30), 1500);

// ============================================
// Parallax Effect for Hero Blob
// ============================================
const heroBlob = document.querySelector('. hero-blob');
const heroCircles = document.querySelectorAll('.hero-circle');

document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    if (heroBlob) {
        heroBlob. style.transform = `translate(${mouseX * 30}px, ${mouseY * 30}px)`;
    }
    
    heroCircles.forEach((circle, index) => {
        const speed = (index + 1) * 15;
        circle. style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
    });
});

// ============================================
// Console Easter Egg
// ============================================
console.log('%c👋 Hello, fellow developer! ', 'font-size: 24px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio.  Feel free to connect! ', 'font-size: 14px;');
console.log('%c🔗 LinkedIn: https://www.linkedin.com/in/rajkumar-ravichandran-a4a33b14b/', 'font-size: 12px; color: #0077b5;');
console. log('%c🐙 GitHub: https://github.com/rajravi24', 'font-size: 12px; color: #333;');

// ============================================
// Prevent Flash of Unstyled Content
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.visibility = 'visible';
});