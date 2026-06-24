/* ============================================================
   PRODG GLOBAL — Shared JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ── Sticky Navbar ── */
  var navbar = document.getElementById('navbar');
  if (navbar) {
    var scrolled = false;
    window.addEventListener('scroll', function () {
      var shouldScroll = window.scrollY > 40;
      if (shouldScroll !== scrolled) {
        scrolled = shouldScroll;
        navbar.classList.toggle('nav-scrolled', shouldScroll);
      }
    }, { passive: true });
  }

  /* ── Mobile Menu ── */
  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mobileMenu    = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
      /* swap icon */
      var openIcon  = mobileMenuBtn.querySelector('.icon-open');
      var closeIcon = mobileMenuBtn.querySelector('.icon-close');
      if (openIcon && closeIcon) {
        openIcon.classList.toggle('hidden', !isOpen);
        closeIcon.classList.toggle('hidden', isOpen);
      }
    });
    /* close on link click */
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        var openIcon  = mobileMenuBtn.querySelector('.icon-open');
        var closeIcon = mobileMenuBtn.querySelector('.icon-close');
        if (openIcon && closeIcon) {
          openIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
        }
      });
    });
  }

  /* ── Logo Error Fallback ── */
  ['navLogo', 'footerLogo'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener('error', function () {
        this.style.display = 'none';
        var fb = document.getElementById(id + 'Fallback');
        if (fb) fb.style.display = 'flex';
      });
    }
  });

  /* ── Intersection Observer — Fade-in ── */
  if ('IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.fade-in').forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    /* Fallback: show all immediately */
    document.querySelectorAll('.fade-in').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ── Accordion ── */
  document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var content = this.nextElementSibling;
      var isOpen  = this.classList.contains('accordion-open');
      /* close all */
      document.querySelectorAll('.accordion-trigger').forEach(function (b) {
        b.classList.remove('accordion-open');
        var c = b.nextElementSibling;
        if (c) c.classList.remove('open');
      });
      /* open this if it was closed */
      if (!isOpen) {
        this.classList.add('accordion-open');
        if (content) content.classList.add('open');
      }
    });
  });

  /* ── Counter Animation ── */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-target') || el.textContent);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1800;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-target]').forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ── RFQ Form Validation & Submission ── */
  var rfqForm = document.getElementById('rfqForm');
  if (rfqForm) {
    rfqForm.addEventListener('submit', function (e) {
      /* basic required field check */
      var required = rfqForm.querySelectorAll('[required]');
      var valid = true;
      required.forEach(function (field) {
        field.classList.remove('border-red-500');
        if (!field.value.trim()) {
          field.classList.add('border-red-500');
          field.style.borderColor = '#ef4444';
          valid = false;
        }
      });
      if (!valid) {
        e.preventDefault();
        var first = rfqForm.querySelector('.border-red-500, [style*="border-color: rgb(239"]');
        if (first) first.focus();
        return;
      }
      /* Show loading state — FormSubmit handles the actual POST */
      var btn = rfqForm.querySelector('[type="submit"]');
      if (btn) {
        btn.textContent = 'Submitting…';
        btn.disabled = true;
        btn.style.opacity = '0.7';
      }
    });
    /* Clear red borders on input */
    rfqForm.querySelectorAll('[required]').forEach(function (field) {
      field.addEventListener('input', function () {
        this.style.borderColor = '';
      });
    });
  }

  /* ── Smooth Scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Product Interest Checkbox Filter (contact page) ── */
  var productFilter = document.getElementById('productFilter');
  if (productFilter) {
    productFilter.addEventListener('change', function () {
      var val = this.value;
      var specificField = document.getElementById('specificProductWrap');
      if (specificField) specificField.style.display = val ? 'block' : 'none';
    });
  }

})();

/* ============================================================
   LUXURY REVAMP — Phase 2 additions
   ============================================================ */

/* ── 2A. Custom Luxury Cursor ── */
(function () {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  var ring = document.querySelector('.cursor-ring');
  var dot  = document.querySelector('.cursor-dot');
  if (!ring || !dot) return;
  var mx = window.innerWidth / 2, my = window.innerHeight / 2;
  var rx = mx, ry = my;
  var rafId = null;
  document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
  document.querySelectorAll('a,button,[data-tilt]').forEach(function (el) {
    el.addEventListener('mouseenter', function () { ring.classList.add('hovered'); });
    el.addEventListener('mouseleave', function () { ring.classList.remove('hovered'); });
  });
  function loopCursor() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = 'translate3d(' + (rx - 16) + 'px,' + (ry - 16) + 'px,0)';
    dot.style.transform  = 'translate3d(' + (mx - 4)  + 'px,' + (my - 4)  + 'px,0)';
    rafId = requestAnimationFrame(loopCursor);
  }
  function startLoop() { if (!rafId) rafId = requestAnimationFrame(loopCursor); }
  function stopLoop()  { if (rafId)  { cancelAnimationFrame(rafId); rafId = null; } }
  document.addEventListener('visibilitychange', function () {
    document.hidden ? stopLoop() : startLoop();
  });
  startLoop();
}());

/* ── 2B. Text Animation Engine (char + word split) ── */
(function () {
  document.querySelectorAll('.char-reveal').forEach(function (el) {
    var text = el.textContent;
    el.innerHTML = text.split('').map(function (ch, i) {
      return '<span class="char" style="transition-delay:' + (i * 0.025) + 's">' + (ch === ' ' ? '&nbsp;' : ch) + '</span>';
    }).join('');
  });
  document.querySelectorAll('.word-reveal').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w, i) {
      return '<span class="word"><span class="word-inner" style="transition-delay:' + (i * 0.08) + 's">' + w + '</span></span>';
    }).join(' ');
  });
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.char-reveal,.word-reveal,.clip-reveal,.animated-underline').forEach(function (el) {
      el.classList.add('visible');
    });
    return;
  }
  var textObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); textObs.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.char-reveal,.word-reveal,.clip-reveal,.animated-underline').forEach(function (el) {
    textObs.observe(el);
  });
}());

/* ── 2C. Stagger Grid Observer ── */
(function () {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.stagger-item').forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var staggerObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); staggerObs.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.stagger-item').forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
    staggerObs.observe(el);
  });
}());

/* ── 2D. Parallax Scroll ── */
(function () {
  var els = document.querySelectorAll('.parallax-bg');
  if (!els.length) return;
  var ticking = false;
  function onParallax() {
    els.forEach(function (el) {
      var wrap = el.closest('.parallax-section');
      if (!wrap) return;
      var rect = wrap.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        var progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        el.style.transform = 'translate3d(0,' + ((progress - 0.5) * 55) + 'px,0)';
      }
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onParallax); }
  }, { passive: true });
  onParallax();
}());

/* ── 2E. 3D Tilt on Cards ── */
(function () {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.tilt-card, .product-card, .brand-product-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width  - 0.5;
      var y = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = 'perspective(600px) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg) translateZ(4px)';
    });
    card.addEventListener('mouseleave', function () { card.style.transform = ''; });
  });
}());

/* ── 2F. Floating Particles (hero) ── */
(function () {
  var svgEl = document.getElementById('heroParticles');
  if (!svgEl) return;
  var ns = 'http://www.w3.org/2000/svg';
  for (var i = 0; i < 18; i++) {
    var c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', (Math.random() * 100) + '%');
    c.setAttribute('cy', (Math.random() * 100) + '%');
    c.setAttribute('r',  (0.4 + Math.random() * 1.2) + '%');
    c.setAttribute('fill', 'rgba(201,168,76,0.22)');
    c.style.animation = 'float ' + (4 + Math.random() * 6) + 's ' + (Math.random() * 5) + 's ease-in-out infinite';
    svgEl.appendChild(c);
  }
}());

/* ── 2G. Page Loader Dismiss ── */
(function () {
  var loader = document.getElementById('pageLoader');
  if (!loader) return;
  function dismiss() { loader.classList.add('done'); setTimeout(function () { loader.style.display = 'none'; }, 660); }
  if (document.readyState === 'complete') { setTimeout(dismiss, 700); }
  else { window.addEventListener('load', function () { setTimeout(dismiss, 350); }); }
  setTimeout(dismiss, 1600); /* safety fallback */
}());

/* ── 2H. Newsletter Popup ── */
(function () {
  var popup = document.getElementById('newsletterPopup');
  if (!popup) return;
  if (sessionStorage.getItem('nlDismissed')) return;
  var shown = false;
  function showPopup() {
    if (shown) return;
    shown = true;
    popup.classList.add('show');
  }
  var timer = setTimeout(showPopup, 18000);
  function onScrollNL() {
    if ((document.documentElement.scrollTop || document.body.scrollTop) /
        (document.body.scrollHeight - window.innerHeight) >= 0.60) {
      clearTimeout(timer);
      showPopup();
      window.removeEventListener('scroll', onScrollNL);
    }
  }
  window.addEventListener('scroll', onScrollNL, { passive: true });
  popup.querySelectorAll('.newsletter-close,[data-nl-close]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      popup.classList.remove('show');
      sessionStorage.setItem('nlDismissed', '1');
    });
  });
  popup.addEventListener('click', function (e) {
    if (e.target === popup) { popup.classList.remove('show'); sessionStorage.setItem('nlDismissed', '1'); }
  });
}());
