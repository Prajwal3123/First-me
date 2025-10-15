// Minimal interactions: mobile nav toggle, year, form message
(function () {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('primary-navigation');
  const yearEl = document.getElementById('year');
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.getAttribute('data-open') === 'true';
      navLinks.setAttribute('data-open', String(!isOpen));
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  if (form && formMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = (formData.get('name') || '').toString().trim();
      const email = (formData.get('email') || '').toString().trim();
      const message = (formData.get('message') || '').toString().trim();

      if (!name || !email || !message) {
        formMsg.textContent = 'Please fill out all fields.';
        formMsg.style.color = '#f59e0b';
        return;
      }

      formMsg.textContent = 'Thanks! Your message has been captured locally.';
      formMsg.style.color = 'var(--accent)';
      form.reset();
    });
  }
})();
