/* ============================================================
   YOUNGISSTAN STUDIO — MASTER JAVASCRIPT
   ============================================================ */

'use strict';

/* ─── DOM READY ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. HAMBURGER MENU ─────────────────────────────────── */
  const hamburger    = document.querySelector('.hamburger');
  const mobileMenu   = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* ── 2. HEADER SCROLL SHADOW ───────────────────────────── */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.style.boxShadow = '0 4px 32px rgba(0,0,0,0.5)';
      } else {
        header.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  /* ── 3. ACCORDION ──────────────────────────────────────── */
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item   = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.accordion-item.active').forEach(el => {
        el.classList.remove('active');
      });

      // Open clicked (if was closed)
      if (!isOpen) item.classList.add('active');
    });
  });

  /* ── 4. SCROLL-IN ANIMATIONS ───────────────────────────── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  /* ── 5. ANIMATED COUNTERS ──────────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      let current  = 0;
      const step   = Math.ceil(target / 60);

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, 20);

      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  /* ── 6. LED ANIMATION (faders) ─────────────────────────── */
  function animateLEDs() {
    const leds = document.querySelectorAll('.led');
    leds.forEach(led => {
      const levels = Math.floor(Math.random() * 14) + 1;
      const allLeds = led.closest('.led-meter')?.querySelectorAll('.led');
      if (!allLeds) return;
      allLeds.forEach((l, i) => {
        l.style.opacity = i < levels ? '0.9' : '0.12';
      });
    });
  }
  setInterval(animateLEDs, 120);

  /* ── 7. FADER HEIGHT ANIMATION ─────────────────────────── */
  function animateFaders() {
    document.querySelectorAll('.fader-fill').forEach(fill => {
      const h = (Math.random() * 70 + 15).toFixed(0);
      fill.style.height = h + '%';
    });
    document.querySelectorAll('.fader-cap').forEach(cap => {
      const b = (Math.random() * 60 + 10).toFixed(0);
      cap.style.bottom = b + '%';
    });
  }
  setInterval(animateFaders, 1800);
  animateFaders();

  /* ── 8. CONTACT FORM (Formspree) ───────────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn  = contactForm.querySelector('button[type="submit"]');
      const orig = btn.textContent;

      btn.textContent = 'Sending…';
      btn.disabled    = true;

      const formData = new FormData(contactForm);

      try {
        // Replace YOUR_FORM_ID with actual Formspree endpoint
        const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
          method:  'POST',
          body:    formData,
          headers: { 'Accept': 'application/json' }
        });

        if (res.ok) {
          showToast('✅ Message sent! We\'ll contact you shortly.');
          contactForm.reset();
        } else {
          showToast('❌ Something went wrong. Please call us directly.');
        }
      } catch {
        // Fallback: show WhatsApp
        const name   = formData.get('name') || '';
        const course = formData.get('course') || 'your course';
        const msg    = encodeURIComponent(
          `Hi, I'm ${name} and I'm interested in ${course} at Youngisstan Studio.`
        );
        window.open(`https://wa.me/919XXXXXXXXX?text=${msg}`, '_blank');
      }

      btn.textContent = orig;
      btn.disabled    = false;
    });
  }

  /* ── 9. TOAST NOTIFICATION ─────────────────────────────── */
  function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
      position:fixed; bottom:100px; right:32px; z-index:9999;
      background:var(--bg-card); border:1px solid var(--border);
      color:var(--text); padding:14px 20px; border-radius:10px;
      font-size:0.9rem; backdrop-filter:blur(12px);
      box-shadow:0 8px 32px rgba(0,0,0,0.4);
      animation:slideInToast 0.4s ease forwards;
    `;
    document.body.appendChild(toast);

    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideInToast {
        from { opacity:0; transform:translateX(20px); }
        to   { opacity:1; transform:translateX(0); }
      }
    `;
    document.head.appendChild(style);

    setTimeout(() => toast.remove(), 4000);
  }

  /* ── 10. ACTIVE NAV LINK ───────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.style.color = 'var(--primary)';
    }
  });

  /* ── 11. GLITCH TEXT EFFECT ────────────────────────────── */
  const glitchEl = document.querySelector('.glitch-text');
  if (glitchEl) {
    const original = glitchEl.textContent;
    const chars    = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

    glitchEl.addEventListener('mouseenter', () => {
      let iterations = 0;
      const interval = setInterval(() => {
        glitchEl.textContent = original.split('').map((char, i) => {
          if (i < iterations) return original[i];
          if (char === ' ')   return ' ';
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('');

        if (iterations >= original.length) clearInterval(interval);
        iterations += 1.5;
      }, 40);
    });
  }

  /* ── 12. SMOOTH SCROLL FOR ANCHOR LINKS ────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
