// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.classList.contains('skill-progress')) {
                // The width is already set in HTML via style, 
                // but we could animate it here if we wanted.
            }
        }
    });
}, observerOptions);

// Logic for simple navbar transparency on scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(5, 5, 5, 0.95)';
        navbar.style.padding = '1rem 0';
    } else {
        navbar.style.background = 'rgba(5, 5, 5, 0.8)';
        navbar.style.padding = '1.5rem 0';
    }
});

console.log("Portfolio script loaded.");
