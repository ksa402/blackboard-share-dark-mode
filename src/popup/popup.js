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
  es: {
    title: 'Modo oscuro para pantalla compartida',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Modo oscuro',
    enableHint: 'Solo se aplica a la pantalla y los archivos compartidos',
    filter: 'Estilo de color',
    smart: 'Inversión inteligente',
    smartHint: 'Fondo oscuro, las imágenes conservan sus colores',
    invert: 'Inversión total',
    invertHint: 'Invierte todos los colores del contenido compartido',
    mono: 'Blanco y negro',
    monoHint: 'Alto contraste para diapositivas y PDF',
    tune: 'Brillo y contraste',
    brightness: 'Brillo',
    contrast: 'Contraste',
    quickButton: 'Botón rápido en la página',
    shortcut: 'Atajo',
    reset: 'Restablecer aspecto',
    stateOn: 'El modo oscuro está activo en el contenido compartido',
    stateOff: 'Hay algo compartido, el modo oscuro está desactivado',
    stateWaiting: 'Esperando una pantalla compartida',
    stateAway: 'Abre una sesión de Collaborate',
  },
  pt: {
    title: 'Modo escuro para tela compartilhada',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Modo escuro',
    enableHint: 'Vale só para a tela e os arquivos compartilhados',
    filter: 'Estilo de cor',
    smart: 'Inversão inteligente',
    smartHint: 'Fundo escuro, as imagens mantêm as cores naturais',
    invert: 'Inversão total',
    invertHint: 'Inverte todas as cores do conteúdo compartilhado',
    mono: 'Preto e branco',
    monoHint: 'Alto contraste para slides e PDFs',
    tune: 'Brilho e contraste',
    brightness: 'Brilho',
    contrast: 'Contraste',
    quickButton: 'Botão rápido na página',
    shortcut: 'Atalho',
    reset: 'Restaurar aparência',
    stateOn: 'O modo escuro está ativo no conteúdo compartilhado',
    stateOff: 'Há algo compartilhado, o modo escuro está desligado',
    stateWaiting: 'Aguardando um compartilhamento de tela',
    stateAway: 'Abra uma sessão do Collaborate',
  },
  fr: {
    title: 'Mode sombre pour le partage d\'écran',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Mode sombre',
    enableHint: 'S\'applique seulement à l\'écran et aux fichiers partagés',
    filter: 'Style des couleurs',
    smart: 'Inversion intelligente',
    smartHint: 'Fond sombre, les images gardent leurs couleurs',
    invert: 'Inversion complète',
    invertHint: 'Inverse toutes les couleurs du contenu partagé',
    mono: 'Noir et blanc',
    monoHint: 'Contraste élevé pour les diapositives et les PDF',
    tune: 'Luminosité et contraste',
    brightness: 'Luminosité',
    contrast: 'Contraste',
    quickButton: 'Bouton rapide sur la page',
    shortcut: 'Raccourci',
    reset: 'Réinitialiser l\'apparence',
    stateOn: 'Le mode sombre est actif sur le contenu partagé',
    stateOff: 'Un contenu est partagé, le mode sombre est désactivé',
    stateWaiting: 'En attente d\'un partage d\'écran',
    stateAway: 'Ouvrez une session Collaborate',
  },
  de: {
    title: 'Dunkelmodus für Bildschirmfreigabe',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Dunkelmodus',
    enableHint: 'Gilt nur für den geteilten Bildschirm und geteilte Dateien',
    filter: 'Farbstil',
    smart: 'Intelligente Umkehrung',
    smartHint: 'Dunkler Hintergrund, Bilder behalten ihre Farben',
    invert: 'Vollständige Umkehrung',
    invertHint: 'Kehrt alle Farben der geteilten Inhalte um',
    mono: 'Schwarzweiß',
    monoHint: 'Hoher Kontrast für Folien und PDFs',
    tune: 'Helligkeit und Kontrast',
    brightness: 'Helligkeit',
    contrast: 'Kontrast',
    quickButton: 'Schnellschalter auf der Seite',
    shortcut: 'Tastenkürzel',
    reset: 'Darstellung zurücksetzen',
    stateOn: 'Der Dunkelmodus ist für geteilte Inhalte an',
    stateOff: 'Es wird etwas geteilt, der Dunkelmodus ist aus',
    stateWaiting: 'Warte auf eine Bildschirmfreigabe',
    stateAway: 'Öffne eine Collaborate-Sitzung',
  },
  it: {
    title: 'Modalità scura per la condivisione schermo',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Modalità scura',
    enableHint: 'Si applica solo allo schermo e ai file condivisi',
    filter: 'Stile dei colori',
    smart: 'Inversione intelligente',
    smartHint: 'Sfondo scuro, le immagini mantengono i colori naturali',
    invert: 'Inversione completa',
    invertHint: 'Inverte tutti i colori del contenuto condiviso',
    mono: 'Bianco e nero',
    monoHint: 'Contrasto elevato per slide e PDF',
    tune: 'Luminosità e contrasto',
    brightness: 'Luminosità',
    contrast: 'Contrasto',
    quickButton: 'Pulsante rapido nella pagina',
    shortcut: 'Scorciatoia',
    reset: 'Ripristina l\'aspetto',
    stateOn: 'La modalità scura è attiva sul contenuto condiviso',
    stateOff: 'Qualcosa è condiviso, la modalità scura è disattivata',
    stateWaiting: 'In attesa di una condivisione schermo',
    stateAway: 'Apri una sessione di Collaborate',
  },
  tr: {
    title: 'Ekran Paylaşımı Karanlık Mod',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Karanlık mod',
    enableHint: 'Yalnızca paylaşılan ekran ve dosyalara uygulanır',
    filter: 'Renk stili',
    smart: 'Akıllı ters çevirme',
    smartHint: 'Koyu arka plan, resimler doğal renklerini korur',
    invert: 'Tam ters çevirme',
    invertHint: 'Paylaşılan içerikteki tüm renkleri ters çevirir',
    mono: 'Siyah beyaz',
    monoHint: 'Slaytlar ve PDF’ler için yüksek kontrast',
    tune: 'Parlaklık ve kontrast',
    brightness: 'Parlaklık',
    contrast: 'Kontrast',
    quickButton: 'Sayfada hızlı düğme',
    shortcut: 'Kısayol',
    reset: 'Görünümü sıfırla',
    stateOn: 'Paylaşılan içerikte karanlık mod açık',
    stateOff: 'Bir şey paylaşılıyor, karanlık mod kapalı',
    stateWaiting: 'Ekran paylaşımı bekleniyor',
    stateAway: 'Bir Collaborate oturumu açın',
  },
  id: {
    title: 'Mode Gelap Berbagi Layar',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Mode gelap',
    enableHint: 'Hanya berlaku untuk layar dan file yang dibagikan',
    filter: 'Gaya warna',
    smart: 'Balik warna cerdas',
    smartHint: 'Latar gelap, gambar tetap berwarna alami',
    invert: 'Balik warna penuh',
    invertHint: 'Membalik semua warna konten yang dibagikan',
    mono: 'Hitam putih',
    monoHint: 'Kontras tinggi untuk slide dan PDF',
    tune: 'Kecerahan dan kontras',
    brightness: 'Kecerahan',
    contrast: 'Kontras',
    quickButton: 'Tombol cepat di halaman',
    shortcut: 'Pintasan',
    reset: 'Atur ulang tampilan',
    stateOn: 'Mode gelap aktif untuk konten yang dibagikan',
    stateOff: 'Ada yang dibagikan, mode gelap nonaktif',
    stateWaiting: 'Menunggu berbagi layar',
    stateAway: 'Buka sesi Collaborate',
  },
  fil: {
    title: 'Dark Mode sa Screen Share',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Dark mode',
    enableHint: 'Sa ibinahaging screen at mga file lang',
    filter: 'Istilo ng kulay',
    smart: 'Matalinong invert',
    smartHint: 'Madilim na background, natural pa rin ang kulay ng mga larawan',
    invert: 'Buong invert',
    invertHint: 'Binabaliktad ang lahat ng kulay ng ibinahaging content',
    mono: 'Itim at puti',
    monoHint: 'Mataas na contrast para sa slides at PDF',
    tune: 'Liwanag at contrast',
    brightness: 'Liwanag',
    contrast: 'Contrast',
    quickButton: 'Mabilis na button sa page',
    shortcut: 'Shortcut',
    reset: 'I-reset ang hitsura',
    stateOn: 'Naka-on ang dark mode sa ibinahaging content',
    stateOff: 'May ibinabahagi, naka-off ang dark mode',
    stateWaiting: 'Hinihintay ang screen share',
    stateAway: 'Magbukas ng Collaborate session',
  },
  ru: {
    title: 'Тёмный режим для показа экрана',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'Тёмный режим',
    enableHint: 'Действует только на показанный экран и файлы',
    filter: 'Цветовой стиль',
    smart: 'Умная инверсия',
    smartHint: 'Тёмный фон, изображения сохраняют свои цвета',
    invert: 'Полная инверсия',
    invertHint: 'Инвертирует все цвета показа',
    mono: 'Чёрно-белый',
    monoHint: 'Высокий контраст для слайдов и PDF',
    tune: 'Яркость и контраст',
    brightness: 'Яркость',
    contrast: 'Контраст',
    quickButton: 'Быстрая кнопка на странице',
    shortcut: 'Сочетание клавиш',
    reset: 'Сбросить вид',
    stateOn: 'Тёмный режим включён для показа',
    stateOff: 'Идёт показ, тёмный режим выключен',
    stateWaiting: 'Ожидание показа экрана',
    stateAway: 'Откройте сеанс Collaborate',
  },
  zh: {
    title: '屏幕共享深色模式',
    purpose: 'Blackboard Collaborate Ultra',
    enable: '深色模式',
    enableHint: '只作用于共享的屏幕和文件',
    filter: '颜色样式',
    smart: '智能反色',
    smartHint: '背景变暗，图片保持原有颜色',
    invert: '完全反色',
    invertHint: '反转共享内容的所有颜色',
    mono: '黑白',
    monoHint: '为幻灯片和 PDF 提供高对比度',
    tune: '亮度和对比度',
    brightness: '亮度',
    contrast: '对比度',
    quickButton: '页面上的快捷按钮',
    shortcut: '快捷键',
    reset: '重置外观',
    stateOn: '共享内容已开启深色模式',
    stateOff: '正在共享，深色模式已关闭',
    stateWaiting: '等待屏幕共享',
    stateAway: '打开一个 Collaborate 会话',
  },
  ja: {
    title: '画面共有ダークモード',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'ダークモード',
    enableHint: '共有画面と共有ファイルにのみ適用されます',
    filter: '色のスタイル',
    smart: 'スマート反転',
    smartHint: '背景は暗く、画像は元の色のまま',
    invert: '完全反転',
    invertHint: '共有コンテンツのすべての色を反転します',
    mono: '白黒',
    monoHint: 'スライドや PDF 向けの高コントラスト',
    tune: '明るさとコントラスト',
    brightness: '明るさ',
    contrast: 'コントラスト',
    quickButton: 'ページ上のクイックボタン',
    shortcut: 'ショートカット',
    reset: '表示をリセット',
    stateOn: '共有コンテンツのダークモードはオンです',
    stateOff: '共有中ですが、ダークモードはオフです',
    stateWaiting: '画面共有を待っています',
    stateAway: 'Collaborate のセッションを開いてください',
  },
  ko: {
    title: '화면 공유 다크 모드',
    purpose: 'Blackboard Collaborate Ultra',
    enable: '다크 모드',
    enableHint: '공유 화면과 파일에만 적용됩니다',
    filter: '색상 스타일',
    smart: '스마트 반전',
    smartHint: '배경은 어둡게, 이미지는 원래 색상 유지',
    invert: '전체 반전',
    invertHint: '공유 콘텐츠의 모든 색상을 반전합니다',
    mono: '흑백',
    monoHint: '슬라이드와 PDF를 위한 높은 대비',
    tune: '밝기 및 대비',
    brightness: '밝기',
    contrast: '대비',
    quickButton: '페이지의 빠른 버튼',
    shortcut: '단축키',
    reset: '모양 초기화',
    stateOn: '공유 콘텐츠에 다크 모드가 켜져 있습니다',
    stateOff: '공유 중이지만 다크 모드가 꺼져 있습니다',
    stateWaiting: '화면 공유를 기다리는 중',
    stateAway: 'Collaborate 세션을 여세요',
  },
  fa: {
    title: 'حالت تیره اشتراک صفحه',
    purpose: 'Blackboard Collaborate Ultra',
    enable: 'حالت تیره',
    enableHint: 'فقط روی صفحه و فایل‌های اشتراکی اعمال می‌شود',
    filter: 'سبک رنگ',
    smart: 'وارونگی هوشمند',
    smartHint: 'پس‌زمینه تیره، تصاویر رنگ طبیعی خود را حفظ می‌کنند',
    invert: 'وارونگی کامل',
    invertHint: 'همه رنگ‌های محتوای اشتراکی را وارونه می‌کند',
    mono: 'سیاه و سفید',
    monoHint: 'کنتراست بالا برای اسلایدها و PDF',
    tune: 'روشنایی و کنتراست',
    brightness: 'روشنایی',
    contrast: 'کنتراست',
    quickButton: 'دکمه سریع در صفحه',
    shortcut: 'میان‌بر',
    reset: 'بازنشانی ظاهر',
    stateOn: 'حالت تیره برای محتوای اشتراکی روشن است',
    stateOff: 'چیزی به اشتراک گذاشته شده، حالت تیره خاموش است',
    stateWaiting: 'در انتظار اشتراک صفحه',
    stateAway: 'یک جلسه Collaborate باز کنید',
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
