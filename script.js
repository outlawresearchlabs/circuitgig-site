const header = document.querySelector('[data-header]');
const year = document.querySelector('[data-year]');

year.textContent = new Date().getFullYear();

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const observed = document.querySelectorAll('.section-heading, .manifest-copy, .loop, .media-copy, .video-shell, .feature, .soundtrack-copy, .soundtrack-art, .status-card');
observed.forEach((element) => element.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  observed.forEach((element) => observer.observe(element));
} else {
  observed.forEach((element) => element.classList.add('visible'));
}
