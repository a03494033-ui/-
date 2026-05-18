
  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.12 });
  reveals.forEach(r => observer.observe(r));

  // Variant selection
  let selectedUrl = 'https://www.ozon.ru/category/oppo-6-pro/';
  function selectVariant(el, url) {
    document.querySelectorAll('.variant-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    selectedUrl = url;
    document.getElementById('buy-btn').href = url;
  }

  // Color chip selection
  document.querySelectorAll('.color-chip').forEach(chip => {
    chip.addEventListener('click', function() {
      document.querySelectorAll('.color-chip').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
