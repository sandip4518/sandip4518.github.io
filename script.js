/* === TOAST === */
  function showToast(msg, type='success') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = `toast toast-${type} show`;
    setTimeout(() => t.classList.remove('show'), 3200);
  }
 
  /* === NAV TOGGLE === */
  document.getElementById('menu-toggle').addEventListener('click',()=>{
    document.getElementById('nav-links').classList.toggle('open');
  });
  document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{
    document.getElementById('nav-links').classList.remove('open');
  }));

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
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold:0.12 });
  revealEls.forEach(el => obs.observe(el));
 
  /* === CONTACT FORM === */
  const form = document.getElementById('contact-form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = document.getElementById('send-msg');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;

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

  btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
  btn.disabled = false;
});