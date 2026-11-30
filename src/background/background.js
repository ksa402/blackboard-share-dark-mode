/**
 * Blackboard Screen Share Dark Mode: background service worker.
 */

const DEFAULT_SETTINGS = {
  enabled: false,
  mode: 'smart', // 'smart' | 'invert' | 'monochrome'
  brightness: 95,
  contrast: 95,
  showQuickButton: true,
};

// Initialize default settings upon installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(Object.keys(DEFAULT_SETTINGS), (result) => {
    const toSet = {};
    for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
      if (result[key] === undefined) {
        toSet[key] = value;
      }
    }
    if (Object.keys(toSet).length > 0) {
      chrome.storage.local.set(toSet);
    }
  });
});

// Listen for keyboard command (Alt+Shift+D)
chrome.commands.onCommand.addListener((command) => {
  if (command === 'toggle-dark-mode') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0 && tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'toggleDarkMode' }).catch(() => {
          // Tab might not be a collaborate page or content script not ready
        });
      }
    });
  }
});
