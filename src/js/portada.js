const tassa = document.querySelector('.tassa-matxa');

if ('IntersectionObserver' in window) {
  tassa.classList.add('preparada');

  const observador = new IntersectionObserver((entrades) => {
    if (entrades[0].intersectionRatio >= 0.5) {
      tassa.classList.add('animada');
      observador.disconnect();
    }
  }, { threshold: 0.5 });

  observador.observe(tassa);
}
