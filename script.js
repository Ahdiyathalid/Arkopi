/* ============================================
   ARKOPI — JavaScript
   ============================================ */

'use strict';

// ─── SPLASH SCREEN ────────────────────────────
(function initSplash() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  setTimeout(() => splash.classList.add('hidden'), 2600);
})();


// ─── NAVBAR SCROLL ────────────────────────────
(function initNavbar() {
  const nav = document.getElementById('navbar');
  let lastY = 0;

  function onScroll() {
    const y = window.scrollY;
    if (y > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    lastY = y;
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Active link highlighting
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  function highlightLink() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    links.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
  }

  window.addEventListener('scroll', highlightLink, { passive: true });
})();

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    hamburger.classList.toggle('active');
  });
}
function closeMobile() {
  if (mobileMenu) mobileMenu.classList.remove('open');
}


// ─── HERO PARTICLES ────────────────────────────
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const COUNT = 24;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 3 + 1.5;
    const x = Math.random() * 100;
    const duration = Math.random() * 18 + 12;
    const delay = Math.random() * 12;
    const opacity = Math.random() * 0.4 + 0.1;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      bottom: -10px;
      opacity: ${opacity};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    frag.appendChild(p);
  }
  container.appendChild(frag);
})();


// ─── SCROLL REVEAL ────────────────────────────
(function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-up, .reveal-scale');
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach(el => io.observe(el));
})();


// ─── MENU TABS ────────────────────────────────
(function initMenuTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.menu-card');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const cat = tab.dataset.cat;
      cards.forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.style.display = '';
          requestAnimationFrame(() => card.classList.add('visible'));
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();


// ─── TESTIMONIAL CAROUSEL ─────────────────────
(function initTestimonials() {
  const track = document.getElementById('testiTrack');
  const dotsContainer = document.getElementById('testiDots');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  if (!track) return;

  const cards = track.querySelectorAll('.testi-card');
  const total = cards.length;
  let current = 0;
  let isDragging = false;
  let startX = 0;
  let autoInterval;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function getCardWidth() {
    const card = track.querySelector('.testi-card');
    if (!card) return 336;
    return card.getBoundingClientRect().width + 24; // card + gap
  }

  function goTo(idx) {
    current = (idx + total) % total;
    const offset = current * getCardWidth();
    track.style.transform = `translateX(-${offset}px)`;

    dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  prevBtn?.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  // Auto play
  function startAuto() {
    autoInterval = setInterval(() => goTo(current + 1), 4500);
  }
  function resetAuto() {
    clearInterval(autoInterval);
    startAuto();
  }
  startAuto();

  // Touch / drag
  track.addEventListener('mousedown', e => { isDragging = true; startX = e.clientX; });
  track.addEventListener('touchstart', e => { isDragging = true; startX = e.touches[0].clientX; }, { passive: true });
  window.addEventListener('mouseup', e => {
    if (!isDragging) return;
    isDragging = false;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 50) { goTo(diff < 0 ? current + 1 : current - 1); resetAuto(); }
  });
  window.addEventListener('touchend', e => {
    if (!isDragging) return;
    isDragging = false;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) { goTo(diff < 0 ? current + 1 : current - 1); resetAuto(); }
  });

  // Handle resize
  window.addEventListener('resize', () => goTo(current), { passive: true });
})();


// ─── MENU ORDER BUTTON ────────────────────────
document.querySelectorAll('.menu-order').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const card = this.closest('.menu-card');
    const name = card?.querySelector('h3')?.textContent || 'Menu';
    const price = card?.querySelector('.menu-price')?.textContent || '';

    // Visual feedback
    this.textContent = '✓ Ditambahkan';
    this.style.background = 'var(--gold)';
    this.style.color = 'var(--near-black)';
    setTimeout(() => {
      this.textContent = '+ Pesan';
      this.style.background = '';
      this.style.color = '';
    }, 1800);

    // Toast
    showToast(`${name} ${price} ditambahkan!`);
  });
});


// ─── TOAST NOTIFICATION ──────────────────────
function showToast(msg) {
  let toast = document.getElementById('arkopi-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'arkopi-toast';
    toast.style.cssText = `
      position:fixed; bottom:2rem; right:2rem; z-index:9999;
      background:var(--espresso); color:var(--gold);
      padding:.75rem 1.5rem; border-radius:100px;
      font-family:var(--ff-body); font-size:.85rem; font-weight:500;
      box-shadow:0 8px 30px rgba(0,0,0,.3);
      transform:translateY(100px); opacity:0;
      transition:all .4s cubic-bezier(.4,0,.2,1);
      border:1px solid rgba(201,169,110,.2);
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.transform = 'translateY(100px)';
    toast.style.opacity = '0';
  }, 2800);
}


// ─── RESERVATION FORM ─────────────────────────
function handleReservation() {
  const name  = document.getElementById('resName')?.value.trim();
  const email = document.getElementById('resEmail')?.value.trim();
  const phone = document.getElementById('resPhone')?.value.trim();
  const date  = document.getElementById('resDate')?.value;
  const msg   = document.getElementById('resMsg');
  const btn   = document.getElementById('submitRes');

  if (!name || !email || !phone || !date) {
    if (msg) {
      msg.style.display = 'block';
      msg.className = 'res-message error';
      msg.textContent = 'Harap lengkapi semua field yang diperlukan.';
    }
    return;
  }

  // Email basic validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (msg) {
      msg.style.display = 'block';
      msg.className = 'res-message error';
      msg.textContent = 'Harap masukkan alamat email yang valid.';
    }
    return;
  }

  // Simulate submission
  if (btn) { btn.textContent = 'Memproses...'; btn.disabled = true; }

  setTimeout(() => {
    if (msg) {
      msg.style.display = 'block';
      msg.className = 'res-message success';
      msg.textContent = `✓ Terima kasih, ${name}! Reservasi untuk ${formatDate(date)} berhasil. Kami akan menghubungi Anda segera.`;
    }
    if (btn) { btn.textContent = 'Pesan Sekarang'; btn.disabled = false; }
    // Clear form
    ['resName','resEmail','resPhone','resDate'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const sel = document.getElementById('resGuests');
    if (sel) sel.selectedIndex = 0;
    showToast('Reservasi berhasil dikirim! 🎉');
  }, 1400);
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}


// ─── SMOOTH ANCHOR LINKS ──────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ─── PARALLAX HERO ───────────────────────────
(function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      hero.querySelector('.hero-bg').style.transform = `translateY(${y * 0.25}px)`;
      hero.querySelector('.hero-content').style.transform = `translateY(${y * 0.08}px)`;
    }
  }, { passive: true });
})();


// ─── NAV ACTIVE STYLE ─────────────────────────
const styleEl = document.createElement('style');
styleEl.textContent = `.nav-links a.active { color: var(--white) !important; } .nav-links a.active::after { width: 100% !important; }`;
document.head.appendChild(styleEl);


// ─── PROSES STEP ANIMATE ─────────────────────
(function initProsesNumbers() {
  const steps = document.querySelectorAll('.proses-step');
  const io = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 150);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  steps.forEach(s => io.observe(s));
})();


// ─── FAN CARD HOVER LIFT ─────────────────────
document.querySelectorAll('.fan-card').forEach((card, i) => {
  card.addEventListener('mouseenter', function () {
    document.querySelectorAll('.fan-card').forEach(c => {
      if (c !== this) c.style.opacity = '0.7';
    });
  });
  card.addEventListener('mouseleave', () => {
    document.querySelectorAll('.fan-card').forEach(c => c.style.opacity = '');
  });
});


// ─── COUNTER ANIMATION ───────────────────────
(function initCounters() {
  const statNums = document.querySelectorAll('.stat-num');
  let animated = false;

  function animateCounters() {
    if (animated) return;
    animated = true;
    statNums.forEach(el => {
      const raw = el.textContent;
      const suffix = raw.replace(/[\d]/g, '');
      const target = parseInt(raw.replace(/\D/g, ''), 10);
      if (isNaN(target)) return;

      let start = 0;
      const dur = 1800;
      const step = timestamp => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / dur, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(ease * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  const heroSection = document.getElementById('hero');
  if (!heroSection) return;
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) animateCounters();
  }, { threshold: 0.5 });
  io.observe(heroSection);
})();
