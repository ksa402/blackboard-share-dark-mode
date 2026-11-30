/**
 * Blackboard Screen Share Dark Mode: toolbar popup logic.
 */

document.addEventListener('DOMContentLoaded', () => {
  const enableToggle = document.getElementById('enable-toggle');
  const modeRadios = document.querySelectorAll('input[name="filterMode"]');
  const brightnessSlider = document.getElementById('brightness-slider');
  const brightnessVal = document.getElementById('brightness-val');
  const contrastSlider = document.getElementById('contrast-slider');
  const contrastVal = document.getElementById('contrast-val');
  const quickBtnToggle = document.getElementById('quick-btn-toggle');
  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');
  const resetBtn = document.getElementById('reset-btn');
  const fineTuningHeader = document.getElementById('fine-tuning-header');
  const fineTuningPanel = document.getElementById('fine-tuning-panel');
  const arrowIcon = fineTuningHeader.querySelector('.arrow-icon');

  const DEFAULTS = {
    enabled: false,
    mode: 'smart',
    brightness: 95,
    contrast: 95,
    showQuickButton: true,
  };

  // 1. Send settings update to content script in active tab
  function broadcastSettings(updatedSettings) {
    chrome.storage.local.set(updatedSettings, () => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          chrome.tabs
            .sendMessage(tabs[0].id, {
              action: 'updateSettings',
              settings: updatedSettings,
            })
            .catch(() => {
              // Tab is not a Collaborate session, ignore
            });
        }
      });
    });
  }

  // 2. Load stored settings into popup UI
  function loadSettings() {
    chrome.storage.local.get(DEFAULTS, (settings) => {
      enableToggle.checked = settings.enabled;

      modeRadios.forEach((radio) => {
        radio.checked = radio.value === settings.mode;
      });

      brightnessSlider.value = settings.brightness;
      brightnessVal.textContent = `${settings.brightness}%`;

      contrastSlider.value = settings.contrast;
      contrastVal.textContent = `${settings.contrast}%`;

      quickBtnToggle.checked = settings.showQuickButton;
    });
  }

  // 3. Query active tab for screen share status
  function checkTabStatus() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]?.id) {
        updateStatusDisplay(false, false);
        return;
      }

      chrome.tabs.sendMessage(tabs[0].id, { action: 'getStatus' }, (response) => {
        if (chrome.runtime.lastError || !response) {
          // Content script not loaded on this tab
          statusDot.className = 'status-dot inactive';
          statusText.textContent = 'Not in session';
          return;
        }

        updateStatusDisplay(response.isSharing, response.enabled);
      });
    });
  }

  function updateStatusDisplay(isSharing, isEnabled) {
    if (isSharing) {
      statusDot.className = 'status-dot active';
      statusText.textContent = isEnabled ? 'Dark Mode Active 🌙' : 'Presentation Active';
    } else {
      statusDot.className = 'status-dot inactive';
      statusText.textContent = 'Waiting for Share';
    }
  }

  // Event Listeners
  enableToggle.addEventListener('change', () => {
    broadcastSettings({ enabled: enableToggle.checked });
    checkTabStatus();
  });

  modeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (radio.checked) {
        broadcastSettings({ mode: radio.value });
      }
    });
  });

  brightnessSlider.addEventListener('input', () => {
    brightnessVal.textContent = `${brightnessSlider.value}%`;
    broadcastSettings({ brightness: parseInt(brightnessSlider.value, 10) });
  });

  contrastSlider.addEventListener('input', () => {
    contrastVal.textContent = `${contrastSlider.value}%`;
    broadcastSettings({ contrast: parseInt(contrastSlider.value, 10) });
  });

  quickBtnToggle.addEventListener('change', () => {
    broadcastSettings({ showQuickButton: quickBtnToggle.checked });
  });

  resetBtn.addEventListener('click', () => {
    // Reset the look only; leave dark mode on or off as the user has it
    const appearance = { ...DEFAULTS };
    delete appearance.enabled;
    broadcastSettings(appearance);
    loadSettings();
    checkTabStatus();
  });

  // Accordion toggle for fine-tuning
  fineTuningHeader.addEventListener('click', () => {
    const isHidden = fineTuningPanel.classList.toggle('hidden');
    arrowIcon.classList.toggle('collapsed', isHidden);
  });

  // Initial load
  loadSettings();
  checkTabStatus();
});
