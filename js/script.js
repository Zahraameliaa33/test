// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const mainContent = document.getElementById('main-content');


hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  mainContent.classList.toggle('blur'); // add/remove blur
});

overlay.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');
  mainContent.classList.remove('blur'); // remove blur
});

// Cards animation (optional, keep your previous code)
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.card').forEach(c => c.classList.add('is-visible'));
    return;
  }

  const cards = document.querySelectorAll('.card');
  cards.forEach((card, i) => {
    card.style.setProperty('--i', i);
    card.classList.add(i % 2 === 0 ? 'from-left' : 'from-right');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  cards.forEach(c => observer.observe(c));
})();


