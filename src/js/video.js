const boto = document.getElementById('carrega-video');
const marc = document.getElementById('reproductor');

boto.addEventListener('click', () => {
  const video = document.createElement('iframe');

  video.title = marc.getAttribute('data-titol');
  video.width = '560';
  video.height = '315';
  video.setAttribute('allow', 'encrypted-media; picture-in-picture');
  video.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  video.setAttribute('allowfullscreen', '');
  video.src = marc.getAttribute('data-src');

  marc.appendChild(video);
  marc.hidden = false;
  boto.hidden = true;
  video.focus();
}, { once: true });

boto.hidden = false;
