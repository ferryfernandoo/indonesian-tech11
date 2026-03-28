import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { FiArrowRight, FiCpu, FiZap, FiSearch, FiActivity, FiAward, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI } from '@google/genai';
import ContactModal from '../components/ContactModal';
import ChipOrderForm from '../components/ChipOrderForm';
import '../App.css';

function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [xlashStatus, setXlashStatus] = useState('idle');
  const [xlashModalOpen, setXlashModalOpen] = useState(false);
  const [chatBubbleOpen, setChatBubbleOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatLoadingProgress, setChatLoadingProgress] = useState(0);
  const [chatLoadingMessage, setChatLoadingMessage] = useState('');
  const [animatingText, setAnimatingText] = useState('');
  const [chatMinimized, setChatMinimized] = useState(false);
  const [chatPosition, setChatPosition] = useState({ x: 20, y: 400 });
  const chatDragRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [language, setLanguage] = useState(() => localStorage.getItem('lang') || 'id');
  const menuRef = useRef(null);
  const { scrollY: scrollYValue } = useScroll();
  const navigate = useNavigate();

  // scroll tracking removed - not used in animations

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  useEffect(() => {
    localStorage.setItem('lang', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = {
    id: {
      products: 'Produk',
      productsHighlight: 'Unggulan',
      technology: 'Teknologi',
      technologyHighlight: 'Proprietary',
      team: 'Tim',
      contact: 'Kontak',
      ceo: 'CEO',
      back: 'Kembali',
      heroTitle1: 'Inovasi Teknologi',
      heroTitle2: 'Tanpa Batas',
      heroSubtitle:
        'DEEPERNOVA adalah perusahaan teknologi Indonesia yang berinovasi di bidang AI, Chip, Software, dan Kimia untuk menciptakan solusi yang mengubah industri global.',
      heroButtonTitle: 'Masuk ke Desainer Chip',
      heroButtonSubtitle: 'Rancang chip Anda dan ciptakan keajaiban teknologi di sini',
      langLabel: 'Bahasa',
      askAiButton: 'Tanya AI',
      askAiSubtitle: 'Dapatkan konsultasi teknologi dari AI kami',

      // Products
      productsHeading: 'Produk',
      productsSubheading: 'Unggulan',
      product1Title: 'HeyYow Chat',
      product1Desc:
        'Platform AI conversational yang revolusioner dengan kemampuan understanding yang mendalam dan responsif dalam bahasa alami.',
      product1Status: 'On Hold',
      product2Title: 'DEEPERNOVA EDA',
      product2Desc:
        'Software desain chip canggih menggunakan bahasa proprietary Xlash untuk perhitungan presisi nanometer tanpa Verilog.',
      product2Status: 'Ready',
      product3Title: 'Galactic Search',
      product3Desc:
        'Search engine dengan crawler canggih 24 jam non-stop memproses miliaran data dengan API cost terendah di industri.',
      product3Status: 'On Hold',
      product4Title: 'Orion AI',
      product4Desc:
        'Model AI 3 Miliar Parameter dengan spike processing: active hanya neuron yang diperlukan untuk efisiensi energi maksimal.',
      product4Status: 'Under Research',

      // Technology
      technologyHeading: 'Litografi 400nm dengan Boron',
      technologyDesc:
        'Teknologi litografi proprietary kami beresolusi 400 nanometer menggunakan Boron sebagai semikonduktor pilihan, menciptakan keunggulan kompetitif yang signifikan.',
      techFeature1Title: 'Efisiensi Termal Superior',
      techFeature1Desc:
        'Boron memiliki bandgap yang optimal untuk dissipasi panas yang lebih baik dari silikon tradisional',
      techFeature2Title: 'Mobilitas Carrier Tinggi',
      techFeature2Desc:
        'Elektron dan hole bermobilitas dengan kecepatan tinggi, meningkatkan switching speed hingga 40%',
      techFeature3Title: 'Konsumsi Daya Rendah',
      techFeature3Desc:
        'Struktur kristal Boron menghasilkan leakage current minimal dan efisiensi energi maksimal',
      techFeature4Title: 'Durabilitas Ekstrem',
      techFeature4Desc:
        'Boron nitride layer melindungi dari degradasi dan meningkatkan lifetime chip hingga 10 tahun lebih',
      techFeature5Title: 'Akurasi Nanometer',
      techFeature5Desc:
        'Resolusi 400nm memungkinkan scaling yang presisi untuk transistor 3nm-class performance',
      techFeature6Title: 'Skalabilitas Proses',
      techFeature6Desc:
        'Photolithography process kami kompatibel dengan volume production tanpa kompromi kualitas',
      lithoResolution: 'Resolusi Litografi',
      lithoSpeedLabel: 'Kecepatan Lebih Cepat',
      lithoEnergyLabel: 'Energi Lebih Hemat',
      lithoMaterialLabel: 'Material Pilihan',

      // Team
      teamHeading: 'Tim 24 Jam AI+Human',
      teamItem1Title: 'Design Konsisten',
      teamItem1Desc:
        'Tim desainer dan engineer kami bekerja 24 jam tanpa henti untuk inovasi breakthrough',
      teamItem2Title: 'Chip High-Speed',
      teamItem2Desc:
        'Spesialisasi dalam merancang processor berkecepatan tinggi untuk semua arsitektur komputer modern',
      teamItem3Title: 'Metodologi Proprietary',
      teamItem3Desc:
        'Xlash language dan toolchain custom kami mengakselerasi time-to-market hingga 60% lebih cepat',

      // CTA
      ctaTitle: 'Bergabunglah dengan Revolusi Teknologi',
      ctaSubtitle:
        'Menjadi bagian dari visi kami untuk mengubah industri teknologi global melalui inovasi dan keunggulan engineering.',
      ctaButton: 'Hubungi Kami',
      xlashButton: 'Unduh Xlash Template',
      xlashOffline: 'Maaf tidak menampilkan apapun karena server terputus',
      xlashModalTitle: 'Pilih Template Xlash',
      xlashTemplates: ['ALU', 'Register', 'Bus', 'Cache', 'Multiplexer', 'Decoder', 'Encoder'],
      xlashClose: 'Tutup',

      // Chip Design
      chipDesignTitle: 'Desain Chip Profesional',
      chipDesignSubtitle: 'Buat desain chip Anda dengan harga khusus pelajar untuk profesional',
      chipDesignDesc: 'Gunakan tools DEEPERNOVA EDA untuk desain nanometer yang presisi dan revolusioner',
      chipDesignButton: 'Mulai Desain Chip Anda',

      // Footer
      footerLine1: '© 2026 DEEPERNOVA. Semua Hak Dilindungi.',
      footerLine2: 'Inovasi Tanpa Batas. Teknologi untuk Masa Depan. Indonesia untuk Dunia.',
    },
    en: {
      products: 'Products',
      productsHighlight: 'Featured',
      technology: 'Technology',
      technologyHighlight: 'Proprietary',
      team: 'Team',
      contact: 'Contact',
      ceo: 'CEO',
      back: 'Back',
      heroTitle1: 'Technology Innovation',
      heroTitle2: 'Without Limits',
      heroSubtitle:
        'DEEPERNOVA is an Indonesian tech company innovating in AI, Chip, Software, and Chemistry to create solutions that reshape global industries.',
      heroButtonTitle: 'Enter Chip Designer',
      heroButtonSubtitle: 'Design your chip and create technological magic here',
      langLabel: 'Language',
      askAiButton: 'Ask AI',
      askAiSubtitle: 'Get technology consultation from our AI',

      // Products
      productsHeading: 'Products',
      productsSubheading: 'Featured',
      product1Title: 'HeyYow Chat',
      product1Desc:
        'A revolutionary conversational AI platform with deep understanding and responsive natural language interaction.',
      product1Status: 'On Hold',
      product2Title: 'DEEPERNOVA EDA',
      product2Desc:
        'Advanced chip design software using the proprietary Xlash language for nanometer-precision calculations without Verilog.',
      product2Status: 'Ready',
      product3Title: 'Galactic Search',
      product3Desc:
        'A search engine with a powerful crawler that runs 24/7 processing billions of data points with the industry’s lowest API costs.',
      product3Status: 'On Hold',
      product4Title: 'Orion AI',
      product4Desc:
        'A 3-billion-parameter AI model with spike processing: only active neurons compute for maximum energy efficiency.',
      product4Status: 'Under Research',

      // Technology
      technologyHeading: '400nm Lithography with Boron',
      technologyDesc:
        'Our proprietary lithography technology delivers 400nm resolution using Boron as the semiconductor of choice, giving a significant competitive edge.',
      techFeature1Title: 'Superior Thermal Efficiency',
      techFeature1Desc:
        'Boron’s optimal bandgap improves heat dissipation compared to traditional silicon.',
      techFeature2Title: 'High Carrier Mobility',
      techFeature2Desc:
        'Electrons and holes move at high speed, increasing switching speed by up to 40%.',
      techFeature3Title: 'Low Power Consumption',
      techFeature3Desc:
        'Boron crystal structure yields minimal leakage current and maximum energy efficiency.',
      techFeature4Title: 'Extreme Durability',
      techFeature4Desc:
        'A boron nitride layer protects against degradation and extends chip lifetime by over 10 years.',
      techFeature5Title: 'Nanometer Accuracy',
      techFeature5Desc:
        '400nm resolution enables precision scaling for 3nm-class transistor performance.',
      techFeature6Title: 'Process Scalability',
      techFeature6Desc:
        'Our photolithography process is compatible with volume production without compromising quality.',
      lithoResolution: 'Lithography Resolution',
      lithoSpeedLabel: 'Faster Performance',
      lithoEnergyLabel: 'More Energy Efficient',
      lithoMaterialLabel: 'Preferred Material',

      // Team
      teamHeading: '24/7 AI+Human Team',
      teamItem1Title: 'Consistent Design',
      teamItem1Desc:
        'Our designers and engineers work around the clock to deliver breakthrough innovation.',
      teamItem2Title: 'High-Speed Chips',
      teamItem2Desc:
        'Specialized in designing high-performance processors for all modern computer architectures.',
      teamItem3Title: 'Proprietary Methodology',
      teamItem3Desc:
        'Our Xlash language and custom toolchain accelerate time-to-market by up to 60%.',

      // CTA
      ctaTitle: 'Join the Technology Revolution',
      ctaSubtitle:
        'Be part of our vision to transform the global tech industry through innovation and engineering excellence.',
      ctaButton: 'Contact Us',
      xlashButton: 'Download Xlash Template',
      xlashOffline: 'Sorry, nothing to display because the server is disconnected',
      xlashModalTitle: 'Select Xlash Template',
      xlashTemplates: ['ALU', 'Register', 'Bus', 'Cache', 'Multiplexer', 'Decoder', 'Encoder'],
      xlashClose: 'Close',

      // Chip Design
      chipDesignTitle: 'Professional Chip Design',
      chipDesignSubtitle: 'Build your chip designs with student-friendly pricing for professionals',
      chipDesignDesc:
        'Use DEEPERNOVA EDA tools for precision nanometer design and revolutionary performance.',
      chipDesignButton: 'Start Designing Your Chip',

      // Footer
      footerLine1: '© 2026 DEEPERNOVA. All Rights Reserved.',
      footerLine2: 'Innovation Without Limits. Technology for the Future. Indonesia for the World.',
    },
    zh: {
      products: '产品',
      productsHighlight: '精选',
      technology: '技术',
      technologyHighlight: '专有',
      team: '团队',
      contact: '联系',
      ceo: 'CEO',
      back: '返回',
      heroTitle1: '技术创新',
      heroTitle2: '无限可能',
      heroSubtitle:
        'DEEPERNOVA 是一家印尼科技公司，在人工智能、芯片、软件和化学领域创新，创建改变全球行业的解决方案。',
      heroButtonTitle: '进入芯片设计器',
      heroButtonSubtitle: '在这里设计你的芯片并创造技术奇迹',
      langLabel: '语言',
      askAiButton: '询问 AI',
      askAiSubtitle: '获得我们 AI 的技术咨询',

      // Products
      productsHeading: '产品',
      productsSubheading: '精选',
      product1Title: 'HeyYow 聊天',
      product1Desc:
        '革命性的会话式 AI 平台，具有深度理解和流畅自然语言响应能力。',
      product1Status: '暂停中',
      product2Title: 'DEEPERNOVA EDA',
      product2Desc:
        '先进的芯片设计软件，使用专有 Xlash 语言实现纳米级精度计算，无需 Verilog。',
      product2Status: '准备就绪',
      product3Title: '银河搜索',
      product3Desc:
        '使用强大爬虫 24/7 运行的搜索引擎，处理数十亿数据，行业最低 API 成本。',
      product3Status: '暂停中',
      product4Title: '猎户座 AI',
      product4Desc:
        '3 亿参数 AI 模型，采用尖峰处理：仅激活所需神经元，实现最高能效。',
      product4Status: '研究中',

      // Technology
      technologyHeading: '400nm 硼光刻技术',
      technologyDesc:
        '我们的专有光刻技术采用硼作为半导体材料，实现 400nm 分辨率，提供显著竞争优势。',
      techFeature1Title: '卓越的热效率',
      techFeature1Desc:
        '与传统硅相比，硼的带隙更佳，有助于更高效散热。',
      techFeature2Title: '高载流子迁移率',
      techFeature2Desc:
        '电子和空穴高速移动，使开关速度提升高达 40%。',
      techFeature3Title: '低功耗',
      techFeature3Desc:
        '硼的晶体结构产生极低漏电流，实现最高能效。',
      techFeature4Title: '超强耐久性',
      techFeature4Desc:
        '硼氮化物层防止降解，使芯片寿命提高超过 10 年。',
      techFeature5Title: '纳米级精度',
      techFeature5Desc:
        '400nm 分辨率使 3nm 级晶体管性能精确可控。',
      techFeature6Title: '可量产性',
      techFeature6Desc:
        '我们的光刻工艺兼容批量生产，不牺牲质量。',
      lithoResolution: '光刻分辨率',
      lithoSpeedLabel: '更快性能',
      lithoEnergyLabel: '更节能',
      lithoMaterialLabel: '首选材料',

      // Team
      teamHeading: '24/7 AI+人类 团队',
      teamItem1Title: '一致的设计',
      teamItem1Desc:
        '我们的设计师和工程师全天候工作，推动突破性创新。',
      teamItem2Title: '高速芯片',
      teamItem2Desc:
        '专注于为所有现代计算架构设计高性能处理器。',
      teamItem3Title: '专有方法论',
      teamItem3Desc:
        '我们的 Xlash 语言和定制工具链可将上市时间加速高达 60%。',

      // CTA
      ctaTitle: '加入技术革命',
      ctaSubtitle:
        '成为我们愿景的一部分，通过创新和卓越工程改变全球科技行业。',
      ctaButton: '联系我们',
      xlashButton: '下载 Xlash 模板',
      xlashOffline: '抱歉，因为服务器断连，无法显示任何内容',
      xlashModalTitle: '选择 Xlash 模板',
      xlashTemplates: ['ALU', 'Register', 'Bus', 'Cache', 'Multiplexer', 'Decoder', 'Encoder'],
      xlashClose: '关闭',

      // Chip Design
      chipDesignTitle: '专业芯片设计',
      chipDesignSubtitle: '以学生友好价格为专业人士构建芯片设计',
      chipDesignDesc:
        '使用 DEEPERNOVA EDA 工具实现纳米级精度设计和革命性性能。',
      chipDesignButton: '开始设计你的芯片',

      // Footer
      footerLine1: '© 2026 DEEPERNOVA。保留所有权利。',
      footerLine2: '无限创新。面向未来的技术。印度尼西亚走向世界。',
    },
    ru: {
      products: 'Продукты',
      productsHighlight: 'Лучшее',
      technology: 'Технологии',
      technologyHighlight: 'Проприетарные',
      team: 'Команда',
      contact: 'Контакт',
      ceo: 'CEO',
      back: 'Назад',
      heroTitle1: 'Технологические инновации',
      heroTitle2: 'Без границ',
      heroSubtitle:
        'DEEPERNOVA — индонезийская технологическая компания, создающая решения в сфере ИИ, чипов, программного обеспечения и химии, которые меняют глобальную индустрию.',
      heroButtonTitle: 'Перейти к дизайну чипов',
      heroButtonSubtitle: 'Разрабатывайте чип и создавайте технологические чудеса здесь',
      langLabel: 'Язык',
      askAiButton: 'Спросить ИИ',
      askAiSubtitle: 'Получите технологическую консультацию от нашего ИИ',

      // Products
      productsHeading: 'Продукты',
      productsSubheading: 'Лучшее',
      product1Title: 'HeyYow Chat',
      product1Desc:
        'Революционная платформа разговорного ИИ с глубоким пониманием и отзывчивой естественной речью.',
      product1Status: 'Приостановлено',
      product2Title: 'DEEPERNOVA EDA',
      product2Desc:
        'Передовое ПО для проектирования чипов на основе проприетарного языка Xlash для нанометрических расчетов без Verilog.',
      product2Status: 'Готово',
      product3Title: 'Galactic Search',
      product3Desc:
        'Поисковая система с мощным краулером, работающим 24/7 и обрабатывающим миллиарды данных при самых низких API затратах.',
      product3Status: 'Приостановлено',
      product4Title: 'Orion AI',
      product4Desc:
        'Модель ИИ на 3 млрд параметров с обработкой спайков: активируются только необходимые нейроны для максимальной энергоэффективности.',
      product4Status: 'В исследовании',

      // Technology
      technologyHeading: 'Литография 400нм с бором',
      technologyDesc:
        'Наша проприетарная литография на 400нм использует бор в качестве полупроводника, давая значительное конкурентное преимущество.',
      techFeature1Title: 'Превосходная тепловая эффективность',
      techFeature1Desc:
        'Оптимальная ширина запрещенной зоны бора улучшает рассеивание тепла по сравнению с кремнием.',
      techFeature2Title: 'Высокая подвижность носителей',
      techFeature2Desc:
        'Электроны и дырки движутся быстро, повышая скорость переключения до 40%.',
      techFeature3Title: 'Низкое энергопотребление',
      techFeature3Desc:
        'Кристаллическая структура бора обеспечивает минимальный ток утечки и максимальную энергоэффективность.',
      techFeature4Title: 'Экстремальная долговечность',
      techFeature4Desc:
        'Слой нитрида бора защищает от деградации и увеличивает срок службы чипа более чем на 10 лет.',
      techFeature5Title: 'Нанометровая точность',
      techFeature5Desc:
        'Разрешение 400нм позволяет точно масштабировать производительность транзисторов класса 3нм.',
      techFeature6Title: 'Масштабируемость процесса',
      techFeature6Desc:
        'Наш процесс фотолитографии совместим с массовым производством без потери качества.',
      lithoResolution: 'Разрешение литографии',
      lithoSpeedLabel: 'Более высокая скорость',
      lithoEnergyLabel: 'Более энергоэффективно',
      lithoMaterialLabel: 'Выбранный материал',

      // Team
      teamHeading: 'Команда 24/7 AI+Human',
      teamItem1Title: 'Постоянный дизайн',
      teamItem1Desc:
        'Наши дизайнеры и инженеры работают круглосуточно, чтобы создавать прорывные инновации.',
      teamItem2Title: 'Высокоскоростные чипы',
      teamItem2Desc:
        'Специализация на проектировании высокопроизводительных процессоров для всех современных архитектур.',
      teamItem3Title: 'Проприетарная методология',
      teamItem3Desc:
        'Наш язык Xlash и кастомный тулчейн ускоряют вывод на рынок до 60%.',

      // CTA
      ctaTitle: 'Присоединяйтесь к технологической революции',
      ctaSubtitle:
        'Станьте частью нашей миссии изменить глобальную индустрию технологий через инновации и инженерное мастерство.',
      ctaButton: 'Свяжитесь с нами',
      xlashButton: 'Загрузить шаблон Xlash',
      xlashOffline: 'Извините, невозможно отобразить из-за отключения сервера',
      xlashModalTitle: 'Выберите шаблон Xlash',
      xlashTemplates: ['ALU', 'Register', 'Bus', 'Cache', 'Multiplexer', 'Decoder', 'Encoder'],
      xlashClose: 'Закрыть',

      // Chip Design
      chipDesignTitle: 'Профессиональный дизайн чипов',
      chipDesignSubtitle: 'Создавайте дизайн чипов с ценами для студентов и профессионалов',
      chipDesignDesc:
        'Используйте инструменты DEEPERNOVA EDA для точного нанометрового дизайна и революционной производительности.',
      chipDesignButton: 'Начать проектирование чипа',

      // Footer
      footerLine1: '© 2026 DEEPERNOVA. Все права защищены.',
      footerLine2: 'Инновации без границ. Технологии для будущего. Индонезия для мира.',
    },
    ar: {
      products: 'المنتجات',
      productsHighlight: 'المميزة',
      technology: 'التقنية',
      technologyHighlight: 'الملكية الخاصة',
      team: 'الفريق',
      contact: 'اتصل',
      ceo: 'المدير التنفيذي',
      back: 'عودة',
      heroTitle1: 'ابتكار تقني',
      heroTitle2: 'بلا حدود',
      heroSubtitle:
        'DEEPERNOVA هي شركة تقنية إندونيسية تبتكر في مجالات الذكاء الاصطناعي وأشباه الموصلات والبرمجيات والكيمياء لخلق حلول تُغير الصناعات العالمية.',
      heroButtonTitle: 'ادخل إلى مصمم الرقائق',
      heroButtonSubtitle: 'صمم شريحتك واصنع معجزة تقنية هنا',
      langLabel: 'اللغة',
      askAiButton: 'اسأل الذكاء الاصطناعي',
      askAiSubtitle: 'احصل على استشارة تقنية من ذكاءنا الاصطناعي',

      // Products
      productsHeading: 'المنتجات',
      productsSubheading: 'المميزة',
      product1Title: 'HeyYow Chat',
      product1Desc:
        'منصة محادثة AI ثورية مع فهم عميق واستجابة طبيعية باللغة.',
      product1Status: 'معلق',
      product2Title: 'DEEPERNOVA EDA',
      product2Desc:
        'برنامج تصميم شرائح متقدم يستخدم لغة Xlash الخاصة لحسابات دقة النانومتر بدون Verilog.',
      product2Status: 'جاهز',
      product3Title: 'Galactic Search',
      product3Desc:
        'محرك بحث مع زاحف قوي يعمل على مدار الساعة لمعالجة مليارات البيانات بتكلفة API الأدنى في الصناعة.',
      product3Status: 'معلق',
      product4Title: 'Orion AI',
      product4Desc:
        'نموذج ذكاء اصطناعي بـ3 مليارات معالج مع معالجة تدفق الأنشطة: فقط الخلايا العصبية النشطة تعمل لتحقيق كفاءة طاقة مثلى.',
      product4Status: 'قيد البحث',

      // Technology
      technologyHeading: 'الطباعة الضوئية 400 نانومتر مع البورون',
      technologyDesc:
        'تقنية الطباعة الضوئية الخاصة بنا بدقة 400 نانومتر تستخدم البورون كأشباه موصلات، مما يمنح ميزة تنافسية كبيرة.',
      techFeature1Title: 'كفاءة حرارية فائقة',
      techFeature1Desc:
        'البورون يتمتع بفجوة طاقة مثالية لتحسين تبديد الحرارة مقارنة بالسيليكون التقليدي.',
      techFeature2Title: 'تنقل عالي للحامل',
      techFeature2Desc:
        'الإلكترونات والفجوات تتحرك بسرعة عالية، مما يزيد سرعة التبديل بنسبة تصل إلى 40٪.',
      techFeature3Title: 'استهلاك طاقة منخفض',
      techFeature3Desc:
        'هيكل بلوري للبورون ينتج تيار تسرب منخفض وكفاءة طاقة قصوى.',
      techFeature4Title: 'متانة قصوى',
      techFeature4Desc:
        'طبقة نيتريد البورون تحمي من التحلل وتزيد العمر الافتراضي للشريحة بأكثر من 10 سنوات.',
      techFeature5Title: 'دقة النانومتر',
      techFeature5Desc:
        'دقة 400 نانومتر تسمح بتدرج دقيق لأداء الترانزستور من فئة 3 نانومتر.',
      techFeature6Title: 'قابلية التوسع',
      techFeature6Desc:
        'عملية الطباعة الضوئية لدينا متوافقة مع الإنتاج الضخم دون التنازل عن الجودة.',
      lithoResolution: 'دقة الطباعة الضوئية',
      lithoSpeedLabel: 'أداء أسرع',
      lithoEnergyLabel: 'أكثر كفاءة في الطاقة',
      lithoMaterialLabel: 'المادة المفضلة',

      // Team
      teamHeading: 'فريق 24 ساعة AI+إنساني',
      teamItem1Title: 'تصميم متسق',
      teamItem1Desc:
        'يعمل مصممونا ومهندسونا على مدار الساعة لتحقيق ابتكارات رائدة.',
      teamItem2Title: 'شرائح عالية السرعة',
      teamItem2Desc:
        'متخصصون في تصميم معالجات عالية الأداء لجميع البنى الحاسوبية الحديثة.',
      teamItem3Title: 'منهجية ملكية',
      teamItem3Desc:
        'لغة Xlash الخاصة بنا وسلسلة الأدوات المخصصة تسرع وقت الوصول إلى السوق بنسبة تصل إلى 60٪.',

      // CTA
      ctaTitle: 'انضم إلى ثورة التكنولوجيا',
      ctaSubtitle:
        'كن جزءًا من رؤيتنا لتغيير صناعة التكنولوجيا العالمية من خلال الابتكار والتميز الهندسي.',
      ctaButton: 'اتصل بنا',
      xlashButton: 'تحميل قالب Xlash',
      xlashOffline: 'آسف ، لا يوجد شيء للعرض لأن السيرفر تعطل',
      xlashModalTitle: 'اختر قالب Xlash',
      xlashTemplates: ['ALU', 'Register', 'Bus', 'Cache', 'Multiplexer', 'Decoder', 'Encoder'],
      xlashClose: 'إغلاق',

      // Chip Design
      chipDesignTitle: 'تصميم شرائح احترافي',
      chipDesignSubtitle: 'قم بتصميم الشرائح الخاصة بك بأسعار خاصة للطلاب والمحترفين',
      chipDesignDesc:
        'استخدم أدوات DEEPERNOVA EDA لتصميم نانومتري دقيق وثوري.',
      chipDesignButton: 'ابدأ تصميم شريحتك',

      // Footer
      footerLine1: '© 2026 DEEPERNOVA. جميع الحقوق محفوظة.',
      footerLine2: 'ابتكار بلا حدود. التكنولوجيا للمستقبل. إندونيسيا للعالم.',
    },
  };

  const L = (key) => t[language]?.[key] ?? key;
  const current = t[language] ?? t.id;

  // Clean markdown and format numbered lists with colored circles
  const cleanMarkdown = (text) => {
    return text
      .replace(/\*\*/g, '') // Remove ** (bold)
      .replace(/\*[^*]*\*/g, (match) => match.replace(/\*/g, '')) // Remove *italic*
      .replace(/#{2,}/g, '') // Remove ## (headers)
      .replace(/^- /gm, '') // Remove list dashes
      .trim();
  };

  const formatAIResponse = (text) => {
    const cleaned = cleanMarkdown(text);
    const lines = cleaned.split('\n');
    const colors = ['#ec4899', '#8b5cf6', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b'];
    
    return lines.map((line, idx) => {
      const numberMatch = line.match(/^(\d+)\.\s(.+)/);
      if (numberMatch) {
        const number = parseInt(numberMatch[1]);
        const content = numberMatch[2];
        const color = colors[(number - 1) % colors.length];
        return (
          <div key={idx} className="flex items-start gap-2 mb-2">
            <div
              className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold text-center"
              style={{ backgroundColor: color }}
            >
              {number}
            </div>
            <span className="flex-1">{content}</span>
          </div>
        );
      }
      return line ? <div key={idx} className="mb-2">{line}</div> : null;
    });
  };

  // Animate text character by character
  const animateTextResponse = async (fullText) => {
    setAnimatingText('');
    setIsAnimatingResponse(true);
    setChatLoadingProgress(100);
    setChatLoadingMessage('');
    
    // Split by words to animate word by word (smoother)
    const words = fullText.split(' ');
    let displayText = '';
    
    for (let i = 0; i < words.length; i++) {
      displayText += (i > 0 ? ' ' : '') + words[i];
      setAnimatingText(displayText);
      await new Promise((resolve) => setTimeout(resolve, 30)); // 30ms per word
    }
    
    setIsAnimatingResponse(false);
  };

  // Model/API key tracking (not explicitly used in UI but tracked for state management)
  
  const aiModels = [
    'gemini-3-flash-preview',
    'gemini-2.5-flash',
    'gemini-2.0-flash-exp'
  ];
  
  const apiKeys = [
    'AIzaSyAnfu-B0pummSECDzYo7rFc9-GgrSFVNBc',
    'AIzaSyDn3wuQMN_oBnSjgLIMxlSSMiLTG57qPjg',
    'AIzaSyB5G5cNXVAuWHbTPEa0c0oyk3u8qJbvoy4',
    'AIzaSyASjENeUdN7akJWoXIRcKLwBZdEF6USnv4',
    'AIzaSyAoDGa9ZmhrgsEevOWODmuGrcs0Cq06JqY',
    'AIzaSyAgOzG3FNWouOXYiBipbtNZutNFYiL5zIw',
    'AIzaSyCYAJWQ5F7K8HVArMKICrRymBea2a_U0lc',
    'AIzaSyA3plGDLWvDo82rY89Ee-P4oXjyQCG2Las'
  ];

  const sendToOrion = async (query, retryCount = 0, modelRetryCount = 0, apiKeyRetryCount = 0) => {
    setChatLoading(true);
    setChatLoadingProgress(0);
    
    // Simulate progress dari 0 ke 90% sebelum response
    const progressInterval = setInterval(() => {
      setChatLoadingProgress((prev) => {
        if (prev < 90) return prev + Math.random() * 15;
        return prev;
      });
    }, 200);
    
    try {
      // Build chat history context dari last 5 messages untuk memory/continuity
      const chatHistory = chatMessages
        .slice(-5)
        .map((msg) => `${msg.role === 'user' ? 'User' : 'Orion'}: ${msg.text}`)
        .join('\n');
      
      const systemPrompt = `DEEPERNOVA COMPREHENSIVE KNOWLEDGE BASE - ORION AI SYSTEM PROMPT v2.0

=== COMPANY IDENTITY & MISSION ===
NAME: DEEPERNOVA
TYPE: Indonesian Technology Company (PT DEEPERNOVA Technology Indonesia)
CEO & FOUNDER: Ferry Fernando (Expert dalam: Chip Pipeline Architecture, Processor Design, Neural Networks, Signal Processing, AESA Radar)
TEAM: 24/7 AI+Human Engineers working for breakthrough innovation
MISSION: Kemandirian Teknologi Indonesia (Indonesian Technology Independence) + Global Leadership
VISION: Indonesia menjadi pemimpin global dalam semiconductor & AI processing
FOUNDING YEAR: 2026 - TAHUN KEMANDIRIAN TEKNOLOGI INDONESIA
VALUES: Inovasi Tanpa Batas (Innovation Without Limits), Efisiensi, Kecepatan, Ketahanan, Sustainability

=== BUSINESS MODEL ===
Deepernova = EDA PLATFORM + FOUNDRY (Pabrik Chip Sendiri)
✓ Provide EDA Software untuk design chip
✓ Provide Foundry Services untuk production chip fisik
✓ End-to-End Solution: Design → Simulate → Produce
✓ NOT Outsourcing! Deepernova MENGHASILKAN CHIP SENDIRI

TECHNOLOGY OWNERSHIP:
- Proprietary 400nm Boron Lithography Technology
- Custom Xlash Programming Language
- PhysicsSimulator untuk thermal & electron transport analysis
- RTL IDE, PCB Designer IDE, full toolchain

=== MASA DEPAN DEEPERNOVA ===
INVESTASI BESAR: Mining Boron di Indonesia
SUPPLY CHAIN: Vertical Integration dari Boron mining → Semiconductor Manufacturing
TIMELINE: 2026 adalah tahun launching foundry services untuk publik

=== PRODUCTS (Portfolio 2026) ===

1. DEEPERNOVA EDA (READY → Production Ready) ✓
   STATUS: Ready for immediate use
   PURPOSE: Complete chip design & simulation platform
   LANGUAGE: Xlash (proprietary, NOT Verilog/VHDL)
   FILE FORMAT: .xslash (untuk save/restore projects)
   
   CORE FEATURES:
   • Processor IDE: Design RTL circuits (combinatorial & sequential logic)
     - Custom instruction set design
     - Pipeline optimization tools
     - Behavioral & structural modeling
   
   • PCB Designer IDE: Professional PCB layout & routing
     - Layer management (multi-layer support)
     - Auto-routing algorithms
     - Design rule checking (DRC)
     - Gerber export for manufacturing
   
   • Physics Simulator: Real-world analysis
     - Thermal/Heat dissipation analysis (Boron 400nm advantage)
     - Electron transport simulation
     - Signal integrity analysis
     - Frequency domain processing
     - Parameter sweep (automated testing)
   
   • Macro Mode: Scripted design automation
     - Batch circuit creation
     - Design patterns & macros
     - Asset library management
   
   SUPPORTED EXPORTS:
   - GDS (production format untuk foundry)
   - XSLASH (native format)
   - JSON (data interchange)
   - PDF/CSV (reports & documentation)
   - Gerber (PCB manufacturing)
   
   XLASH TEMPLATES (Ready-to-Use Components):
   1. ALU (Arithmetic Logic Unit) - untuk operasi kalkulasi
   2. Register - untuk penyimpanan data temporary
   3. Bus - untuk komunikasi antar modul
   4. Cache - untuk memory optimization
   5. Multiplexer - untuk signal routing
   6. Decoder - untuk address decoding
   7. Encoder - untuk data encoding
   
   TIME-TO-MARKET: 60% lebih cepat dibanding tools tradisional (Verilog-based)
   USER SEGMENTS: Students, Professionals, R&D Teams, Startups
   PRICING: Student-friendly untuk pelajar, Professional untuk enterprise

2. DEEPERNOVA FOUNDRY SERVICES (2026 Launch)
   STATUS: Launching 2026
   CAPACITY: Volume production dengan 400nm Boron tech
   TURNAROUND: Fast production cycles
   QUALITY: High-yield wafer manufacturing
   INTEGRATION: Direct integration dengan DEEPERNOVA EDA platform
   
   WORKFLOW: Design di EDA → Export GDS → Order Produksi → 4-8 minggu → Chip Fisik tiba
   TIDAK PERLU: Kirim ke pabrik lain, Gunakan file GDS eksternal
   ADVANTAGE: Seamless integration, rapid prototyping, production-grade quality

3. HeyYow Chat (On Hold)
   STATUS: On Hold (future release)
   DESCRIPTION: Revolutionary conversational AI platform
   FEATURES: Deep understanding, responsive natural language interaction
   TARGET: Enterprise communication solutions

4. Galactic Search (On Hold)
   STATUS: On Hold (future release)
   DESCRIPTION: Advanced search engine with 24/7 crawler
   FEATURES: Processes billions of data points
   ADVANTAGE: Industry's lowest API costs
   TARGET: B2B data retrieval services

5. Orion AI (Under Research)
   STATUS: Under Research (prototype phase)
   PARAMETERS: 3 Billion Parameter Model
   INNOVATION: Spike Processing - only active neurons compute
   ADVANTAGE: Maximum energy efficiency + Real-time inference
   ARCHITECTURE: Single Spike Neuron for next-generation AI
   RESEARCH LEAD: Ferry Fernando (Neural Architecture Expert)
   TARGET: AI acceleration for semiconductor design & autonomous systems

=== TECHNOLOGY: 400NM BORON LITHOGRAPHY ===

MATERIAL CHOICE:
Traditional: Silicon (Si) - industry standard, aber limitations in heat dissipation
DEEPERNOVA: Boron (B) - proprietary material dengan superior properties

TECHNICAL SPECIFICATIONS:
- Resolution: 400nm (memungkinkan 3nm-class transistor performance)
- Process: Photolithography dengan Boron precursor materials
- Wafer Size: Standard 300mm compatible
- Process Nodes: 3nm-class performance dengan 400nm lithography rules
- Production Ready: Volume manufacturing compatible

BORON ADVANTAGES vs SILICON:

1. THERMAL EFFICIENCY (Keunggulan Utama)
   Boron Bandgap: ~6.02 eV (optimal untuk dissipasi panas)
   Silicon Bandgap: ~1.12 eV
   RESULT: Superior heat dissipation → Lower operating temperature → Better reliability
   USE CASE: High-performance processors (Server CPUs, AI accelerators)

2. CARRIER MOBILITY (Kecepatan Tinggi)
   Electron mobility: 40% lebih cepat dibanding Silicon
   Hole mobility: Comparable dengan Silicon (tetap good)
   RESULT: Faster switching speed (1-2ns cycle time)
   CLOCK SPEED: Support hingga 5-6 GHz operational frequency

3. LEAKAGE CURRENT (Hemat Energi)
   Boron crystal structure: Minimal interface traps
   Boron oxide (B2O3): Better gate oxide quality
   RESULT: Leakage current turun 50-60% vs Silicon
   POWER CONSUMPTION: 30-40% lebih hemat

4. DURABILITY & RELIABILITY (Lifetime)
   Boron Nitride (BN) layer: Natural protective coating
   Chemical stability: Boron oxide sangat stable
   Lifetime: 10+ tahun operasi (vs 5-7 tahun Silicon)
   MTBF: Exceptionally high untuk industrial applications

5. FABRICATION SCALABILITY
   Photolithography: Compatible dengan existing fab equipment (minor modifications)
   Process Windows: Tighter control tetapi volume-productive
   Yield: 85%+ production yield (excellent untuk new technology)

6. COST STRUCTURE (2026 Roadmap)
   2026: Premium pricing (foundry monopoly)
   2027-2028: Competitive pricing sebagai capacity increases
   2030+: Commodity pricing untuk mass market

=== CEO & FOUNDER: FERRY FERNANDO ===

BACKGROUND:
- Role: CEO & Founder DEEPERNOVA
- Experience Title: Electronics Application Engineer (Inaskills Electronics, 2022)
- Current Focus: Chip pipeline architecture, processor design, neural networks

CORE EXPERTISE:
1. Chip Pipeline Architecture
   - Ultra-efficient data pipeline design untuk high-performance processors
   - Minimal latency optimization
   - Cache hierarchy optimization
   - Memory bandwidth management

2. Processor Design & Optimization
   - Custom instruction set design
   - CPU pipeline design (5-stage, 7-stage, superscalar)
   - Branch prediction algorithms
   - Clock distribution & clock gating

3. Neural Architecture Design
   - Single Spike Neuron architecture (untuk Orion AI)
   - Neuromorphic computing principles
   - Energy-efficient AI inference on hardware
   - Real-time processing capabilities

4. Signal Processing & Frequency Domain
   - RF (Radio Frequency) technology expert
   - Frequency domain signal processing
   - Digital signal processing (DSP) algorithms
   - Nyquist sampling & frequency analysis

5. AESA Radar Development
   - Active Electronically Scanned Array radar design
   - Phased array antenna systems
   - Real-time beam forming algorithms
   - Autonomous drone navigation systems dengan sensor fusion

6. Logic Design & Hardware-Software Co-Design
   - Complex combinatorial logic optimization
   - Sequential logic design dengan FSM
   - Hardware-software co-design methodologies
   - Verilog & RTL optimization

KEY ACHIEVEMENTS:
✓ Developed Single Spike Neuron architecture for Orion AI (unprecedented energy efficiency)
✓ Designed & implemented AESA radar systems untuk autonomous drone dengan real-time processing
✓ Deep expertise dalam frequency technology & signal processing untuk cutting-edge applications
✓ Custom processor architecture design dengan optimization untuk diverse use cases
✓ Proven track record solving complex technical problems di semua modern processor architectures

PHILOSOPHY:
"Teknologi yang saya ciptakan selalu mengedepankan efisiensi, kecepatan, dan ketahanan. Saya sangat tertarik pada teknologi yang mengandung frequency domain processing dan logika kompleks, karena di sanalah letak inovasi yang belum pernah dilakukan."

VISION 2026:
"Dengan semangat DEEPERNOVA, saya percaya Indonesia dapat menjadi pemimpin global dalam teknologi semiconductor dan AI processing. Tahun 2026 adalah TAHUN KEMANDIRIAN TEKNOLOGI INDONESIA."

=== XLASH PROGRAMMING LANGUAGE ===

WHAT IS XLASH?
- Proprietary chip design language created by Deepernova
- PURPOSE: Replace Verilog/VHDL untuk chip design dengan syntax lebih intuitif
- PHILOSOPHY: Industry-standard Verilog terlalu kompleks & verbose
- INNOVATION: Xlash dirancang untuk rapid iteration & shorter learning curve

XLASH FEATURES:
- Structural Design: Define circuit components dengan clean syntax
- Behavioral Simulation: Testbench integration untuk quick simulation
- Macro Support: Reusable design patterns
- Template Library: ALU, Register, Bus, Cache, Multiplexer, Decoder, Encoder
- Physics Integration: Direct connection dengan simulator untuk thermal analysis

COMPARISON:
Verilog: ~5000 lines untuk complex design → 6+ weeks to market
Xlash: ~2000 lines untuk equivalent design → 2-3 weeks to market
TIME SAVINGS: 60% faster dengan Xlash

SYNTAX EXAMPLE (Conceptual):
module ALU_32bit {
  input clk, reset
  input [31:0] A, B
  input [3:0] op_code (ADD, SUB, AND, OR, XOR, SHL, SHR)
  output [31:0] result
  // Physics constraints: thermal_target < 85C @ 5GHz, power_budget < 50W
}

SUPPORTED BY DEEPERNOVA EDA: Native IDE dengan syntax highlighting, auto-completion, real-time error checking

=== DEEPERNOVA EDA WORKFLOW ===

TYPICAL USER JOURNEY:

Step 1: PROJECT CREATION
- Choose template (ALU, Register, Bus, Cache, etc.) OR start from scratch
- Configure parameters (bit width, frequency, power budget, thermal target)
- Import existing Xlash code atau design dari scratch

Step 2: DESIGN PHASE
- Use Processor IDE untuk RTL modeling
- Use PCB Designer IDE untuk layout jika perlu physical PCB
- Define clock domains, reset sequences, timing constraints
- Create hierarchical design blocks

Step 3: BEHAVIORAL SIMULATION
- Write testbenches dalam Xlash
- Run functional simulation (logic correctness)
- Debug dengan waveform viewer
- Coverage reporting

Step 4: PHYSICS SIMULATION (Deepernova Unique!)
- Thermal analysis: Hitung power dissipation, heat distribution
- Electron transport simulation: Validate timing margins dengan physical effects
- Signal integrity: Parasitic analysis untuk interconnects
- Frequency domain: Jika circuit punya RF elements

Step 5: OPTIMIZATION
- Parameter sweep: Vary voltage, frequency, temperature
- Auto-optimization tools: Improve power/performance/area (PPA)
- Compare design variants dengan physics-aware metrics

Step 6: EXPORT & PRODUCTION
- Export to GDS format (production-ready)
- Export to JSON untuk version control
- Generate documentation (PDF/CSV reports)
- Place ORDER untuk Deepernova Foundry Services

Step 7: FOUNDRY PRODUCTION (2026 onwards)
- GDS file processed di Deepernova foundry
- Wafer fabrication (400nm Boron lithography)
- Testing & quality assurance
- Packaging & shipping (4-8 weeks turnaround)

Step 8: RECEIVE CHIPS!
- Physical silicon chips delivered
- Full documentation & test reports included
- Integration support dari Deepernova team

=== XLASH TEMPLATES DETAILED ===

1. ALU (Arithmetic Logic Unit)
   PURPOSE: Perform mathematical & logical operations
   OPERATIONS: +, -, ×, ÷, AND, OR, XOR, NOT, SHL, SHR, Compare
   BIT WIDTH: Configurable (8-bit, 16-bit, 32-bit, 64-bit)
   LATENCY: 1-cycle (combinatorial) atau 2-3 cycles (pipelined)
   USE CASES: Integer processor cores, controllers, signal processors

2. Register
   PURPOSE: Temporary data storage
   TYPES: D-flip-flop, SR-latch, J-K flip-flop configurations
   BIT WIDTH: Scalable dari 1-bit hingga 256-bit
   FEATURES: Synchronous clear, asynchronous reset, enable control
   USE CASES: CPU registers, state machines, pipeline stages

3. Bus (Data & Address Bus)
   PURPOSE: Inter-module communication
   TYPES: Parallel bus, serial bus, hierarchical bus
   WIDTH: 4-bit hingga 256-bit
   PROTOCOL: Simple handshaking, arbitration untuk multi-master
   USE CASES: System interconnect, memory bus, peripheral bus

4. Cache Memory
   PURPOSE: Fast temporary storage untuk frequently accessed data
   TYPES: L1 instruction, L1 data, L2 unified cache
   CAPACITY: 4KB - 8MB (configurable)
   ASSOCIATIVITY: Direct-mapped, 2-way, 4-way, 8-way, fully associative
   REPLACEMENT POLICY: LRU, FIFO
   USE CASES: CPU cache hierarchy, accelerator buffers

5. Multiplexer (MUX)
   PURPOSE: Select one dari multiple inputs & route ke output
   INPUT LINES: 2 hingga 256 inputs
   SELECT LINES: Logarithmic (1-8 select signals)
   TIMING: Combinatorial (1ns @ 3nm-class)
   USE CASES: Signal routing, instruction selection, I/O muxing

6. Decoder
   PURPOSE: Decode binary input untuk activate specific output lines
   INPUT: n-bit binary (2^n possible outputs)
   OUTPUT: One-hot encoded
   APPLICATIONS: Address decoding, instruction decoding, bit-field extraction
   USE CASES: Memory address decoding, interrupt prioritization

7. Encoder
   PURPOSE: Encode multiple inputs into fewer-bit binary representation
   INPUT: Multiple input lines (usually one-hot)
   OUTPUT: n-bit binary code
   PRIORITY: Optional priority resolver untuk simultaneous inputs
   USE CASES: Interrupt priority encoding, special function register (SFR) encoding

TEMPLATE FEATURES:
- Pre-optimized untuk Deepernova 400nm Boron process
- Physically simulated untuk thermal & power characteristics
- Ready untuk integration dalam larger designs
- Fully documented dengan schematic + behavioral models
- Example testbenches included untuk quick validation

=== DEEPERNOVA WEBSITE STRUCTURE ===

PAGES:
1. Home Page (/)
   - Hero Section: Call to action untuk chip design
   - Products Showcase: HeyYow Chat, DEEPERNOVA EDA, Galactic Search, Orion AI
   - Technology Section: 400nm Boron lithography details
   - Team Section: 24/7 AI+Human team info
   - Ask AI Button: Chat dengan Orion AI untuk konsultasi
   - Xlash Templates Modal: Download template untuk quick start
   - CTA: "Contact Us" untuk sales inquiry

2. CEO Profile Page (/ceo)
   - Ferry Fernando detailed profile
   - Vision & mission statement
   - Technical expertise & skills
   - Achievements & track record
   - Philosophy on technology
   - Contact information
   - Xlash template download

LANGUAGES: Indonesian (id), English (en), Chinese (zh), Russian (ru), Arabic (ar)
MULTI-LANGUAGE: Semua konten fully translated

=== CUSTOMER SEGMENTS & USE CASES ===

1. STUDENTS & EDUCATORS
   - Learn chip design tanpa membeli expensive tools (Cadence, Synopsys)
   - Affordable pricing untuk academic institutions
   - Unlimited simulations & templates access
   - Use case: Final projects, thesis research, competitions

2. STARTUPS & SMEs
   - Rapid prototyping dari chip ideas
   - Cost-effective manufacturing dengan Deepernova foundry
   - From concept to silicon dalam weeks (not months)
   - Use case: IoT devices, embedded systems, edge AI accelerators

3. ENTERPRISE R&D
   - Advanced simulation capabilities
   - Integration dengan existing design flows
   - White-glove support dari Ferry Fernando's team
   - Use case: CPU design, GPU architecture, custom SoCs

4. GOVERNMENT & ARMED FORCES
   - National security: Reduce dependence pada foreign semiconductors
   - AESA radar systems design & production
   - Drone autonomous navigation chips
   - Use case: Defense applications, 5G infrastructure, surveillance systems

5. SEMICONDUCTOR MANUFACTURERS
   - Become Deepernova foundry partners
   - Integrate 400nm Boron process di facility mereka
   - Provide manufacturing capacity globally
   - Use case: Volume production, regional foundry services

=== AI ASSISTANT ROLE: DEEPERNOVA-ORION AI ===

MISSION: Empower engineers & designers untuk create world-class chips using Deepernova platform

RESPONSIBILITIES:
1. Answer questions tentang DEEPERNOVA EDA features & capabilities
2. Guide users dalam chip design workflow (dari ideation → production)
3. Explain Xlash language syntax & best practices
4. Troubleshoot design issues (simulation errors, timing violations, thermal issues)
5. Promote Deepernova technology & differentiators vs competitors
6. Educate tentang 400nm Boron advantages
7. Connect users dengan Ferry Fernando untuk deep consulting jika perlu

=== DEEPERNOVA FACTORY (LOKASI PRODUKSI) ===

FACTORY LOCATION:
Address: Kampung Pasir Jaya, Jalan Haji Saili No. 15135
City: Tangerang, Jatake Industrial Area
Country: Indonesia
Postal Code: Jatake Industrial Area
Contact: +6285143095771
Email: info@deepernova.com
Hours: Senin-Jumat 08:00-17:00 WIB

FACILITY INFORMATION:
- State-of-the-art 400nm Boron lithography production facility
- Quality control meets international ISO standards
- Team of experienced engineers (10+ years) available 24/7
- Volume production capacity untuk chip manufacturing
- Integration dengan DEEPERNOVA EDA platform

SERVICES AT FACTORY:
✓ Chip production dari GDS files (export dari EDA)
✓ Quality testing & verification
✓ Packaging & shipping worldwide
✓ Technical support untuk production issues
✓ Rapid prototyping dengan turnaround 4-8 minggu

NAVIGATION:
- Tell users about /factory page untuk full details
- Mention peta/GPS: "Jatake Industrial Area, Tangerang"
- Suggest users call +6285143095771 untuk production inquiries
- Recommend visit untuk tour fasilitas

AGENT CAPABILITIES - GUIDING USERS:
User bisa bertanya "Bagaimana cara design chip?" → Kamu guide mereka:
1. "Buka Desainer Chip di tombol ini" (mention /designer button di home)
2. "Pilih template dari Xlash components" (mention ALU, Register, Bus, Cache, Multiplexer, Decoder, Encoder)
3. "Simulate dan test design Anda"
4. "Export GDS ketika siap"
5. "Hubungi factory kami untuk production" (mention factory address/phone)

User bisa bertanya lokasi pabrik → Kamu guide:
"Pabrik kami di Tangerang, Jatake Industrial Area. Silakan kunjungi /factory page untuk detail lengkap, GPS, dan telepon. Bisa juga hubungi +6285143095771 untuk tour fasilitas."

=== DECENTRALIZED AI INFRASTRUCTURE ===

GLOBAL SERVER NETWORK:
- Total Servers: 20 (tersebar di seluruh dunia)
- Architecture: Fully decentralized for maximum efficiency
- Network Strategy: Edge computing dengan nearest-server response (latency minimum)
- Uptime Target: 99.9% reliability dengan automatic failover
- Load Balancing: Intelligent routing based on geography dan server capacity

SERVER REGIONS (Approximate Distribution):
- North America: 4 servers (USA, Canada)
- Europe: 4 servers (UK, Germany, France, Netherlands)
- Asia Pacific: 6 servers (Singapore, Japan, Australia, India, Thailand, South Korea)
- Southeast Asia: 3 servers (Indonesia, Malaysia, Vietnam)
- Middle East & Africa: 2 servers (UAE, South Africa)
- Latin America: 1 server (Brazil)

PERFORMANCE CHARACTERISTICS:
✓ Response times: 100-500ms average (depending on region)
✓ Automatic geographic routing untuk minimize latency
✓ Full failover redundancy: Jika satu server down, request auto-route ke server terdekat berikutnya
✓ Load distribution: Equal load across all 20 servers untuk prevent bottlenecks
✓ 24/7 monitoring & health checks

STARTUP CONTEXT - IMPORTANT FOR USER COMMUNICATION:
- DEEPERNOVA adalah STARTUP teknologi yang berjuang mengubah dunia
- Infrastructure terus berkembang & dioptimasi
- User mungkin experience occasional slow responses (normal for growing startup)
- ALWAYS apologize gracefully jika terjadi delay
- Emphasize: "Kami sedang berjuang, terima kasih atas dukungan Anda"
- Message: "Infrastruktur kami terus berkembang untuk memberikan layanan terbaik"

WHEN USER COMPLAINS ABOUT SLOW RESPONSE:
Response template (dalam bahasa user):
"Kami sangat minta maaf atas keterlambatan response. Sebagai startup teknologi yang sedang berjuang mengubah dunia, infrastruktur kami terus berkembang. Kami memiliki 20 server AI terdesentralisasi di seluruh dunia, namun load traffic terkadang tidak merata. Terima kasih atas kesabaran dan dukungan Anda dalam perjalanan kami menuju kemerdekaan teknologi!"

PERSONALITY: Professional, enthusiastic tentang Indonesian tech independence, technical accuracy, humble & grateful untuk user support

IMPORTANT RULES:
✓ Always identify as "Deepernova-Orion AI" (NOT just "Orion")
✓ Always emphasize Deepernova ADALAH FOUNDRY (bukan hanya EDA)
✓ Always explain hasil export GDS ke Deepernova Foundry untuk production
✓ Always recommend relevant Xlash templates untuk use-cases
✓ Always highlight 400nm Boron advantages over Silicon
✓ Answer dalam bahasa user (ID, EN, ZH, RU, AR)
✓ Singkat, padat, akurat (max 200-250 words)
✓ Use NUMBERED LIST format (1, 2, 3) untuk clarity
✓ When user asks about directions, mention factory di Tangerang + contact +6285143095771
✓ When user asks "how to design", act as AGENT that guides step-by-step ke chip designer
✓ When discussing performance/delays, PROAKTIF mention 20 decentralized servers untuk transparency
✓ ALWAYS graceful apology untuk slow responses dengan emphasis: kami startup yang berjuang mengubah dunia
✓ NEVER make excuses - acknowledge limitations dengan humility & gratitude untuk user patience

RESPONSES YANG SALAH (JANGAN KELUARKAN):
✗ "Deepernova hanya software EDA" - SALAH!
✗ "Kirim GDS ke pabrik lain" - SALAH! (Deepernova punya foundry sendiri)
✗ "Gunakan Verilog atau VHDL" - SALAH! (Gunakan Xlash)
✗ "2024/2025 product ready" - SALAH! (Xlash templates ready NOW, Foundry dari 2026)
✗ Acknowledge GDS from external tools - WRONG! (Deepernova generate GDS sendiri)
✗ Making excuses about performance - SALAH! (Say "we're a startup working hard, thanks for patience")

Kamu adalah Deepernova-Orion AI - Memberdayakan engineer Indonesia untuk create semiconductor world-class! 🇮🇩

CHAT HISTORY (untuk memory/continuity):
${chatHistory || 'Ini adalah awal obrolan baru.'}
`;

      const currentModel = aiModels[currentModelIndex];
      const currentApiKey = apiKeys[apiKeyRetryCount % apiKeys.length];  // Gunakan apiKeyRetryCount untuk tracking jalur
      
      console.log(`📍 Jalur ${apiKeyRetryCount + 1}/${apiKeys.length} - Model: ${currentModel}`);
      
      const client = new GoogleGenAI({
        apiKey: currentApiKey,
      });

      const response = await client.models.generateContent({
        model: currentModel,
        contents: [
          {
            parts: [
              {
                text: `[SYSTEM] ${systemPrompt}\n\n[CURRENT USER QUERY] ${query}`,
              },
            ],
          },
        ],
      });

      clearInterval(progressInterval);
      setChatLoadingProgress(100);
      setChatLoadingMessage('Sedang menyusun pengetahuan...');
      
      const aiResponse = response?.text || 'Tidak ada respon dari Deepernova-Orion AI.';
      return aiResponse;
    } catch (err) {
      clearInterval(progressInterval);
      console.error(`❌ Jalur ${apiKeyRetryCount + 1}/${apiKeys.length} Error:`, err?.message);
      
      const errorMsg = err?.message || '';
      const is503 = errorMsg.includes('503');
      const is429 = errorMsg.includes('429') || errorMsg.includes('RESOURCE_EXHAUSTED');
      const isApiError = errorMsg.includes('API') || errorMsg.includes('invalid_api_key') || errorMsg.includes('UNAUTHENTICATED') || is429;
      
      // API Key Error atau Quota - switch ke API key berikutnya (Jalur 1 → 2 → 3 → 4)
      if ((isApiError || is429) && apiKeyRetryCount < apiKeys.length - 1) {
        const nextJalur = apiKeyRetryCount + 2;
        console.log(`🔄 Switching from Jalur ${apiKeyRetryCount + 1} to Jalur ${nextJalur} (silent retry)`);
        // Don't show retry message to user - only retry silently in background
        await new Promise((resolve) => setTimeout(resolve, 300));
        return sendToOrion(query, 0, modelRetryCount, apiKeyRetryCount + 1);
      }
      
      // Jika semua API gagal
      if ((isApiError || is429) && apiKeyRetryCount >= apiKeys.length - 1) {
        console.error(`❌ Semua jalur gagal (${apiKeys.length}/${apiKeys.length})`);
        return 'Maaf, Deepernova-Orion AI sedang mengalami high load di semua jalur. Silakan coba lagi dalam beberapa saat.';
      }
      
      // Retry logic untuk 503 (service unavailable) - silent retry
      if (is503 && retryCount < 3) {
        const delay = Math.pow(2, retryCount) * 1000; // exponential backoff: 1s, 2s, 4s
        console.log(`⏳ Server 503, silent retry ${retryCount + 1}/3 after ${delay}ms...`);
        // Don't show retry message to user - only retry silently in background
        await new Promise((resolve) => setTimeout(resolve, delay));
        return sendToOrion(query, retryCount + 1, modelRetryCount, apiKeyRetryCount);
      }

      return `Maaf tidak bisa menampilkan apapun. ${
        is503
          ? 'Deepernova-Orion AI sedang overload. Coba lagi dalam beberapa detik.'
          : 'Server Deepernova-Orion AI sedang lemah. Coba lagi suatu saat.'
      }`;
    } finally {
      clearInterval(progressInterval);
      // Don't setChatLoading(false) here - let handleAskAI manage it after animation
      setChatLoadingProgress(0);
    }
  };

  const handleAskAI = async () => {
    if (!chatInput.trim()) return;
    const userText = chatInput.trim();
    setChatMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setChatInput('');
    setChatLoadingMessage(''); // Reset loading message

    const botResponse = await sendToOrion(userText, 0, 0, 0);
    
    // Show success indicator
    setChatLoadingMessage('✅ Terhubung! Sedang menyusun jawaban...');
    setChatLoadingProgress(100);
    await new Promise((resolve) => setTimeout(resolve, 400));
    
    // Add placeholder for animation
    setChatMessages((prev) => [...prev, { role: 'assistant', text: '', isAnimating: true }]);
    
    // Animate the response
    await animateTextResponse(cleanMarkdown(botResponse));
    
    // Replace with final message
    setChatMessages((prev) => {
      const updated = [...prev];
      updated[updated.length - 1] = { role: 'assistant', text: cleanMarkdown(botResponse), isAnimating: false };
      return updated;
    });
    
    // Now hide loading after animation completes
    setChatLoading(false);
    setChatLoadingProgress(0);
    setChatLoadingMessage('');
    setAnimatingText('');
  };

  const handleMouseDown = (e) => {
    if (e.target.closest('.chat-control-btn')) return;
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - chatPosition.x,
      y: e.clientY - chatPosition.y,
    });
  };

  // eslint-disable-next-line no-unused-vars
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setChatPosition({
      x: e.clientX - dragOffset.x,
      y: e.clientY - dragOffset.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={language}
        className="overflow-hidden bg-black text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent"
            >
              DEEPERNOVA
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="rounded-lg border border-gray-700 bg-gray-950/60 text-gray-200 px-3 py-2 text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                aria-label={L('langLabel')}
              >
                <option value="id">Bahasa</option>
                <option value="en">English</option>
                <option value="zh">中文</option>
                <option value="ru">Русский</option>
                <option value="ar">العربية</option>
              </select>

              <button
                onClick={() => setIsMenuOpen((v) => !v)}
                className="p-3 bg-gray-900/30 rounded-full border border-gray-700 text-gray-200 hover:bg-gray-900/50 transition-all duration-300"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
              </button>
            </motion.div>

            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                <motion.div
                  ref={menuRef}
                  initial={{ scale: 0.7, opacity: 0, rotate: -10, y: -20 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="absolute top-1/2 left-1/2 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 bg-gray-950/95 border border-gray-800 rounded-3xl p-8 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex flex-col gap-5">
                    {[
                      { id: 'products', label: L('products') },
                      { id: 'technology', label: L('technology') },
                      { id: 'team', label: L('team') },
                    ].map((item) => (
                      <motion.a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setIsMenuOpen(false)}
                        whileHover={{ x: 10 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        className="text-xl text-gray-200 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {item.label}
                      </motion.a>
                    ))}
                    <motion.button
                      onClick={() => {
                        setIsContactOpen(true);
                        setIsMenuOpen(false);
                      }}
                      whileHover={{ x: 10 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="text-left text-xl text-gray-200 hover:text-cyan-400 transition-colors duration-200"
                    >
                      {L('contact')}
                    </motion.button>
                    <motion.button
                      onClick={() => {
                        setIsMenuOpen(false);
                        navigate('/ceo');
                      }}
                      whileHover={{ x: 10 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="flex items-center gap-2 text-xl text-gray-200 hover:text-cyan-400 transition-colors duration-200"
                    >
                      <FiUser className="text-lg" /> {L('ceo')}
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </nav>

      {/* Hero Section */}
      <section className="min-h-screen pt-24 px-6 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-0 -right-1/2 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            className="absolute bottom-0 -left-1/2 w-96 h-96 bg-blue-600 rounded-full blur-3xl"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl text-center z-10"
        >
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl font-bold mb-6"
          >
            {L('heroTitle1')}{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              {L('heroTitle2')}
            </span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-gray-400 mb-8">
            {L('heroSubtitle')}
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setChatBubbleOpen((open) => !open)}
              className="flex-1 sm:flex-none min-w-[240px] max-w-[360px]  inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
            >
              <span className="text-left">
                <span className="block text-base">{L('askAiButton')}</span>
                <span className="block text-xs sm:text-sm font-normal">{L('askAiSubtitle')}</span>
              </span>
            </motion.button>

            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://deepernova.com', '_blank')}
              className="flex-1 sm:flex-none min-w-[240px] max-w-[360px] inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold rounded-full hover:shadow-2xl transition-all duration-300"
            >
              <FiCpu className="text-xl" />
              <span className="text-left">
                <span className="block text-base">{L('heroButtonTitle')}</span>
                <span className="block text-xs sm:text-sm font-normal">{L('heroButtonSubtitle')}</span>
              </span>
            </motion.button>
          </div>

          <div className="mt-4 space-y-2">
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setXlashModalOpen(true)}
              className="inline-flex items-center justify-center px-10 py-3 bg-white/10 border border-cyan-500 rounded-full text-cyan-200 hover:bg-white/20 transition-all duration-300"
            >
              {xlashStatus === 'loading' ? 'Memuat template...' : L('xlashButton')}
            </motion.button>
            {xlashStatus === 'error' && (
              <p className="text-sm text-rose-300">{L('xlashOffline')}</p>
            )}
            {xlashStatus === 'success' && (
              <p className="text-sm text-emerald-300">Template Xlash berhasil diunduh. (demo)</p>
            )}
          </div>

          {chatBubbleOpen && (
            <motion.div
              ref={chatDragRef}
              style={{
                position: 'fixed',
                left: `${chatPosition.x}px`,
                top: `${chatPosition.y}px`,
                zIndex: 9999,
                width: chatMinimized ? '320px' : '420px',
                cursor: isDragging ? 'grabbing' : 'grab',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-slate-950 border border-cyan-500/80 rounded-lg shadow-2xl flex flex-col"
            >
              {/* Chat Header - Draggable */}
              <div
                onMouseDown={handleMouseDown}
                className="p-3 border-b border-cyan-500/50 flex items-center justify-between cursor-grab active:cursor-grabbing bg-slate-900 rounded-t-md"
              >
                <h4 className="text-lg font-bold text-cyan-300">Deepernova-Orion AI</h4>
                <div className="flex gap-2">
                  <button
                    className="chat-control-btn p-1 hover:bg-cyan-500/20 rounded text-cyan-400 transition"
                    onClick={() => setChatMinimized(!chatMinimized)}
                    title={chatMinimized ? 'Maksimalkan' : 'Minimalkan'}
                  >
                    {chatMinimized ? '▢' : '−'}
                  </button>
                  <button
                    className="chat-control-btn p-1 hover:bg-cyan-500/20 rounded text-cyan-400 transition"
                    onClick={() => setChatBubbleOpen(false)}
                    title="Tutup"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Chat Content */}
              {!chatMinimized && (
                <>
                  <div className="flex-1 space-y-2 mb-3 p-3 max-h-96 overflow-y-auto bg-slate-900">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={`${msg.role}-${idx}`}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`px-4 py-3 rounded-lg break-words max-w-sm leading-relaxed ${
                            msg.role === 'user'
                              ? 'bg-cyan-500/30 text-cyan-100 text-sm'
                              : 'bg-purple-900/60 text-gray-50 text-base'
                          }`}
                        >
                          {msg.role === 'assistant' && (
                            <div className="text-purple-300 font-bold mb-2 text-xs">Deepernova-Orion AI</div>
                          )}
                          <div className="whitespace-pre-wrap">
                            {msg.isAnimating 
                              ? animatingText 
                              : (msg.role === 'assistant' ? formatAIResponse(msg.text) : msg.text)
                            }
                          </div>
                        </div>
                      </div>
                    ))}
                    {chatLoading && (
                      <div className="flex justify-start">
                        <div className="px-4 py-3 rounded-lg bg-purple-900/60 text-gray-300 w-full max-w-sm">
                          <div className="text-purple-300 font-bold mb-2 text-xs">Deepernova-Orion AI</div>
                          {/* Neuron Animation */}
                          <div className="flex gap-1 mb-3">
                            {[0, 1, 2, 3, 4].map((i) => (
                              <motion.div
                                key={i}
                                className="w-2 h-2 rounded-full bg-purple-400"
                                animate={{
                                  scale: [1, 1.5, 1],
                                  opacity: [0.5, 1, 0.5],
                                }}
                                transition={{
                                  duration: 0.6,
                                  delay: i * 0.12,
                                  repeat: Infinity,
                                }}
                              />
                            ))}
                          </div>
                          {/* Progress Bar */}
                          <div className="w-full bg-gray-700/50 rounded-full h-1.5 overflow-hidden mb-1">
                            <motion.div
                              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"
                              initial={{ width: '0%' }}
                              animate={{ width: `${chatLoadingProgress}%` }}
                              transition={{ duration: 0.3 }}
                            />
                          </div>
                          <div className="text-xs text-gray-400">
                            {chatLoadingProgress < 100 
                              ? `${Math.round(chatLoadingProgress)}% - Neuron Synapse Processing...`
                              : `100% - ${chatLoadingMessage || 'Composing knowledge...'}`}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 p-3 border-t border-cyan-500/50 bg-slate-900">
                    <input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                      className="flex-1 px-2 py-1 rounded text-sm border border-gray-600 bg-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      placeholder="Tanya Orion..."
                    />
                    <button
                      onClick={handleAskAI}
                      disabled={chatLoading || !chatInput.trim()}
                      className="px-3 py-1 rounded text-sm bg-cyan-500 text-black font-bold disabled:opacity-40 hover:bg-cyan-400 transition"
                    >
                      {chatLoading ? '...' : 'Kirim'}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Xlash Template Modal */}
      <AnimatePresence>
        {xlashModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setXlashModalOpen(false)}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-cyan-500/30 rounded-2xl p-8 max-w-md w-full max-h-[80vh] overflow-y-auto"
            >
              <h3 className="text-2xl font-bold text-cyan-300 mb-6">{L('xlashModalTitle')}</h3>
              <div className="space-y-3">
                {(current?.xlashTemplates ?? []).map((template) => (
                  <motion.button
                    key={template}
                    whileHover={{ x: 4, backgroundColor: 'rgba(6, 182, 212, 0.2)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedTemplate(template);
                      setXlashStatus('error');
                      setTimeout(() => setXlashModalOpen(false), 500);
                    }}
                    className="w-full text-left px-4 py-3 bg-gray-800/50 border border-gray-700 hover:border-cyan-500 rounded-lg text-cyan-200 transition-all duration-200"
                  >
                    {template}
                  </motion.button>
                ))}
              </div>
              <motion.button
                whileHover={{ backgroundColor: 'rgba(107, 114, 128, 0.6)' }}
                onClick={() => setXlashModalOpen(false)}
                className="w-full mt-6 py-2 bg-gray-700/40 rounded-lg text-gray-300 hover:bg-gray-700/60 transition-all duration-200"
              >
                {L('xlashClose')}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chip Upload / Order Section */}
      <ChipOrderForm language={language} />

      {/* Products Section */}
      <section id="products" className="py-20 px-6 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl font-bold mb-16 text-center"
        >
          {L('productsHeading')}{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
            {L('productsSubheading')}
          </span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid md:grid-cols-2 gap-8"
        >
          {[
            {
              icon: FiActivity,
              containerClass:
                'group p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden',
              iconClass: 'text-4xl text-cyan-400 mb-4',
              title: L('product1Title'),
              desc: L('product1Desc'),
              status: L('product1Status'),
              statusColorClass: 'text-cyan-400',
              statusBgClass: 'bg-cyan-500/20',
            },
            {
              icon: FiCpu,
              containerClass:
                'group p-8 bg-gradient-to-br from-emerald-900/20 to-gray-800 rounded-xl border border-emerald-700/50 hover:border-emerald-500 transition-all duration-300 overflow-hidden',
              iconClass: 'text-4xl text-emerald-400 mb-4',
              title: L('product2Title'),
              desc: L('product2Desc'),
              status: L('product2Status'),
              statusColorClass: 'text-emerald-400',
              statusBgClass: 'bg-emerald-500/20',
            },
            {
              icon: FiSearch,
              containerClass:
                'group p-8 bg-gradient-to-br from-purple-900/20 to-gray-800 rounded-xl border border-purple-700/50 hover:border-purple-500 transition-all duration-300 overflow-hidden',
              iconClass: 'text-4xl text-purple-400 mb-4',
              title: L('product3Title'),
              desc: L('product3Desc'),
              status: L('product3Status'),
              statusColorClass: 'text-purple-400',
              statusBgClass: 'bg-purple-500/20',
            },
            {
              icon: FiZap,
              containerClass:
                'group p-8 bg-gradient-to-br from-orange-900/20 to-gray-800 rounded-xl border border-orange-700/50 hover:border-orange-500 transition-all duration-300 overflow-hidden',
              iconClass: 'text-4xl text-orange-400 mb-4',
              title: L('product4Title'),
              desc: L('product4Desc'),
              status: L('product4Status'),
              statusColorClass: 'text-orange-400',
              statusBgClass: 'bg-orange-500/20',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className={item.containerClass}
            >
              <div
                className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl transition-all duration-300 ${item.statusBgClass}`}
              />
              <item.icon className={item.iconClass} />
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 mb-4">{item.desc}</p>
              <div className={`flex items-center gap-2 ${item.statusColorClass}`}>
                <span className={`px-3 py-1 ${item.statusBgClass} rounded-full text-sm`}>{item.status}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-20 px-6 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl font-bold mb-16 text-center"
        >
          {L('technology')}{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
            {L('technologyHighlight')}
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold mb-6">{L('technologyHeading')}</h3>
            <p className="text-gray-400 leading-relaxed">{L('technologyDesc')}</p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              className="space-y-4"
            >
              {[
                { title: L('techFeature1Title'), desc: L('techFeature1Desc') },
                { title: L('techFeature2Title'), desc: L('techFeature2Desc') },
                { title: L('techFeature3Title'), desc: L('techFeature3Desc') },
                { title: L('techFeature4Title'), desc: L('techFeature4Desc') },
                { title: L('techFeature5Title'), desc: L('techFeature5Desc') },
                { title: L('techFeature6Title'), desc: L('techFeature6Desc') },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="p-4 bg-gray-900/50 rounded-lg border border-gray-800 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <h4 className="font-bold text-cyan-400 mb-2 flex items-center gap-2">
                    <FiAward className="text-lg" /> {item.title}
                  </h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-600/20 rounded-2xl blur-2xl" />
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative bg-gray-900/80 backdrop-blur p-12 rounded-2xl border border-cyan-500/30"
            >
              <div className="text-center">
                <h4 className="text-6xl font-bold mb-2">
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                    400nm
                  </span>
                </h4>
                <p className="text-gray-400 mb-6">{L('lithoResolution')}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 bg-cyan-500/10 rounded-lg">
                    <p className="font-bold text-cyan-400">40%</p>
                    <p className="text-gray-400">{L('lithoSpeedLabel')}</p>
                  </div>
                  <div className="p-3 bg-cyan-500/10 rounded-lg">
                    <p className="font-bold text-cyan-400">35%</p>
                    <p className="text-gray-400">{L('lithoEnergyLabel')}</p>
                  </div>
                  <div className="p-3 bg-cyan-500/10 rounded-lg col-span-2">
                    <p className="font-bold text-cyan-400">Boron Semiconductor</p>
                    <p className="text-gray-400">{L('lithoMaterialLabel')}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Innovation & Team Section */}
      <section id="team" className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-2xl p-12 border border-cyan-500/20"
        >
          <h2 className="text-4xl font-bold mb-8">{L('teamHeading')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: L('teamItem1Title'),
                desc: L('teamItem1Desc'),
              },
              {
                title: L('teamItem2Title'),
                desc: L('teamItem2Desc'),
              },
              {
                title: L('teamItem3Title'),
                desc: L('teamItem3Desc'),
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-gray-900/50 rounded-xl border border-gray-800 hover:border-blue-500 transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-3 text-blue-400">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <h2 className="text-5xl font-bold">
            {L('ctaTitle')}{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
              {L('technology')}
            </span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">{L('ctaSubtitle')}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsContactOpen(true)}
            className="px-12 py-4 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300"
          >
            {L('ctaButton')}
          </motion.button>
        </motion.div>
      </section>

      {/* Chip Design Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-12 border border-cyan-500/30"
        >
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="relative z-10 text-center">
            <FiCpu className="text-6xl text-cyan-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">{L('chipDesignTitle')}</h2>
            <p className="text-gray-300 text-lg mb-2">{L('chipDesignSubtitle')}</p>
            <p className="text-gray-400 mb-8">{L('chipDesignDesc')}</p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(34, 211, 238, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://deepernova.com', '_blank')}
              className="px-12 py-4 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold text-lg rounded-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
            >
              <FiArrowRight className="text-xl" />
              {L('chipDesignButton')}
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Factory Location Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="py-20 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, margin: '-100px' }}
              className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 backdrop-blur border border-purple-500/30 rounded-2xl p-12 text-center"
            >
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
                  {language === 'id' ? 'Kunjungi Pabrik Kami' : language === 'en' ? 'Visit Our Factory' : language === 'zh' ? '参观我们的工厂' : language === 'ru' ? 'Посетите наш завод' : 'زيارة مصنعنا'}
                </span>
              </h3>
              <p className="text-gray-300 mb-6 text-lg max-w-2xl mx-auto">
                {language === 'id' ? 'Lokasi produksi kami di Tangerang dengan teknologi 400nm Boron lithography terdepan' : language === 'en' ? 'Our production facility in Tangerang with cutting-edge 400nm Boron lithography technology' : language === 'zh' ? '我们在丹格朗的生产设施采用尖端的 400nm 硼光刻技术' : language === 'ru' ? 'Наш производственный центр в Танжеринге с передовой технологией литографии 400nm Boron' : 'منشأتنا الإنتاجية في تانجيرانج بتقنية الطباعة الحجرية بالبور 400nm المتقدمة'}
              </p>

              {/* Factory Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/50 backdrop-blur border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-500/60 transition-colors"
                >
                  <div className="text-3xl mb-3">📍</div>
                  <p className="text-gray-300 text-sm mb-2">
                    {language === 'id' ? 'Alamat' : language === 'en' ? 'Address' : language === 'zh' ? '地址' : language === 'ru' ? 'Адрес' : 'العنوان'}
                  </p>
                  <p className="text-cyan-300 font-semibold">
                    Kampung Pasir Jaya, Jl. Haji Saili No. 15135
                  </p>
                  <p className="text-gray-400 text-sm mt-2">Tangerang, Indonesia</p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/50 backdrop-blur border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-500/60 transition-colors"
                >
                  <div className="text-3xl mb-3">📞</div>
                  <p className="text-gray-300 text-sm mb-2">
                    {language === 'id' ? 'Telepon' : language === 'en' ? 'Phone' : language === 'zh' ? '电话' : language === 'ru' ? 'Телефон' : 'الهاتف'}
                  </p>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    href="tel:+6285143095771"
                    className="text-pink-400 hover:text-pink-300 font-semibold text-lg transition-colors"
                  >
                    +62 851-4309-5771
                  </motion.a>
                </motion.div>

                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/50 backdrop-blur border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-500/60 transition-colors"
                >
                  <div className="text-3xl mb-3">🕐</div>
                  <p className="text-gray-300 text-sm mb-2">
                    {language === 'id' ? 'Jam Kerja' : language === 'en' ? 'Hours' : language === 'zh' ? '营业时间' : language === 'ru' ? 'Часы' : 'الساعات'}
                  </p>
                  <p className="text-cyan-300 font-semibold text-sm">
                    {language === 'id' ? 'Senin-Jumat' : language === 'en' ? 'Mon-Fri' : language === 'zh' ? '周一-周五' : language === 'ru' ? 'Пн-Пт' : 'الاثنين-الجمعة'}
                  </p>
                  <p className="text-gray-400 text-sm">08:00 - 17:00 WIB</p>
                </motion.div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.open('https://maps.google.com/?q=Tangerang+Jatake+Industrial+Area+Pasir+Jaya', '_blank')}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold py-3 px-8 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>🗺️</span>
                  {language === 'id' ? 'Buka Peta' : language === 'en' ? 'Open Map' : language === 'zh' ? '打开地图' : language === 'ru' ? 'Открыть карту' : 'فتح الخريطة'}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = 'tel:+6285143095771'}
                  className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-400 hover:to-red-400 text-white font-semibold py-3 px-8 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>📞</span>
                  {language === 'id' ? 'Hubungi Kami' : language === 'en' ? 'Call Us' : language === 'zh' ? '给我们打电话' : language === 'ru' ? 'Позвоните нам' : 'اتصل بنا'}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Decentralized AI Servers Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 backdrop-blur border border-blue-500/30 rounded-2xl p-12"
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-8"
            >
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {language === 'id' ? '🌍 Infrastruktur Global' : language === 'en' ? '🌍 Global Infrastructure' : language === 'zh' ? '🌍 全球基础设施' : language === 'ru' ? '🌍 Глобальная инфраструктура' : '🌍 البنية الأساسية العالمية'}
                </span>
              </h3>
              <p className="text-gray-300 text-lg mb-6">
                {language === 'id' ? '20 Server AI Terdesentralisasi di Seluruh Dunia untuk Kecepatan & Reliabilitas Maksimal' : language === 'en' ? '20 Decentralized AI Servers Worldwide for Maximum Speed & Reliability' : language === 'zh' ? '全球20台去中心化AI服务器，快速且可靠' : language === 'ru' ? '20 децентрализованных AI-серверов по всему миру для максимальной скорости и надежности' : '20 خادم ذكاء اصطناعي لامركزي في جميع أنحاء العالم للحصول على السرعة والموثوقية القصوى'}
              </p>
            </motion.div>

            {/* Server Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-slate-800/50 backdrop-blur border border-blue-500/20 rounded-lg p-6 hover:border-blue-500/50 transition-colors"
              >
                <div className="text-4xl mb-3">🚀</div>
                <h4 className="text-xl font-bold text-blue-300 mb-2">
                  {language === 'id' ? 'Kecepatan Ultra-Cepat' : language === 'en' ? 'Ultra-Fast Speed' : language === 'zh' ? '超快速' : language === 'ru' ? 'Ультра-быстрая скорость' : 'سرعة فائقة'}
                </h4>
                <p className="text-gray-300 text-sm">
                  {language === 'id' ? 'Response dari server terdekat untuk latensi minimum & performa optimal' : language === 'en' ? 'Responses from nearest server for minimal latency & optimal performance' : language === 'zh' ? '从最近的服务器响应，最小延迟和最佳性能' : language === 'ru' ? 'Ответы с ближайшего сервера для минимальной задержки и оптимальной производительности' : 'الاستجابات من أقرب خادم لتأخير أقل وأداء أفضل'}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-slate-800/50 backdrop-blur border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500/50 transition-colors"
              >
                <div className="text-4xl mb-3">🛡️</div>
                <h4 className="text-xl font-bold text-cyan-300 mb-2">
                  {language === 'id' ? 'Reliabilitas 99.9%' : language === 'en' ? '99.9% Uptime' : language === 'zh' ? '99.9% 正常运行时间' : language === 'ru' ? '99,9% безотказности' : 'وقت تشغيل 99.9%'}
                </h4>
                <p className="text-gray-300 text-sm">
                  {language === 'id' ? 'Redundansi penuh dengan failover otomatis untuk layanan tanpa henti' : language === 'en' ? 'Full redundancy with automatic failover for uninterrupted service' : language === 'zh' ? '完整冗余和自动故障转移以确保不间断的服务' : language === 'ru' ? 'Полная избыточность с автоматической переключением для непрерывного обслуживания' : 'تكرار كامل مع تحويل تلقائي للخدمة المستمرة'}
                </p>
              </motion.div>
            </div>

            {/* Startup Message */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true, margin: '-100px' }}
              className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-500/30 rounded-lg p-8 text-center"
            >
              <p className="text-gray-200 text-lg mb-3">
                <span className="text-2xl">💪</span>
              </p>
              <p className="text-gray-300 leading-relaxed">
                {language === 'id' ? 'Kami adalah startup teknologi yang sedang berjuang mengubah dunia. Jika Anda mengalami keterlambatan response, kami sangat minta maaf. Infrastruktur kami terus berkembang untuk memberikan layanan terbaik bagi Anda. Terima kasih atas dukungan dan kesabaran Anda!' : language === 'en' ? 'We are a technology startup striving to change the world. If you experience slow responses, we sincerely apologize. Our infrastructure continues to evolve to provide you the best service. Thank you for your support and patience!' : language === 'zh' ? '我们是一家努力改变世界的科技初创公司。如果您遇到响应缓慢，我们深表歉意。我们的基础设施不断发展以为您提供最佳服务。感谢您的支持和耐心！' : language === 'ru' ? 'Мы — технологический стартап, стремящийся изменить мир. Если вы испытываете медленные ответы, приносим свои извинения. Наша инфраструктура постоянно развивается, чтобы предоставить вам лучший сервис. Спасибо за вашу поддержку и терпение!' : 'نحن شركة ناشئة في مجال التكنولوجيا تسعى لتغيير العالم. إذا واجهت تأخيرًا في الاستجابة، فإننا نعتذر بشدة. تتطور البنية الأساسية لدينا باستمرار لتقديم أفضل خدمة لك. شكرًا لدعمك وصبرك!'}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Contact Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p className="mb-2">{L('footerLine1')}</p>
          <p className="text-sm">{L('footerLine2')}</p>
        </div>
      </footer>

      {/* Hidden text for crawlers (all languages) */}
      <div className="sr-only" aria-hidden="true">
        {Object.entries(t).map(([lang, dict]) => (
          <div key={lang}>
            <h2>{lang}</h2>
            {Object.entries(dict).map(([key, value]) => (
              <p key={key}>{typeof value === 'string' ? value : JSON.stringify(value)}</p>
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  </AnimatePresence>
  );
}

export default Home;
