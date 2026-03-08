/**
 * Animal Sound Mode - Popup Script
 * Handles mode selection and persists user preference.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'animalSoundMode';

  /**
   * Load saved mode and update UI
   */
  function loadSavedMode() {
    chrome.storage.sync.get([STORAGE_KEY], (result) => {
      const mode = result[STORAGE_KEY] || 'random';
      setActiveButton(mode);
    });
  }

  /**
   * Set the active (selected) mode button
   */
  function setActiveButton(mode) {
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
  }

  /**
   * Save mode to storage and update UI
   */
  function selectMode(mode) {
    chrome.storage.sync.set({ [STORAGE_KEY]: mode }, () => {
      setActiveButton(mode);
    });
  }

  // Initialize: load saved mode on popup open
  loadSavedMode();

  // Handle mode button clicks
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      if (mode) selectMode(mode);
    });
  });

})();
