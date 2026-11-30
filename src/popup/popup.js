/**
 * Blackboard Screen Share Dark Mode: toolbar popup logic.
 */

const WORDS = {
  ar: {
    title: 'الوضع الداكن للعرض',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'تفعيل الوضع الداكن',
    enableHint: 'يطبَّق على شاشة المحاضر والملفات المشاركة فقط',
    filter: 'نمط الألوان',
    smart: 'عكس ذكي',
    smartHint: 'خلفية داكنة مع إبقاء ألوان الصور طبيعية',
    invert: 'عكس كامل',
    invertHint: 'يعكس كل ألوان العرض',
    mono: 'أبيض وأسود',
    monoHint: 'تباين عالٍ لقراءة الشرائح وملفات PDF',
    tune: 'السطوع والتباين',
    brightness: 'السطوع',
    contrast: 'التباين',
    quickButton: 'زر سريع داخل الصفحة',
    shortcut: 'الاختصار',
    reset: 'إعادة الضبط',
    stateOn: 'الوضع الداكن يعمل على العرض',
    stateOff: 'يوجد عرض، والوضع الداكن متوقف',
    stateWaiting: 'بانتظار مشاركة الشاشة',
    stateAway: 'افتح محاضرة في Collaborate',
  },
  en: {
    title: 'Screen Share Dark Mode',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Dark mode',
    enableHint: 'Applies to the shared screen and files only',
    filter: 'Colour style',
    smart: 'Smart invert',
    smartHint: 'Dark background, pictures keep natural colours',
    invert: 'Full invert',
    invertHint: 'Inverts every colour in the shared content',
    mono: 'Black and white',
    monoHint: 'High contrast for slides and PDFs',
    tune: 'Brightness and contrast',
    brightness: 'Brightness',
    contrast: 'Contrast',
    quickButton: 'Quick button on the page',
    shortcut: 'Shortcut',
    reset: 'Reset look',
    stateOn: 'Dark mode is on for the shared content',
    stateOff: 'Something is shared, dark mode is off',
    stateWaiting: 'Waiting for a screen share',
    stateAway: 'Open a Collaborate session',
  },
};

const DEFAULTS = { enabled: false, mode: 'smart', brightness: 95, contrast: 95, showQuickButton: true };

document.addEventListener('DOMContentLoaded', () => {
  const $ = (id) => document.getElementById(id);
  const modes = document.querySelectorAll('input[name="filterMode"]');
  const sliders = ['brightness', 'contrast'];
  let stateKey = 'stateAway';

  const showState = () => {
    $('state-text').textContent = UI.t(stateKey);
    $('state').dataset.state = stateKey === 'stateOn' ? 'on' : stateKey === 'stateOff' ? 'warn' : 'idle';
  };

  const withActiveTab = (callback) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => callback(tabs[0]?.id));
  };

  function save(settings) {
    chrome.storage.local.set(settings, () => {
      withActiveTab((tab) => {
        if (!tab) return;
        chrome.tabs.sendMessage(tab, { action: 'updateSettings', settings }, () => {
          void chrome.runtime.lastError; // the tab may not be a Collaborate session
          checkTab();
        });
      });
    });
  }

  function load() {
    chrome.storage.local.get(DEFAULTS, (settings) => {
      $('enable-toggle').checked = settings.enabled;
      modes.forEach((radio) => (radio.checked = radio.value === settings.mode));
      sliders.forEach((name) => {
        $(`${name}-slider`).value = settings[name];
        $(`${name}-val`).textContent = `${settings[name]}%`;
      });
      $('quick-btn-toggle').checked = settings.showQuickButton;
    });
  }

  function checkTab() {
    withActiveTab((tab) => {
      if (!tab) return;
      chrome.tabs.sendMessage(tab, { action: 'getStatus' }, (response) => {
        if (chrome.runtime.lastError || !response) stateKey = 'stateAway';
        else if (!response.isSharing) stateKey = 'stateWaiting';
        else stateKey = response.enabled ? 'stateOn' : 'stateOff';
        showState();
      });
    });
  }

  $('enable-toggle').addEventListener('change', (e) => save({ enabled: e.target.checked }));
  modes.forEach((radio) => radio.addEventListener('change', () => save({ mode: radio.value })));
  sliders.forEach((name) => {
    $(`${name}-slider`).addEventListener('input', (e) => {
      $(`${name}-val`).textContent = `${e.target.value}%`;
      save({ [name]: Number(e.target.value) });
    });
  });
  $('quick-btn-toggle').addEventListener('change', (e) => save({ showQuickButton: e.target.checked }));
  $('reset-btn').addEventListener('click', () => {
    // reset the look only; dark mode stays on or off as the user has it
    const look = { ...DEFAULTS };
    delete look.enabled;
    save(look);
    load();
  });

  UI.start(WORDS, showState);
  load();
  checkTab();
});
