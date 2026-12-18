// Visible caption toggles for the explainer films. Without JavaScript the buttons stay hidden and the
// browser's own controls still offer the captions, which are on by default.
const films = Array.from(document.querySelectorAll('.film-card video'));

document.querySelectorAll('.caption-toggle').forEach((button) => {
  const video = document.getElementById(button.dataset.video);
  const track = video && video.textTracks[0];
  if (!track) return;

  const sync = () => button.setAttribute('aria-pressed', String(track.mode === 'showing'));
  button.addEventListener('click', () => {
    track.mode = track.mode === 'showing' ? 'hidden' : 'showing';
    sync();
  });
  // Keep the button in step when captions are switched in the player's own menu.
  video.textTracks.addEventListener('change', sync);
  sync();
  button.hidden = false;
});

// Play one film at a time.
films.forEach((video) => {
  video.addEventListener('play', () => {
    films.forEach((other) => { if (other !== video) other.pause(); });
  });
});
