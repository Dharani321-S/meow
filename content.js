/**
 * Animal Sound Mode - Content Script
 * Listens for user interactions and plays animal sounds based on selected mode.
 */

(function () {
  'use strict';

  // Minimum delay between sounds (ms) - prevents overlapping
  const SOUND_COOLDOWN_MS = 800;

  // Debounce delay for scroll and keypress (ms) - prevents sound spam
  const SCROLL_DEBOUNCE_MS = 300;
  const KEYPRESS_DEBOUNCE_MS = 200;

  // Sound configuration: maps mode names to sound file arrays
  const SOUND_MODES = {
    cat: ['cat.mp3'],
    dog: ['dog.mp3'],
    farm: ['cow.mp3', 'goat.mp3', 'chicken.mp3'],
    jungle: ['lion.mp3', 'monkey.mp3'],
    random: ['cat.mp3', 'dog.mp3', 'cow.mp3', 'goat.mp3', 'lion.mp3', 'chicken.mp3', 'monkey.mp3']
  };

  // State
  let lastSoundTime = 0;
  let currentMode = 'random';
  let scrollTimeout = null;
  let keypressTimeout = null;

  /**
   * Get a random element from an array
   */
  function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /**
   * Play an animal sound. Uses queue/cooldown to prevent overlapping.
   */
  function playAnimalSound() {
    const now = Date.now();
    if (now - lastSoundTime < SOUND_COOLDOWN_MS) {
      return; // Skip if we played recently
    }

    const sounds = SOUND_MODES[currentMode];
    if (!sounds || sounds.length === 0) return;

    const soundFile = getRandomItem(sounds);
    const soundUrl = chrome.runtime.getURL(`sounds/${soundFile}`);

    const audio = new Audio(soundUrl);
    audio.volume = 0.7;

    audio.play().then(() => {
      lastSoundTime = Date.now();
    }).catch((err) => {
      // Silently ignore autoplay restrictions or missing files
      console.debug('Animal Sound Mode:', err.message);
    });
  }

  /**
   * Load saved mode from chrome.storage
   */
  function loadMode() {
    chrome.storage.sync.get(['animalSoundMode'], (result) => {
      if (result.animalSoundMode && SOUND_MODES[result.animalSoundMode]) {
        currentMode = result.animalSoundMode;
      }
    });
  }

  /**
   * Listen for mode changes from popup
   */
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.animalSoundMode) {
      currentMode = changes.animalSoundMode.newValue || 'random';
    }
  });

  // Load mode on script init
  loadMode();

  // --- Event Listeners ---

  // Mouse click - play on any click
  document.addEventListener('click', () => playAnimalSound(), true);

  // Keyboard typing - debounced to avoid sound per key
  document.addEventListener('keydown', (e) => {
    // Skip modifier-only keys
    if (['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) return;

    if (keypressTimeout) clearTimeout(keypressTimeout);
    keypressTimeout = setTimeout(() => {
      playAnimalSound();
      keypressTimeout = null;
    }, KEYPRESS_DEBOUNCE_MS);
  }, true);

  // Scrolling - debounced
  document.addEventListener('scroll', () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      playAnimalSound();
      scrollTimeout = null;
    }, SCROLL_DEBOUNCE_MS);
  }, true);

  // Page load - play when user lands on a new page
  if (document.readyState === 'complete') {
    playAnimalSound();
  } else {
    window.addEventListener('load', () => playAnimalSound());
  }

})();
