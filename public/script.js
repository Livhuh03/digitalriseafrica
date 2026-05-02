/* ==============================================
   DIGITAL RISE AFRICA — script.js
   Vanilla JS: nav, scroll, animations, form, counters
   ============================================== */

(function () {
  'use strict';

  /* ---- DOM refs ---- */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navLinks    = document.getElementById('navLinks');
  const navOverlay  = document.getElementById('navOverlay');
  const backToTop   = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn   = document.getElementById('submitBtn');
  const yearSpan    = document.getElementById('currentYear');

  /* ---- Set current year ---- */
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  /* ======================================================
     NAVBAR: scroll effect + active link tracking
     ====================================================== */
  let lastScroll = 0;

  function onScroll() {
    const scrollY = window.scrollY;

    /* Scrolled class for blur/bg effect */
    if (scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    /* Back-to-top button visibility */
    if (scrollY > 400) {
      backToTop.hidden = false;
    } else {
      backToTop.hidden = true;
    }

    /* Active nav link based on section in view */
    updateActiveNavLink();

    lastScroll = scrollY;
  }

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(anchor => {
      anchor.classList.remove('active');
      if (anchor.getAttribute('href') === `#${current}`) {
        anchor.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ======================================================
     MOBILE MENU
     ====================================================== */
  function openMenu() {
    navLinks.classList.add('open');
    navOverlay.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    navOverlay.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  navOverlay.addEventListener('click', closeMenu);

  /* Close menu on nav link click */
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* Close on Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
  });

  /* ======================================================
     SMOOTH SCROLL for anchor links
     ====================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  /* Back to top */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ======================================================
     SCROLL REVEAL (IntersectionObserver)
     ====================================================== */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          /* Stagger children slightly */
          entry.target.style.transitionDelay = `${i * 0.05}s`;
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ======================================================
     ANIMATED COUNTERS
     ====================================================== */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.textContent.replace(/[0-9]/g, ''); /* +, % etc. */
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, step);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    counterObserver.observe(el);
  });

  /* ======================================================
     PRICING TABS
     ====================================================== */
  const tabs   = document.querySelectorAll('.pricing-tab');
  const panels = document.querySelectorAll('.pricing-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = `pricing-${tab.dataset.tab}`;

      /* Update tabs */
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      /* Update panels */
      panels.forEach(panel => {
        panel.classList.remove('active');
        panel.hidden = true;
      });

      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.hidden = false;

        /* Re-trigger reveal animations for newly visible cards */
        targetPanel.querySelectorAll('.reveal').forEach(el => {
          el.classList.remove('visible');
          /* Force reflow */
          void el.offsetWidth;
          el.classList.add('visible');
        });
      }
    });

    /* Keyboard navigation for tabs */
    tab.addEventListener('keydown', e => {
      const tabList = Array.from(tabs);
      const idx = tabList.indexOf(tab);
      if (e.key === 'ArrowRight') {
        tabList[(idx + 1) % tabList.length].focus();
        tabList[(idx + 1) % tabList.length].click();
      }
      if (e.key === 'ArrowLeft') {
        tabList[(idx - 1 + tabList.length) % tabList.length].focus();
        tabList[(idx - 1 + tabList.length) % tabList.length].click();
      }
    });
  });

  /* ======================================================
     CONTACT FORM VALIDATION & SUBMISSION
     ====================================================== */
  function getField(id)     { return document.getElementById(id); }
  function getError(id)     { return document.getElementById(`${id}-error`); }

  function showError(fieldId, message) {
    const field = getField(fieldId);
    const error = getError(fieldId);
    if (field)  field.classList.add('error');
    if (error)  error.textContent = message;
    return false;
  }

  function clearError(fieldId) {
    const field = getField(fieldId);
    const error = getError(fieldId);
    if (field) field.classList.remove('error');
    if (error) error.textContent = '';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    let valid = true;

    /* Name */
    clearError('name');
    const name = getField('name').value.trim();
    if (!name) {
      valid = showError('name', 'Please enter your full name.');
    } else if (name.length < 2) {
      valid = showError('name', 'Name must be at least 2 characters.');
    }

    /* Email */
    clearError('email');
    const email = getField('email').value.trim();
    if (!email) {
      valid = showError('email', 'Please enter your email address.');
    } else if (!validateEmail(email)) {
      valid = showError('email', 'Please enter a valid email address.');
    }

    /* Service */
    clearError('service');
    const service = getField('service').value;
    if (!service) {
      valid = showError('service', 'Please select a service.');
    }

    /* Message */
    clearError('message');
    const message = getField('message').value.trim();
    if (!message) {
      valid = showError('message', 'Please enter your message.');
    } else if (message.length < 20) {
      valid = showError('message', 'Message must be at least 20 characters.');
    }

    return valid;
  }

  /* Live validation on blur */
  ['name', 'email', 'service', 'message'].forEach(id => {
    const field = getField(id);
    if (!field) return;
    field.addEventListener('blur', () => validateForm());
    field.addEventListener('input', () => clearError(id));
  });

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      if (!validateForm()) {
        /* Scroll to first error */
        const firstError = contactForm.querySelector('.error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstError.focus();
        }
        return;
      }

      /* Simulate submission (replace with real fetch/API call) */
      const btnText    = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');

      submitBtn.disabled = true;
      if (btnText)    btnText.hidden    = true;
      if (btnLoading) btnLoading.hidden = false;

      await simulateSubmit();

      /* Show success */
      contactForm.querySelectorAll('input, select, textarea').forEach(el => { el.value = ''; });
      submitBtn.hidden    = true;
      formSuccess.hidden  = false;

      /* Reset after 6 seconds */
      setTimeout(() => {
        submitBtn.hidden   = false;
        submitBtn.disabled = false;
        if (btnText)    btnText.hidden    = false;
        if (btnLoading) btnLoading.hidden = true;
        formSuccess.hidden = true;
      }, 6000);
    });
  }

  /* Simulates a network delay — replace body with real fetch() */
  function simulateSubmit() {
    return new Promise(resolve => setTimeout(resolve, 1500));
  }

  /* ======================================================
     CARD HOVER: subtle 3D tilt on pricing/overview cards
     ====================================================== */
  function applyTilt(card) {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = dy * -4;
      const tiltY  = dx *  4;
      card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  }

  /* Only apply on non-touch devices */
  if (!window.matchMedia('(hover: none)').matches) {
    document.querySelectorAll('.pricing-card, .overview-card').forEach(applyTilt);
  }

  /* ======================================================
     SERVICE BLOCK: scroll entrance stagger
     ====================================================== */
  const serviceObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity    = '1';
          entry.target.style.transform  = 'translateX(0)';
          serviceObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.service-block').forEach((block, i) => {
    const isReverse = block.classList.contains('service-block--reverse');
    block.style.opacity   = '0';
    block.style.transform = `translateX(${isReverse ? '40px' : '-40px'})`;
    block.style.transition = `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`;
    serviceObserver.observe(block);
  });

  /* ======================================================
     HERO: parallax orbs on mouse move (desktop only)
     ====================================================== */
  if (!window.matchMedia('(hover: none)').matches) {
    const orbs = document.querySelectorAll('.hero-orb');
    document.addEventListener('mousemove', e => {
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      orbs.forEach((orb, i) => {
        const strength = (i + 1) * 10;
        orb.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
      });
    });
  }

  /* ======================================================
     INIT: mark first pricing panel visible
     ====================================================== */
  const firstPanel = document.getElementById('pricing-web');
  if (firstPanel) {
    firstPanel.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

})();
