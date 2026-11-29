(() => {
  const progressBar = document.getElementById('progress-bar');
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const menuButton = document.querySelector('.menu-toggle');
  const menuOptions = document.querySelector('.menu-options');
  if (menuButton && menuOptions) {
    menuButton.addEventListener('click', () => {
      const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(willOpen));
      menuOptions.classList.toggle('is-open', willOpen);
      menuOptions.setAttribute('aria-hidden', String(!willOpen));
      if (willOpen) {
        menuOptions.querySelectorAll('a').forEach((link) => { link.tabIndex = 0; });
      } else {
        menuOptions.querySelectorAll('a').forEach((link) => { link.tabIndex = -1; });
      }
    });
    menuOptions.querySelectorAll('a').forEach((link) => { link.tabIndex = -1; });
  }

  document.querySelectorAll('.button').forEach((button) => {
    button.addEventListener('click', (event) => {
      const bounds = button.getBoundingClientRect();
      const diameter = Math.max(bounds.width, bounds.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = `${diameter}px`;
      ripple.style.height = `${diameter}px`;
      ripple.style.left = `${event.clientX - bounds.left - diameter / 2}px`;
      ripple.style.top = `${event.clientY - bounds.top - diameter / 2}px`;
      button.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  });
})();
