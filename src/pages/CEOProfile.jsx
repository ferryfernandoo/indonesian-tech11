import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiMail, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

function CEOProfile() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState(() => localStorage.getItem('lang') || 'id');

  useEffect(() => {
    localStorage.setItem('lang', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = {
    id: {
      back: 'Kembali',
      langLabel: 'Bahasa',
      role: 'CEO & Founder',
      company: 'DEEPERNOVA Technology Indonesia',
      visionTitle: 'Visi DEEPERNOVA',
      visionText:
        'DEEPERNOVA adalah semangat juang generasi Indonesia untuk mencapai kemandirian teknologi. Kami menampung anak-anak bangsa yang siap berjuang mencapai kesuksesan bersama, mengedepankan inovasi yang belum pernah ada dengan tujuan lebih efisien, lebih cepat, unggul, dan memiliki ketahanan kuat di semua produk kami.',
      contactEmail: 'Email',
      expertiseHeading: 'Keahlian & Pengalaman',
      experienceTitle: 'Pengalaman Profesional',
      experienceJobTitle: 'Electronics Application Engineer',
      experienceCompany: 'Inaskills Electronics application - 2022',
      experienceDesc:
        'Mengembangkan dan mengoptimalkan aplikasi elektronik dengan pemahaman mendalam tentang pipeline data dalam chip yang efisien. Mampu memecahkan masalah kompleks di segala jenis processor dan merancang arsitektur baru dengan logika yang sangat kuat dan presisi tinggi.',
      technicalSkillsTitle: 'Keahlian Teknis',
      skills: [
        {
          title: 'Chip Pipeline Architecture',
          desc: 'Desain dan optimasi pipeline data yang sangat efisien untuk processor berkinerja tinggi dengan latency minimal',
        },
        {
          title: 'Processor Design',
          desc: 'Arsitektur processor baru dengan kemampuan pemecahan masalah di semua jenis CPU dan custom instruction set',
        },
        {
          title: 'Neural Architecture Design',
          desc: 'Merancang AI dengan arsitektur Single Spike Neuron untuk efisiensi daya maksimal dan inferensi real-time',
        },
        {
          title: 'Signal Processing & Frequency',
          desc: 'Teknologi RF dan frequency domain processing, ahli dalam AESA (Active Electronically Scanned Array) radar',
        },
        {
          title: 'Radar AESA Development',
          desc: 'Perancangan radar AESA/Active Scanning Array untuk sistem autonomous dan drone pribadi dengan akurasi tinggi',
        },
        {
          title: 'Logic Design & Optimization',
          desc: 'Logika computasi yang sangat kuat dengan optimasi hardware-software co-design untuk performa maksimal',
        },
      ],
      achievementsTitle: 'Pencapaian Utama',
      achievements: [
        'Pengembangan AI dengan arsitektur Single Spike Neuron untuk efisiensi energi dan kecepatan inferensi optimal',
        'Desain dan implementasi sistem radar AESA untuk drone autonomous dengan processing real-time',
        'Pemahaman mendalam tentang frequency technology dan signal processing untuk aplikasi cutting-edge',
        'Kemampuan merancang arsitektur processor custom dengan optimization untuk berbagai use-case',
        'Track record sukses mengatasi masalah teknis kompleks di semua jenis arsitektur processor modern',
      ],
      philosophyTitle: 'Filosofi Teknologi',
      philosophy1:
        'Teknologi yang saya ciptakan selalu mengedepankan efisiensi, kecepatan, dan ketahanan. Saya sangat tertarik pada teknologi yang mengandung frequency domain processing dan logika kompleks, karena di sanalah letak inovasi yang belum pernah dilakukan.',
      philosophy2:
        'Dengan semangat DEEPERNOVA, saya percaya bahwa Indonesia dapat menjadi pemimpin global dalam teknologi semiconductor dan AI processing. Setiap produk kami dirancang untuk memberikan solusi yang unggul, efisien, dan sustainable untuk masa depan yang lebih baik.',
      ctaHeading: 'Bergabung dalam Misi',
      ctaSubheading:
        'Tahun 2026 adalah tahun kemandirian teknologi Indonesia. Mari bersama membangun masa depan yang lebih baik dengan inovasi, dedikasi, dan semangat yang tidak kenal lelah.',
      ctaButton: 'Hubungi Ferry Fernando',
      xlashHeading: 'Xlash Template untuk Desain Cepat',
      xlashDesc:
        'Kami menyediakan template Xlash siap pakai (ALU, Register, BUS, dan lain-lain) agar desain Anda mudah terhubung dengan assets. Klik unduh untuk mencoba.',
      xlashButton: 'Unduh Xlash Template',
      xlashOffline:
        'Maaf, koneksi ke server tidak terhubung. Silakan coba lagi nanti.',
      footerText: '© 2026 DEEPERNOVA. Profil CEO Ferry Fernando',
      footerSubtext: 'Inovasi Tanpa Batas. Indonesia untuk Dunia.',
    },
    en: {
      back: 'Back',
      langLabel: 'Language',
      role: 'CEO & Founder',
      company: 'DEEPERNOVA Technology Indonesia',
      visionTitle: 'DEEPERNOVA Vision',
      visionText:
        'DEEPERNOVA is the fighting spirit of the Indonesian generation to achieve technological independence. We support young talents who are ready to succeed together, driving never-before-seen innovation with the goal of being more efficient, faster, superior, and resilient in all our products.',
      contactEmail: 'Email',
      expertiseHeading: 'Expertise & Experience',
      experienceTitle: 'Professional Experience',
      experienceJobTitle: 'Electronics Application Engineer',
      experienceCompany: 'Inaskills Electronics application - 2022',
      experienceDesc:
        'Developed and optimized electronic applications with deep understanding of efficient chip data pipelines. Able to solve complex problems across all processor types and design new architectures with highly robust logic and high precision.',
      technicalSkillsTitle: 'Technical Skills',
      skills: [
        {
          title: 'Chip Pipeline Architecture',
          desc: 'Designing and optimizing ultra-efficient data pipelines for high-performance processors with minimal latency.',
        },
        {
          title: 'Processor Design',
          desc: 'New processor architectures with problem-solving capabilities across all CPU types and custom instruction sets.',
        },
        {
          title: 'Neural Architecture Design',
          desc: 'Designing AI with Single Spike Neuron architecture for maximum energy efficiency and real-time inference.',
        },
        {
          title: 'Signal Processing & Frequency',
          desc: 'RF technology and frequency domain processing, expert in AESA (Active Electronically Scanned Array) radar.',
        },
        {
          title: 'Radar AESA Development',
          desc: 'Designing AESA/Active Scanning Array radar for autonomous systems and personal drones with high accuracy.',
        },
        {
          title: 'Logic Design & Optimization',
          desc: 'Highly robust computational logic with hardware-software co-design optimization for maximum performance.',
        },
      ],
      achievementsTitle: 'Key Achievements',
      achievements: [
        'Developed AI with Single Spike Neuron architecture for maximum energy efficiency and optimal inference speed.',
        'Designed and implemented AESA radar systems for autonomous drones with real-time processing.',
        'Deep expertise in frequency technology and signal processing for cutting-edge applications.',
        'Ability to design custom processor architectures optimized for diverse use cases.',
        'Proven track record solving complex technical problems across all modern processor architectures.',
      ],
      philosophyTitle: 'Technology Philosophy',
      philosophy1:
        'The technology I create always prioritizes efficiency, speed, and resilience. I am deeply passionate about frequency domain processing and complex logic, because that is where unprecedented innovation lies.',
      philosophy2:
        'With the DEEPERNOVA spirit, I believe Indonesia can be a global leader in semiconductor and AI processing technology. Every product we design aims to deliver superior, efficient, and sustainable solutions for a better future.',
      ctaHeading: 'Join the Mission',
      ctaSubheading:
        '2026 is the year of Indonesian technology independence. Let’s build a better future together with innovation, dedication, and relentless drive.',
      ctaButton: 'Contact Ferry Fernando',
      xlashHeading: 'Xlash Templates for Fast Design',
      xlashDesc:
        'We provide ready-to-use Xlash templates (ALU, Register, BUS, etc.) so your design can connect to assets quickly. Click download to try.',
      xlashButton: 'Download Xlash Template',
      xlashOffline:
        'Sorry, the server connection is unavailable. Please try again later.',
      footerText: '© 2026 DEEPERNOVA. CEO Profile Ferry Fernando',
      footerSubtext: 'Innovation Without Limits. Indonesia for the World.',
    },
    zh: {
      back: '返回',
      langLabel: '语言',
      role: '首席执行官 & 创始人',
      company: 'DEEPERNOVA Indonesia 技术',
      visionTitle: 'DEEPERNOVA 愿景',
      visionText:
        'DEEPERNOVA 是印度尼西亚一代人的奋斗精神，旨在实现技术独立。我们扶持准备共同取得成功的年轻人，推动前所未有的创新，目标是让我们的产品更加高效、更快、更优秀、更具韧性。',
      contactEmail: '电子邮件',
      expertiseHeading: '专业与经验',
      experienceTitle: '专业经验',
      technicalSkillsTitle: '技术技能',
      achievementsTitle: '主要成就',
    },
    ru: {
      back: 'Назад',
      langLabel: 'Язык',
      role: 'Генеральный директор и основатель',
      company: 'DEEPERNOVA Technology Indonesia',
      visionTitle: 'Видение DEEPERNOVA',
      visionText:
        'DEEPERNOVA — это дух борьбы индонезийского поколения за технологическую независимость. Мы поддерживаем молодых людей, готовых вместе добиваться успеха, продвигая инновации, которых не было ранее, с целью быть более эффективными, быстрыми, превосходными и устойчивыми во всех наших продуктах.',
      contactEmail: 'Электронная почта',
      expertiseHeading: 'Экспертиза и опыт',
      experienceTitle: 'Профессиональный опыт',
      technicalSkillsTitle: 'Технические навыки',
      achievementsTitle: 'Ключевые достижения',
    },
    ar: {
      back: 'عودة',
      langLabel: 'اللغة',
      role: 'المدير التنفيذي والمؤسس',
      company: 'DEEPERNOVA Technology Indonesia',
      visionTitle: 'رؤية DEEPERNOVA',
      visionText:
        'DEEPERNOVA هي روح الكفاح للجيل الإندونيسي لتحقيق الاستقلال التكنولوجي. نحن ندعم المواهب الشابة المستعدة للنجاح معًا، وندفع بالابتكار غير المسبوق بهدف أن نكون أكثر كفاءة وأسرع وأفضل وأكثر صمودًا في جميع منتجاتنا.',
      contactEmail: 'البريد الإلكتروني',
      expertiseHeading: 'المهارات والخبرة',
      experienceTitle: 'الخبرة المهنية',
      technicalSkillsTitle: 'المهارات التقنية',
      achievementsTitle: 'الإنجازات الرئيسية',
    },
  };

  const [xlashStatus, setXlashStatus] = useState('idle');

  const current = t[language] ?? t.id;
  const L = (key) => current?.[key] ?? key;

  const sectionVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: 'easeOut', staggerChildren: 0.1 },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.75, ease: 'easeOut' },
    },
    hover: {
      y: -4,
      scale: 1.02,
      transition: { duration: 0.25, ease: 'easeOut' },
    },
  };

  const overlayPulse = {
    animate: {
      opacity: [0.35, 0.15, 0.35],
      scale: [1, 1.01, 1],
      transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
    },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={language}
        className="overflow-hidden bg-black text-white min-h-screen"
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
              className="rounded-lg border border-gray-700 bg-gray-950/60 text-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
              aria-label={L('langLabel')}
            >
              <option value="id">Bahasa</option>
              <option value="en">English</option>
              <option value="zh">中文</option>
              <option value="ru">Русский</option>
              <option value="ar">العربية</option>
            </select>

            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors duration-300"
            >
              <FiArrowLeft /> {L('back')}
            </button>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section with Image */}
      <motion.section
        className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-purple-500/20"
          {...overlayPulse}
        />
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            whileHover="hover"
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-2xl opacity-30" />
            <motion.img
              src="/WhatsApp Image 2026-03-16 at 20.47.55.jpeg"
              alt="Ferry Fernando - CEO DEEPERNOVA"
              className="relative w-full rounded-2xl border-2 border-cyan-500/30 hover:border-cyan-500/60 transition-all duration-300 shadow-2xl"
              whileHover={{ scale: 1.04, rotate: -0.2 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          </motion.div>

          {/* Profile Info */}
          <motion.div variants={containerVariants} className="space-y-6">
            <motion.div variants={itemVariants}>
              <h1 className="text-5xl md:text-6xl font-bold mb-2">Ferry Fernando</h1>
              <p className="text-3xl bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent font-bold">
                {L('role')}
              </p>
              <p className="text-xl text-gray-400">{L('company')}</p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-bold text-cyan-400">{L('visionTitle')}</h3>
              <p className="text-gray-300 leading-relaxed text-lg">{L('visionText')}</p>
            </motion.div>

            {/* Contact Section */}
            <motion.div variants={itemVariants} className="flex gap-4 pt-4">
              <a
                href="mailto:ferryfernando2205@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-cyan-500/20 border border-cyan-500/50 rounded-lg hover:bg-cyan-500/30 transition-all duration-300"
              >
                <FiMail className="text-xl" /> {L('contactEmail')}
              </a>
              <div className="px-6 py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-300">
                ferryfernando2205@gmail.com
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Expertise Section */}
      <motion.section
        className="py-20 px-6 max-w-7xl mx-auto"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.h2
          variants={itemVariants}
          className="text-5xl font-bold mb-12"
        >
          {L('expertiseHeading')}        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="space-y-8"
        >
          {/* Experience */}
          <motion.div variants={itemVariants} className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">{L('experienceTitle')}</h3>
            <div className="space-y-4">
              <div className="pb-4 border-b border-gray-700">
                <h4 className="text-xl font-bold mb-2">{L('experienceJobTitle')}</h4>
                <p className="text-cyan-400 font-semibold mb-2">{L('experienceCompany')}</p>
                <p className="text-gray-300 leading-relaxed">
                  {L('experienceDesc')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Technical Skills */}
          <motion.div variants={itemVariants} className="p-8 bg-gradient-to-br from-emerald-900/20 to-gray-800 rounded-xl border border-emerald-700/50 hover:border-emerald-500 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-6 text-emerald-400">{L('technicalSkillsTitle')}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {(current.skills ?? []).map((skill, idx) => (
                <motion.div
                  key={idx}
                  className="p-4 bg-gray-900/50 rounded-lg border border-gray-800 hover:border-emerald-500/50 transition-all duration-300"
                  whileHover={{ y: -5, scale: 1.01 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <h4 className="font-bold text-emerald-400 mb-2">{skill.title}</h4>
                  <p className="text-sm text-gray-400">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key Achievements */}
          <motion.div variants={itemVariants} className="p-8 bg-gradient-to-br from-purple-900/20 to-gray-800 rounded-xl border border-purple-700/50 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-6 text-purple-400">{L('achievementsTitle')}</h3>
            <ul className="space-y-4">
              {(current.achievements ?? []).map((achievement, idx) => (
                <motion.li
                  key={idx}
                  className="flex gap-3 text-gray-300"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  <span className="text-purple-400 font-bold">✓</span>
                  <span>{achievement}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Philosophy */}
          <motion.div variants={itemVariants} className="p-8 bg-gradient-to-br from-orange-900/20 to-gray-800 rounded-xl border border-orange-700/50 hover:border-orange-500 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-orange-400">{L('philosophyTitle')}</h3>
            <p className="text-gray-300 leading-relaxed mb-4">{L('philosophy1')}</p>
            <p className="text-gray-300 leading-relaxed">{L('philosophy2')}</p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-20 px-6 max-w-7xl mx-auto text-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          variants={itemVariants}
          className="space-y-6"
        >
          <h2 className="text-4xl font-bold">
            {L('ctaHeading')} <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">DEEPERNOVA</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{L('ctaSubheading')}</p>
          <motion.a
            href="mailto:ferryfernando2205@gmail.com"
            className="inline-block px-12 py-4 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {L('ctaButton')}
          </motion.a>
        </motion.div>
      </motion.section>

      {/* Xlash Template Section */}
      <motion.section
        className="py-16 px-6 max-w-7xl mx-auto bg-gradient-to-br from-slate-950/60 via-slate-900 to-slate-800 rounded-2xl border border-slate-700 mb-12"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={itemVariants} className="space-y-4 text-center">
          <h3 className="text-3xl font-bold text-cyan-300">{L('xlashHeading')}</h3>
          <p className="text-gray-300 max-w-3xl mx-auto">{L('xlashDesc')}</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            <motion.button
              onClick={async () => {
                setXlashStatus('loading');
                try {
                  await new Promise((_, reject) => setTimeout(() => reject(new Error('server disconnected')), 600));
                } catch (err) {
                  setXlashStatus('error');
                  return;
                }
                setXlashStatus('success');
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 rounded-lg bg-cyan-500 text-black font-bold transition-all duration-300 hover:bg-cyan-400"
            >
              {xlashStatus === 'loading' ? 'Memuat...' : L('xlashButton')}
            </motion.button>
            <p className="text-sm text-gray-300">
              {xlashStatus === 'error' && L('xlashOffline')}
              {xlashStatus === 'success' && 'Template berhasil diunduh! (demo).'}
            </p>
          </div>
        </motion.div>
      </motion.section>

      {/* Structured Data for SEO */}
      <script type="application/ld+json">{`
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Ferry Fernando",
  "url": "https://deepernova.com/ceo",
  "image": "https://deepernova.com/WhatsApp Image 2026-03-16 at 20.47.55.jpeg",
  "email": "ferryfernando2205@gmail.com",
  "jobTitle": "CEO & Founder",
  "worksFor": {
    "@type": "Organization",
    "name": "DEEPERNOVA Technology Indonesia"
  },
  "sameAs": [
    "https://www.linkedin.com/in/ferryfernando",
    "https://github.com/ferryfernando"
  ],
  "knowsAbout": [
    "Electronics Engineering",
    "Chip Design",
    "Artificial Intelligence",
    "Processor Architecture",
    "Signal Processing",
    "Radar Systems",
    "Semiconductor Technology"
  ]
}
      `}</script>

      {/* Footer */}
      <motion.footer
        className="border-t border-gray-800 py-12 px-6"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p className="mb-2">{L('footerText')}</p>
          <p className="text-sm">{L('footerSubtext')}</p>
        </div>
      </motion.footer>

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

export default CEOProfile;
