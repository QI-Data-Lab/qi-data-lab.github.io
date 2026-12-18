// Motion is an enhancement: without JavaScript, or with reduced motion, everything is visible at once.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!still) document.documentElement.classList.add('anim');

// The hero chain plays like a scene when it comes into view; Replay runs it again.
const stage = document.querySelector('.stage');
const replay = stage.querySelector('.replay');
const play = () => { stage.classList.remove('play'); void stage.offsetWidth; stage.classList.add('play'); };
if (!still) {
  new IntersectionObserver((entries, o) => { if (entries[0].isIntersecting) { play(); o.disconnect(); } }, { threshold: .35 }).observe(stage);
  replay.hidden = false;
  replay.addEventListener('click', play);
}

// Sections ease in as they reach the viewport.
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

// Visible caption toggles and one film at a time.
const films = [...document.querySelectorAll('.film video')];
for (const button of document.querySelectorAll('.cc')) {
  const video = document.getElementById(button.dataset.video);
  const track = video && video.textTracks[0];
  if (!track) continue;
  const sync = () => button.setAttribute('aria-pressed', String(track.mode === 'showing'));
  button.addEventListener('click', () => { track.mode = track.mode === 'showing' ? 'hidden' : 'showing'; sync(); });
  video.textTracks.addEventListener('change', sync);
  sync();
  button.hidden = false;
}
for (const video of films) video.addEventListener('play', () => films.forEach((other) => other !== video && other.pause()));
