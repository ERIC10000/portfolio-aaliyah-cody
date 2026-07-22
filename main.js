// Intersection Observer for fade-in animations
document.addEventListener('DOMContentLoaded', () => {
  const fadeElements = document.querySelectorAll('.fade-in');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(element => {
    observer.observe(element);
  });

  // Add scroll event listener for glass nav
  const nav = document.querySelector('.glass-nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.background = 'rgba(10, 10, 15, 0.9)';
      nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
    } else {
      nav.style.background = 'rgba(10, 10, 15, 0.7)';
      nav.style.boxShadow = 'none';
    }
  });

  // Trigger first elements
  setTimeout(() => {
    document.querySelectorAll('#hero').forEach(el => el.classList.add('visible'));
  }, 100);
});
