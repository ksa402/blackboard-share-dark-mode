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
  hi: {
    title: 'स्क्रीन शेयर डार्क मोड',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'डार्क मोड',
    enableHint: 'सिर्फ़ शेयर की गई स्क्रीन और फ़ाइलों पर लागू होता है',
    filter: 'रंग शैली',
    smart: 'स्मार्ट इनवर्ट',
    smartHint: 'पृष्ठभूमि गहरी होती है, तस्वीरों के रंग वैसे ही रहते हैं',
    invert: 'पूरा इनवर्ट',
    invertHint: 'शेयर की गई सामग्री के सभी रंग उलट देता है',
    mono: 'सफ़ेद और काला',
    monoHint: 'स्लाइड और PDF के लिए ज़्यादा कंट्रास्ट',
    tune: 'ब्राइटनेस और कंट्रास्ट',
    brightness: 'ब्राइटनेस',
    contrast: 'कंट्रास्ट',
    quickButton: 'पेज पर क्विक बटन',
    shortcut: 'शॉर्टकट',
    reset: 'शुरू की सेटिंग पर लौटें',
    stateOn: 'शेयर की गई सामग्री पर डार्क मोड चालू है',
    stateOff: 'कुछ शेयर हो रहा है, डार्क मोड बंद है',
    stateWaiting: 'स्क्रीन शेयर का इंतज़ार है',
    stateAway: 'Collaborate सेशन खोलें',
  },
  bn: {
    title: 'স্ক্রিন শেয়ার ডার্ক মোড',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'ডার্ক মোড',
    enableHint: 'শুধু শেয়ার করা স্ক্রিন ও ফাইলে প্রযোজ্য',
    filter: 'রঙের ধরন',
    smart: 'স্মার্ট ইনভার্ট',
    smartHint: 'পটভূমি গাঢ় হয়, ছবির রং স্বাভাবিক থাকে',
    invert: 'পূর্ণ ইনভার্ট',
    invertHint: 'শেয়ার করা কনটেন্টের সব রং উল্টে দেয়',
    mono: 'সাদা-কালো',
    monoHint: 'স্লাইড ও PDF-এর জন্য বেশি কনট্রাস্ট',
    tune: 'উজ্জ্বলতা ও কনট্রাস্ট',
    brightness: 'উজ্জ্বলতা',
    contrast: 'কনট্রাস্ট',
    quickButton: 'পেজে কুইক বোতাম',
    shortcut: 'শর্টকাট',
    reset: 'শুরুর সেটিংয়ে ফিরুন',
    stateOn: 'শেয়ার করা কনটেন্টে ডার্ক মোড চালু আছে',
    stateOff: 'কিছু শেয়ার হচ্ছে, ডার্ক মোড বন্ধ',
    stateWaiting: 'স্ক্রিন শেয়ারের অপেক্ষা চলছে',
    stateAway: 'Collaborate সেশন খুলুন',
  },
  ur: {
    title: 'اسکرین شیئر ڈارک موڈ',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'ڈارک موڈ',
    enableHint: 'صرف شیئر کی گئی اسکرین اور فائلوں پر لاگو ہوتا ہے',
    filter: 'رنگ کا انداز',
    smart: 'اسمارٹ انورٹ',
    smartHint: 'پس منظر گہرا ہوتا ہے، تصویروں کے رنگ ویسے ہی رہتے ہیں',
    invert: 'مکمل انورٹ',
    invertHint: 'شیئر کیے گئے مواد کے تمام رنگ الٹ دیتا ہے',
    mono: 'سیاہ و سفید',
    monoHint: 'سلائیڈز اور PDF کے لیے زیادہ کنٹراسٹ',
    tune: 'روشنی اور کنٹراسٹ',
    brightness: 'روشنی',
    contrast: 'کنٹراسٹ',
    quickButton: 'صفحے پر فوری بٹن',
    shortcut: 'شارٹ کٹ',
    reset: 'شروع کی سیٹنگ پر واپس جائیں',
    stateOn: 'شیئر کیے گئے مواد پر ڈارک موڈ چالو ہے',
    stateOff: 'کچھ شیئر ہو رہا ہے، ڈارک موڈ بند ہے',
    stateWaiting: 'اسکرین شیئر کا انتظار ہے',
    stateAway: 'Collaborate سیشن کھولیں',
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
