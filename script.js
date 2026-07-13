// script.js — ULTIMA landing page
// three small, independent things happening here:
//   1. mobile nav dropdown
//   2. scroll-triggered fade-ins
//   3. contact form (front-end only, no backend hooked up yet)

// ---------- mobile nav ----------
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    // keep aria-expanded in sync for screen readers
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// ---------- scroll reveal ----------
// grabbing the sections/cards that should fade+slide in as you scroll past them.
// tagging them with data-reveal here (rather than in the HTML) so the CSS
// selector list and the JS selector list can't drift out of sync
const revealTargets = document.querySelectorAll(
  '.about-head, .about-body, .adv-card, .logos-row li, .cta-card'
);
revealTargets.forEach((el) => el.setAttribute('data-reveal', ''));

// threshold .15 = fires once ~15% of the element is on screen, feels early
// enough that it doesn't lag behind the scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // only animate once, don't re-trigger on scroll back up
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => observer.observe(el));

// ---------- contact form ----------
// NOTE: this doesn't actually send anything anywhere yet — just prevents the
// page reload and shows a thank-you line. wire this up to Formspree / an API
// route / whatever before this goes live for real
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.textContent = "Thanks — we'll be in touch shortly.";
    form.reset();
  });
}
