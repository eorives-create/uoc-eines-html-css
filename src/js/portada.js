const cup = document.querySelector('.tassa-matxa');

if ('IntersectionObserver' in window) {
  cup.classList.add('preparada');

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].intersectionRatio >= 0.5) {
      cup.classList.add('animada');
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(cup);
}
