/* ============================================================
  SCRIPT.JS — Lightweight Vanilla JS
  Features:
    1. Scroll Reveal (Intersection Observer) — 60fps friendly
    2. Mobile Hamburger Menu Toggle
    3. Contact Form Validation
    4. Dynamic Copyright Year
============================================================ */

'use strict';

// ============================================================
// 1. SCROLL REVEAL — Intersection Observer
//    Animates elements with the `.reveal` class into view.
//    Uses `opacity` + `transform` for GPU-accelerated 60fps.
// ============================================================
(function initReveal() {
  /* Grab all elements that should animate on scroll */
  const revealElements = document.querySelectorAll('.reveal');

  /* Exit early if no elements found */
  if (!revealElements.length) return;

  /* Create an IntersectionObserver instance */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        /* When the element enters the viewport */
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          /* Unobserve after revealing — animates only once */
          observer.unobserve(entry.target);
        }
      });
    },
    {
      /* Trigger when 15% of the element is visible */
      threshold: 0.15,
      /* Slight offset so it triggers a bit before the element
         actually reaches the viewport (feels smoother) */
      rootMargin: '0px 0px -50px 0px',
    }
  );

  /* Start observing each reveal element */
  revealElements.forEach((el) => observer.observe(el));
})();

// ============================================================
// 2. MOBILE HAMBURGER MENU
//    Toggles the navigation menu open/closed on small screens.
// ============================================================
(function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  /* If either element is missing, skip setup */
  if (!hamburger || !nav) return;

  hamburger.addEventListener('click', () => {
    /* Toggle 'open' class on nav for slide-down animation */
    const isOpen = nav.classList.toggle('open');

    /* Toggle 'active' on hamburger for X animation */
    hamburger.classList.toggle('active');

    /* Update ARIA attribute for accessibility */
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  /* Close the menu when a nav link is clicked */
  const navLinks = nav.querySelectorAll('.nav__link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Close the menu if user clicks outside the nav */
  document.addEventListener('click', (e) => {
    if (
      nav.classList.contains('open') &&
      !nav.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      nav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
})();

// ============================================================
// 3. CONTACT FORM VALIDATION
//    Validates: name (non-empty), email (valid format),
//    message (minimum length). Shows inline error messages.
//    On success, hides the form and shows a thank-you message.
// ============================================================
(function initFormValidation() {
  const form = document.getElementById('contactForm');

  /* Exit if the form doesn't exist on this page */
  if (!form) return;

  /* --- Helper: display an error message for a field --- */
  const setError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.add('error');
    if (errorEl) errorEl.textContent = message;
  };

  /* --- Helper: clear the error for a field --- */
  const clearError = (inputId, errorId) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.remove('error');
    if (errorEl) errorEl.textContent = '';
  };

  /* --- Helper: validate email format using a regex --- */
  const isValidEmail = (email) => {
    /* Standard email regex (not overly strict, good for learning) */
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  /* --- Form submit handler --- */
  form.addEventListener('submit', (e) => {
    /* Prevent the page from reloading */
    e.preventDefault();

    /* Grab field values & trim whitespace */
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    /* ---- Reset all previous errors ---- */
    clearError('name', 'nameError');
    clearError('email', 'emailError');
    clearError('message', 'messageError');

    /* ---- Validation flags ---- */
    let isValid = true;

    /* 1. Name: must be non-empty */
    if (name === '') {
      setError('name', 'nameError', 'Please enter your name.');
      isValid = false;
    }

    /* 2. Email: must be non-empty and valid format */
    if (email === '') {
      setError('email', 'emailError', 'Please enter your email address.');
      isValid = false;
    } else if (!isValidEmail(email)) {
      setError('email', 'emailError', 'Please enter a valid email (e.g., name@example.com).');
      isValid = false;
    }

    /* 3. Message: must be at least 10 characters */
    if (message === '') {
      setError('message', 'messageError', 'Please enter your message.');
      isValid = false;
    } else if (message.length < 10) {
      setError(
        'message',
        'messageError',
        'Message must be at least 10 characters long.'
      );
      isValid = false;
    }

    /* ---- If validation fails, stop here ---- */
    if (!isValid) return;

    /* ---- SUCCESS: hide the form, show success message ---- */
    form.classList.add('hidden');
    document.getElementById('formSuccess').classList.remove('hidden');

    /* (Optional) Log the data so the student can see how it flows */
    console.log('Form submitted with:', { name, email, message });
  });

  /* --- Real-time error clearing when the user starts typing --- */
  /* This gives immediate feedback without waiting for submit.    */
  const clearFieldError = (inputId, errorId) => {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener('input', () => clearError(inputId, errorId));
  };

  clearFieldError('name', 'nameError');
  clearFieldError('email', 'emailError');
  clearFieldError('message', 'messageError');
})();

// ============================================================
// 4. DYNAMIC COPYRIGHT YEAR
//    Automatically sets the current year in the footer.
// ============================================================
(function setCopyrightYear() {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
})();