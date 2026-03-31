// script.js

// Mobile Navigation
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelectorAll('.nav__link');

navToggle.addEventListener('click', () => {
    document.querySelector('.nav').classList.toggle('nav--visible');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav').classList.remove('nav--visible');
    });
});

// Smooth Scrolling
const scrollLinks = document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Validation
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;

    if (!name || !email) {
        alert('Please fill in all fields.');
    } else {
        alert('Form submitted successfully!');
        form.reset();
    }
});

// Animations
const sections = document.querySelectorAll('section');

const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        } else {
            entry.target.classList.remove('fade-in');
        }
    });
}, options);

sections.forEach(section => {
    observer.observe(section);
});

// Interactive Features
const interactiveElements = document.querySelectorAll('.interactive');

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.classList.add('hover');
    });
    element.addEventListener('mouseleave', () => {
        element.classList.remove('hover');
    });
});
