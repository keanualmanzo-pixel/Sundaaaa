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
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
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

  // Filter bagian
  const filterButtons = document.querySelectorAll('.filter-button');
  const sections = document.querySelectorAll('.materi-section');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      sections.forEach((section) => {
        const visible = filter === 'all' || section.dataset.section === filter;
        section.classList.toggle('hidden-section', !visible);
      });

      if (filter !== 'all') {
        const target = document.querySelector(`.materi-section[data-section="${filter}"]`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        document.querySelector('.pedaran-tools')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Expand/collapse tiap bagian
  document.querySelectorAll('.collapse-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      const body = document.getElementById(toggle.getAttribute('aria-controls'));
      toggle.setAttribute('aria-expanded', String(!expanded));
      toggle.querySelector('.toggle-label').textContent = expanded ? 'Buka' : 'Tutup';
      toggle.querySelector('[aria-hidden="true"]').textContent = expanded ? '+' : '−';
      body?.classList.toggle('collapsed', expanded);
    });
  });

  // Highlight item materi saat diklik
  document.querySelectorAll('.highlightable').forEach((item) => {
    item.setAttribute('tabindex', '0');
    const toggleHighlight = () => {
      document.querySelectorAll('.highlightable.is-highlighted').forEach((active) => {
        if (active !== item) active.classList.remove('is-highlighted');
      });
      item.classList.toggle('is-highlighted');
    };
    item.addEventListener('click', toggleHighlight);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleHighlight();
      }
    });
  });

  // Penanda bagian aktif waktu menggulir
  const jumpLinks = document.querySelectorAll('[data-jump]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = visible.target.dataset.section;
      jumpLinks.forEach((link) => {
        const active = link.dataset.jump === id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }, { threshold: [0.2, 0.45, 0.7], rootMargin: '-120px 0px -45% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
