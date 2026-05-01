const preloader = document.getElementById('preloader');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const backToTop = document.getElementById('backToTop');
const themeToggle = document.getElementById('themeToggle');
const bodyEl = document.body;
const typingText = document.getElementById('typingText');
const typingPhrases = ['CSE Student', 'Private Tutor', 'Future Software Developer'];
const savedTheme = localStorage.getItem('theme');

function applyTheme(theme) {
    if (theme === 'dark') {
        bodyEl.classList.add('dark');
        themeToggle.textContent = '☀️';
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
    } else {
        bodyEl.classList.remove('dark');
        themeToggle.textContent = '🌙';
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
    }
    localStorage.setItem('theme', theme);
}

function initializeTheme() {
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        applyTheme(bodyEl.classList.contains('dark') ? 'light' : 'dark');
    });
}

let typingIndex = 0;
let charIndex = 0;
let currentText = '';
let typingForward = true;

window.addEventListener('load', () => {
    if (preloader) {
        preloader.classList.add('loaded');
        setTimeout(() => preloader.remove(), 600);
    }
    animateCounters();
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
            const sectionId = section.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
            });
        }

        if (section.getBoundingClientRect().top < window.innerHeight - 120) {
            section.classList.add('active');
        }
    });

    backToTop.style.display = currentScroll > 400 ? 'grid' : 'none';
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function typeText() {
    const phrase = typingPhrases[typingIndex];
    if (typingForward) {
        currentText = phrase.slice(0, charIndex + 1);
        charIndex++;
        if (currentText === phrase) {
            typingForward = false;
            setTimeout(typeText, 1200);
            return;
        }
    } else {
        currentText = phrase.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            typingForward = true;
            typingIndex = (typingIndex + 1) % typingPhrases.length;
        }
    }
    typingText.textContent = currentText;
    setTimeout(typeText, typingForward ? 120 : 60);
}

typeText();

function animateCounters() {
    const counters = document.querySelectorAll('[data-target]');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const increment = Math.ceil(target / 60);
        const updateCount = () => {
            count += increment;
            if (count < target) {
                counter.textContent = count;
                requestAnimationFrame(updateCount);
            } else {
                counter.textContent = target;
            }
        };
        updateCount();
    });
}
