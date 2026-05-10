// ─── SIDEBAR TOGGLE ──────────────────────────────────────────────────────────

const hamburger      = document.getElementById('hamburger');
const sidebar        = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarClose   = document.getElementById('sidebarClose');

function openSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (hamburger)      hamburger.addEventListener('click', openSidebar);
if (sidebarClose)   sidebarClose.addEventListener('click', closeSidebar);
if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

document.querySelectorAll('.sidebar-links a').forEach(link => {
  link.addEventListener('click', closeSidebar);
});

// ─── NAVBAR HIDE / SHOW ON SCROLL ────────────────────────────────────────────

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > lastScroll && current > 100) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  lastScroll = current;
});

// ─── SMOOTH SCROLLING ────────────────────────────────────────────────────────

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 10;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── ACTIVE NAV LINK ON SCROLL ───────────────────────────────────────────────

const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a, .sidebar-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 140;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(a => a.classList.remove('active'));
      document.querySelectorAll('a[href="#' + id + '"]').forEach(a => a.classList.add('active'));
    }
  });
});

// ─── REVIEWS SLIDER — duplicate + pause on hover ─────────────────────────────

const reviewTrack = document.querySelector('.reviews-track');

if (reviewTrack) {
  reviewTrack.innerHTML += reviewTrack.innerHTML;

  reviewTrack.addEventListener('mouseenter', () => {
    reviewTrack.style.animationPlayState = 'paused';
  });
  reviewTrack.addEventListener('mouseleave', () => {
    reviewTrack.style.animationPlayState = 'running';
  });
}

// ─── SCROLL FADE-IN ANIMATIONS ───────────────────────────────────────────────

const animatedEls = document.querySelectorAll(
  '.service-card, .trust-box, .doctor-card, .contact-card, .about-box, .gallery-grid img'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

animatedEls.forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});
