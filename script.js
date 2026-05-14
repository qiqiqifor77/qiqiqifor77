const items = document.querySelectorAll('[data-animate]');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
items.forEach((el, idx) => {
  el.style.transitionDelay = `${idx * 70}ms`;
  io.observe(el);
});

window.addEventListener('scroll', () => {
  const p = Math.min(window.scrollY * 0.25, 140);
  document.documentElement.style.setProperty('--parallax', `${p}px`);
});

const magneticButtons = document.querySelectorAll('.btn');
magneticButtons.forEach((button) => {
  button.addEventListener('mousemove', (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.12}px, ${y * 0.2}px)`;
  });
  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
  });
});
