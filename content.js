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
  const IDLE_SLEEP_MS = 60000; // time with no activity before sleep sound

  // Sound configuration: maps mode names to sound file arrays
  const SOUND_MODES = {
    cat: ['cat.mp3'],
    dog: ['dog.mp3'],
    farm: ['cow.mp3', 'goat.mp3', 'chicken.mp3'],
    cow: ['cow.mp3'],
    lion: ['lion.mp3'],
    monkey: ['monkey.mp3'],
    hyena: ['hyena.mp3'],
    dinosaur: ['dinosaur.mp3'],
    melody: ['melody.mp3'],
    ilove: ['iloveyou.mp3'],
    macha: ['macha.mp3'],
    friend: ['friendlaugh.mp3'],
    csk: ['csk.mp3'],
    rcb: ['rcb.mp3'],
    venam: [], // mute mode
    crunch: ['crunch.mp3'],
    snake: ['snake.mp3'],
    birds: ['morningbirds.mp3'],
    thunder: ['thunder.mp3'],
    peacock: ['peacock.mp3'],
    dolphin: ['dolphin.mp3'],
    airplane: ['airplane.mp3'],
    mystery: ['elephant.mp3', 'wolf.mp3', 'parrot.mp3'],
    crazy: ['cat.mp3', 'dog.mp3', 'cow.mp3', 'goat.mp3', 'chicken.mp3', 'lion.mp3', 'monkey.mp3', 'hyena.mp3', 'dinosaur.mp3'],
    funny: ['fart.mp3', 'faahh.mp3', 'zip.mp3'],
    random: ['cat.mp3', 'dog.mp3', 'cow.mp3', 'goat.mp3', 'lion.mp3', 'chicken.mp3', 'monkey.mp3', 'hyena.mp3', 'dinosaur.mp3', 'melody.mp3', 'fart.mp3', 'faahh.mp3', 'zip.mp3', 'csk.mp3', 'rcb.mp3', 'crunch.mp3', 'snake.mp3', 'morningbirds.mp3', 'thunder.mp3', 'peacock.mp3', 'dolphin.mp3', 'airplane.mp3', 'elephant.mp3', 'wolf.mp3', 'parrot.mp3']
  };

  // Floating icon labels for each sound
  const ICON_INFO = {
    'cat.mp3': { emoji: '🐱', label: 'Meow' },
    'dog.mp3': { emoji: '🐶', label: 'Woof' },
    'cow.mp3': { emoji: '🐄', label: 'Moo' },
    'goat.mp3': { emoji: '🐐', label: 'Scream' },
    'lion.mp3': { emoji: '🦁', label: 'Roar' },
    'monkey.mp3': { emoji: '🐒', label: 'Monkey' },
    'hyena.mp3': { emoji: '🐺', label: 'Hyena' },
    'dinosaur.mp3': { emoji: '🦖', label: 'Roar' },
    'melody.mp3': { emoji: '🎶', label: 'Melody' },
    'fart.mp3': { emoji: '💨', label: 'Fart' },
    'faahh.mp3': { emoji: '😂', label: 'Faahh' },
    'zip.mp3': { emoji: '🧷', label: 'Zip' },
    'sleep.mp3': { emoji: '😴', label: 'Sleep' },
    'iloveyou.mp3': { emoji: '❤️', label: 'I love you' },
    'macha.mp3': { emoji: '🧑‍🤝‍🧑', label: 'Macha' },
    'friendlaugh.mp3': { emoji: '😄', label: 'Friend laugh' },
    'csk.mp3': { emoji: '💛', label: 'CSK crowd' },
    'rcb.mp3': { emoji: '🔴', label: 'RCB crowd' },
    'crunch.mp3': { emoji: '🍪', label: 'Crunch' },
    'snake.mp3': { emoji: '🐍', label: 'Snake' },
    'morningbirds.mp3': { emoji: '🌅', label: 'Birds' },
    'thunder.mp3': { emoji: '⛈', label: 'Thunder' },
    'peacock.mp3': { emoji: '🦚', label: 'Peacock' },
    'dolphin.mp3': { emoji: '🐬', label: 'Dolphin' },
    'airplane.mp3': { emoji: '✈️', label: 'Airplane' },
    'elephant.mp3': { emoji: '🐘', label: 'Elephant' },
    'wolf.mp3': { emoji: '🐺', label: 'Wolf' },
    'parrot.mp3': { emoji: '🦜', label: 'Parrot' }
  };

  // State
  let lastSoundTime = 0;
  let currentMode = 'random';
  let scrollTimeout = null;
  let keypressTimeout = null;
  let idleTimeout = null;
  let floatTimeout = null;
  let currentAudio = null;

  const CRAZY_ANIMAL_SOUNDS = ['cat.mp3', 'dog.mp3', 'cow.mp3', 'goat.mp3', 'chicken.mp3', 'lion.mp3', 'monkey.mp3', 'hyena.mp3', 'dinosaur.mp3'];

  /**
   * Get a random element from an array
   */
  function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /**
   * Show floating animal icon when a sound plays
   */
  function showFloatingIcon(soundFile) {
    const info = ICON_INFO[soundFile] || { emoji: '🎵', label: 'Sound' };
    let el = document.getElementById('__animal-sound-mode-icon__');

    if (!el) {
      el = document.createElement('div');
      el.id = '__animal-sound-mode-icon__';
      el.style.position = 'fixed';
      el.style.right = '16px';
      el.style.bottom = '16px';
      el.style.zIndex = '2147483647';
      el.style.padding = '8px 12px';
      el.style.borderRadius = '999px';
      el.style.background = 'rgba(0, 0, 0, 0.75)';
      el.style.color = '#fff';
      el.style.fontSize = '14px';
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.gap = '6px';
      el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.4)';
      el.style.pointerEvents = 'none';
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease-out, transform 0.2s ease-out';
      el.style.transform = 'translateY(8px)';
      document.documentElement.appendChild(el);
    }

    el.textContent = '';
    const emojiSpan = document.createElement('span');
    emojiSpan.textContent = info.emoji;
    const labelSpan = document.createElement('span');
    labelSpan.textContent = info.label;
    el.appendChild(emojiSpan);
    el.appendChild(labelSpan);

    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';

    if (floatTimeout) clearTimeout(floatTimeout);
    floatTimeout = setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
    }, 1200);
  }

  /**
   * Decide which sound file to play for a given event type and mode
   */
  function pickSoundFile(eventType) {
    // Long idle -> sleep ambience
    if (eventType === 'idle') {
      return 'sleep.mp3';
    }

    // Special handling for Crazy Mode
    if (currentMode === 'crazy') {
      if (eventType === 'scroll') {
        // Always lion roar on scroll
        return 'lion.mp3';
      }
      if (eventType === 'dblclick') {
        // Always goat scream on double click
        return 'goat.mp3';
      }
      if (eventType === 'keydown') {
        // Keyboard typing -> random animal
        return getRandomItem(CRAZY_ANIMAL_SOUNDS);
      }
      // To reduce disturbance, skip other events in crazy mode
      return null;
    }

    let sounds = SOUND_MODES[currentMode];
    if (!sounds || sounds.length === 0) {
      sounds = SOUND_MODES.random;
    }

    return getRandomItem(sounds);
  }

  /**
   * Play a sound for a given event type. Uses cooldown to prevent overlapping.
   */
  function playSoundForEvent(eventType) {
    const now = Date.now();
    if (now - lastSoundTime < SOUND_COOLDOWN_MS) {
      return; // Skip if we played recently
    }

    const soundFile = pickSoundFile(eventType);
    if (!soundFile) return;

    const soundUrl = chrome.runtime.getURL(`sounds/${soundFile}`);

    // Stop any previous sound to avoid overlap
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {
        // ignore
      }
    }

    const audio = new Audio(soundUrl);
    audio.volume = 0.7;
    currentAudio = audio;

    audio.play().then(() => {
      lastSoundTime = Date.now();
      showFloatingIcon(soundFile);
    }).catch((err) => {
      // Silently ignore autoplay restrictions or missing files
      console.debug('Animal Sound Mode:', err.message);
    });
  }

  function scheduleIdleSleep() {
    if (idleTimeout) clearTimeout(idleTimeout);
    idleTimeout = setTimeout(() => {
      playSoundForEvent('idle');
    }, IDLE_SLEEP_MS);
  }

  /**
   * Load saved mode from chrome.storage
   */
  function loadMode() {
    chrome.storage.sync.get(['animalSoundMode'], (result) => {
      let mode = result.animalSoundMode;

      // Migrate old mode names to new ones
      if (mode === 'funny') {
        mode = 'crazy';
      }
      if (mode === 'voice') {
        mode = 'ilove';
      }
      if (mode === 'cricket') {
        mode = 'csk';
      }

      if (mode && SOUND_MODES[mode]) {
        currentMode = mode;
      }
    });
  }

  /**
   * Listen for mode changes from popup
   */
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.animalSoundMode) {
      let mode = changes.animalSoundMode.newValue || 'random';
      if (mode === 'funny') mode = 'crazy';
      if (mode === 'voice') mode = 'ilove';
      if (mode === 'cricket') mode = 'csk';
      currentMode = SOUND_MODES[mode] ? mode : 'random';
    }
  });

  // Load mode on script init
  loadMode();

  // --- Event Listeners ---

  // Mouse click - play on any click
  document.addEventListener('click', () => {
    playSoundForEvent('click');
    scheduleIdleSleep();
  }, true);

  // Double click - used in Crazy Mode
  document.addEventListener('dblclick', () => {
    playSoundForEvent('dblclick');
    scheduleIdleSleep();
  }, true);

  // Keyboard typing - debounced to avoid sound per key
  document.addEventListener('keydown', (e) => {
    // Skip modifier-only keys
    if (['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) return;

    if (keypressTimeout) clearTimeout(keypressTimeout);
    keypressTimeout = setTimeout(() => {
      playSoundForEvent('keydown');
      keypressTimeout = null;
      scheduleIdleSleep();
    }, KEYPRESS_DEBOUNCE_MS);
  }, true);

  // Scrolling - debounced
  document.addEventListener('scroll', () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      playSoundForEvent('scroll');
      scrollTimeout = null;
      scheduleIdleSleep();
    }, SCROLL_DEBOUNCE_MS);
  }, true);

  // Page load - play when user lands on a new page
  if (document.readyState === 'complete') {
    playSoundForEvent('load');
    scheduleIdleSleep();
  } else {
    window.addEventListener('load', () => {
      playSoundForEvent('load');
      scheduleIdleSleep();
    });
  }

})();
