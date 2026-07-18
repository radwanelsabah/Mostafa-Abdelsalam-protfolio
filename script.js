const loader = document.querySelector('.loading-screen');
const header = document.querySelector('.header');
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader?.classList.add('hidden');
  }, 700);
});

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 60);
  backToTop?.classList.toggle('show', window.scrollY > 500);
});

// Mobile nav
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('show');
  navToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

document.querySelectorAll('.nav-links .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('show');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Smooth in-page scrolling — driven by data attributes on <button> elements
// rather than <a href="#..."> anchors, so this never looks like real navigation.
document.querySelectorAll('[data-scroll-target]').forEach((el) => {
  el.addEventListener('click', () => {
    const target = document.getElementById(el.getAttribute('data-scroll-target'));
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

document.querySelectorAll('[data-scroll-top]').forEach((el) => {
  el.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Theme toggle (persisted)
const storedTheme = localStorage.getItem('portfolio-theme');
const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
const theme = storedTheme || preferredTheme;
body.setAttribute('data-theme', theme);
if (themeToggle) themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';

themeToggle?.addEventListener('click', () => {
  const nextTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', nextTheme);
  localStorage.setItem('portfolio-theme', nextTheme);
  themeToggle.textContent = nextTheme === 'dark' ? '🌙' : '☀️';
});

// Typing effect
const typingWords = ['Structural Design', 'Technical Office', 'Construction Insight'];
const typedText = document.querySelector('.typed-text');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let typingIndex = 0;
let charIndex = 0;

function typeEffect() {
  if (!typedText) return;
  const currentWord = typingWords[typingIndex];
  typedText.textContent = currentWord.slice(0, charIndex);
  charIndex += 1;

  if (charIndex > currentWord.length) {
    setTimeout(() => {
      charIndex = 0;
      typingIndex = (typingIndex + 1) % typingWords.length;
      typeEffect();
    }, 900);
    return;
  }

  setTimeout(typeEffect, 110);
}

if (prefersReducedMotion) {
  if (typedText) typedText.textContent = typingWords[0];
} else {
  typeEffect();
}

// Animated counters
const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      const endValue = Number(target.getAttribute('data-count'));
      let current = 0;
      const increment = Math.max(1, Math.ceil(endValue / 25));
      const timer = setInterval(() => {
        current += increment;
        if (current >= endValue) {
          current = endValue;
          clearInterval(timer);
        }
        target.textContent = String(current);
      }, 55);
      observer.unobserve(target);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// Skill progress bars
const progressBars = document.querySelectorAll('.progress-bar span');
const progressObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

progressBars.forEach((bar) => progressObserver.observe(bar));

// Scroll reveal
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Contact form (front-end only — wire up to a real backend/service to actually send mail)
const contactForm = document.querySelector('.contact-form');
const formNote = document.querySelector('[data-form-note]');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = contactForm.querySelector('[name="name"]');
  const email = contactForm.querySelector('[name="email"]');
  const message = contactForm.querySelector('[name="message"]');

  const isValid =
    name?.value.trim() &&
    email?.value.trim() &&
    /.+@.+\..+/.test(email.value) &&
    message?.value.trim();

  if (!isValid) {
    if (formNote) {
      formNote.textContent = 'Please fill in your name, a valid email, and a message.';
      formNote.classList.add('error');
    }
    return;
  }

  if (formNote) {
    formNote.classList.remove('error');
    formNote.textContent = "Thanks for reaching out — I'll get back to you soon.";
  }
  contactForm.reset();
});

// Back to top
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
