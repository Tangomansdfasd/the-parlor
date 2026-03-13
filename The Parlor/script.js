/* =========================================
   THE PARLOR — TONSORIAL STUDIO
   script.js
   ========================================= */

(function () {
  'use strict';

  /* ─── Custom Cursor ──────────────────── */
  const cursor = document.getElementById('cursor');
  let mouseX = -100, mouseY = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
    cursor.classList.remove('hidden');
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.add('hidden');
  });

  // Scale cursor on hover over interactive elements
  const hoverTargets = 'a, button, .service-card, .gallery-item, .product-card, .cta-btn, .nav-cta, .text-link, .booking-phone';

  document.querySelectorAll(hoverTargets).forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });

  /* ─── Navigation: Scroll State ───────── */
  const nav = document.getElementById('nav');

  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ─── Hero Parallax ──────────────────── */
  const heroBg = document.getElementById('hero-bg');

  function updateParallax() {
    if (!heroBg) return;
    const scrolled = window.scrollY;
    // Only apply while hero is visible
    if (scrolled < window.innerHeight * 1.4) {
      heroBg.style.transform = `translateY(${scrolled * 0.38}px)`;
    }
  }

  window.addEventListener('scroll', updateParallax, { passive: true });

  /* ─── Hero Entrance Animation ────────── */
  function animateHeroElements() {
    const heroElements = document.querySelectorAll('#hero .animate[data-hero]');
    heroElements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('visible');
      }, 700 + i * 230);
    });
  }

  /* ─── Scroll Reveal (Intersection Observer) ── */
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -48px 0px',
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Assign staggered delays to grid children
  function assignStaggerDelays(selector, baseDelay) {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.dataset.delay = baseDelay + i * 110;
    });
  }

  assignStaggerDelays('.services-grid .service-card', 0);
  assignStaggerDelays('.gallery-grid .gallery-item', 60);
  assignStaggerDelays('.products-grid .product-card', 0);

  // Observe all .animate elements that are NOT hero-entrance elements
  document.querySelectorAll('.animate:not([data-hero])').forEach((el) => {
    revealObserver.observe(el);
  });

  /* ─── Active Nav Link Highlighting ──── */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('#nav .nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + id
          );
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach((s) => sectionObserver.observe(s));

  /* ─── Smooth scroll for same-page anchor links ─ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─── Gallery: subtle mouse-follow depth on hover ── */
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      const img = item.querySelector('img');
      if (img) {
        img.style.transformOrigin = `${50 + x * 8}% ${50 + y * 8}%`;
      }
    });

    item.addEventListener('mouseleave', (e) => {
      const img = item.querySelector('img');
      if (img) {
        img.style.transformOrigin = 'center center';
      }
    });
  });

  /* ─── Boot ───────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateHeroElements);
  } else {
    // Already loaded
    setTimeout(animateHeroElements, 100);
  }

})();
