// Click-to-load YouTube embeds rendered by video() in scripts/lib/ui.js.
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.video-facade');
  if (!btn) return;
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(btn.dataset.videoId)}?autoplay=1&rel=0`;
  iframe.title = btn.getAttribute('aria-label').replace(/^Play video: /, '');
  iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  iframe.className = 'video-frame';
  btn.replaceWith(iframe);
});
