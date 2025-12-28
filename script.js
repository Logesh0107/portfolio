const bars = document.querySelectorAll('.bar div');

window.addEventListener('scroll', () => {
  bars.forEach(bar => {
    if (bar.getBoundingClientRect().top < window.innerHeight) {
      bar.style.width = bar.getAttribute('data');
    }
  });
});
