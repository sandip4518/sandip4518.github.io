/* === TOAST === */
let toastTimer;

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast toast-${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* === NAV TOGGLE === */
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

function setMenuOpen(isOpen) {
  if (!menuToggle || !navLinks) return;
  navLinks.classList.toggle('open', isOpen);
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('open'));
  });

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      setMenuOpen(false);
    }
  });
}

/* === ROLE SWITCHER === */
const roleProfiles = {
  analyst: {
    title: 'Data Analyst',
    description: 'I turn raw data into clear insights using Python, SQL, exploratory analysis, dashboards, and statistics. My experience includes a SparkLab internship and practical projects in analytics and reporting.'
  },
  python: {
    title: 'Python Developer',
    description: 'I build practical Python applications with Flask, database integrations, data processing, NLP, OCR, APIs, and desktop interfaces. My projects focus on useful workflows and maintainable backend logic.'
  },
  software: {
    title: 'Software Developer',
    description: 'I develop complete software solutions across frontend, backend, databases, and deployment. I use JavaScript, HTML, CSS, Python, Flask, SQL, and modern tools to create reliable web and desktop applications.'
  }
};

const roleTitle = document.getElementById('hero-role');
const roleDescription = document.getElementById('hero-description');
const roleTabs = document.querySelectorAll('.role-tab');

roleTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const profile = roleProfiles[tab.dataset.role];
    if (!profile || !roleTitle || !roleDescription) return;
    roleTabs.forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-pressed', 'true');
    roleTitle.textContent = profile.title;
    roleDescription.textContent = profile.description;
  });
});

/* === SCROLL REVEAL === */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => obs.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

/* === CONTACT FORM === */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('send-msg');
    if (btn) {
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
    }

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        showToast("Message sent! I'll get back to you soon.");
        form.reset();
      } else {
        showToast('Something went wrong. Try emailing directly.', 'error');
      }
    } catch {
      showToast('Something went wrong. Try emailing directly.', 'error');
    } finally {
      if (btn) {
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        btn.disabled = false;
      }
    }
  });
}
