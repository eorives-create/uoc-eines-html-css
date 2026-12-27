const button = document.getElementById('carrega-video');
const player = document.getElementById('reproductor');

button.addEventListener('click', () => {
  const iframe = document.createElement('iframe');

  iframe.title = player.getAttribute('data-titol');
  iframe.width = '560';
  iframe.height = '315';
  iframe.setAttribute('allow', 'encrypted-media; picture-in-picture');
  iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  iframe.setAttribute('allowfullscreen', '');
  iframe.src = player.getAttribute('data-src');

  player.appendChild(iframe);
  player.hidden = false;
  button.hidden = true;
  iframe.focus();
}, { once: true });

button.hidden = false;
