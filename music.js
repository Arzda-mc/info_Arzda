/* Arzda instant-start music loader. Keep Music.mp3 in the repository root. */
(() => {
  'use strict';
  const audio = new Audio();
  audio.preload = 'auto';
  audio.loop = true;
  audio.volume = 0.82;
  audio.src = './Music.mp3';
  audio.setAttribute('playsinline', '');
  audio.load();

  let started = false;
  let waiting = false;
  const tryPlay = () => {
    if (started || waiting) return;
    waiting = true;
    const result = audio.play();
    if (result && typeof result.then === 'function') {
      result.then(() => { started = true; waiting = false; })
        .catch(() => { waiting = false; });
    } else {
      started = !audio.paused;
      waiting = false;
    }
  };

  const firstGesture = () => {
    tryPlay();
    if (!started) {
      audio.addEventListener('canplay', tryPlay, { once: true });
      audio.addEventListener('canplaythrough', tryPlay, { once: true });
    }
    ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(type =>
      document.removeEventListener(type, firstGesture, true)
    );
  };

  // Preload starts while the page is being viewed; playback begins on the first user gesture.
  ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(type =>
    document.addEventListener(type, firstGesture, { capture: true, passive: true, once: true })
  );

  // If the browser temporarily rejects playback, the next tap can retry it.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !started && !audio.error) tryPlay();
  });
})();
