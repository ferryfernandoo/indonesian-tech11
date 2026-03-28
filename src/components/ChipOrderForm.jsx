import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  FiUploadCloud,
  FiFileText,
  FiCheck,
  FiAlertCircle,
  FiX,
  FiClock,
  FiMail,
  FiPackage,
} from 'react-icons/fi';

// NOTE: Replace these with your actual EmailJS IDs.
// - public key: from EmailJS dashboard (EmailJS > Account > API Keys)
// - service ID: service_xxx
// - template ID: template_xxx
// Make sure your template includes the corresponding variables.
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

emailjs.init(EMAILJS_PUBLIC_KEY);

const Toast = ({ message, type, onClose }) => {
  const bgColor = type === 'success' ? 'bg-emerald-500' : 'bg-red-500';
  const icon = type === 'success' ? <FiCheck /> : <FiAlertCircle />;

  return (
    <motion.div
      initial={{ opacity: 0, y: -100, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -100, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`fixed top-8 right-8 z-50 flex items-center gap-3 ${bgColor} text-white px-6 py-4 rounded-xl backdrop-blur-md shadow-2xl max-w-sm`}
    >
      <div className="text-xl">{icon}</div>
      <p className="font-medium">{message}</p>
      <button
        onClick={onClose}
        className="ml-auto text-white/80 hover:text-white transition-colors"
      >
        <FiX className="text-xl" />
      </button>
    </motion.div>
  );
};

function ChipOrderForm({ language = 'id' }) {
  const t = {
    id: {
      title: 'Upload file Xlash kamu sekarang',
      subtitle:
        'Pilih konfigurasi chipmu, upload file Xlash, dan langsung terkirim ke tim produksi. Kami menambahkan nomor antrian dan timestamp agar mudah diurutkan saat cetak.',
      timeLabel: 'Waktu:',
      queueLabel: 'Nomor antrian:',
      destinationLabel: 'Tujuan:',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama lengkap',
      emailLabel: 'Email',
      emailPlaceholder: 'email@example.com',
      fabricationLabel: 'Fabrikasi (nm)',
      packageLabel: 'Model kaki chip',
      chipSizeLabel: 'Ukuran Chip',
      chipSizePlaceholder: 'Contoh: 5mm x 5mm',
      shippingLabel: 'Alamat Shipping',
      shippingPlaceholder: 'Alamat lengkap untuk pengiriman',
      orderTitle: 'Pilih Paket Pesanan',
      orderOptionFree: 'Free (1 chip prototype)',
      orderOptionFreePrice: 'Gratis',
      orderOption5: '$5 (10 chip, free shipping)',
      orderOption20: '$20 (50 chip, free shipping)',
      orderOption100: '$100 (250 chip, free shipping)',
      orderOptionBulk: 'Pesanan partai (Hubungi email)',
      orderBulkDisclaimer: 'Untuk pesanan partai, silakan kirim email langsung ke',
      uploadTitle: 'Unggah file Xlash Anda',
      uploadInstructions: 'Seret dan lepas file di sini, atau klik untuk memilih. Kami menerima file .xlash.',
      uploadNote: 'File akan dikirim langsung ke tim produksi.',
      fileRemove: 'Hapus',
      submitButton: 'Kirim ke Ferryfernando',
      submitting: 'Mengirim...',
      consent: 'Dengan mengirim, Anda menyetujui bahwa file akan diproses sesuai pengaturan produksi kami.',
      toastSuccess: (queue) => `✅ File berhasil dikirim! Nomor antrian: #${queue}`,
      toastMissingFile: 'Silakan unggah file Xlash Anda terlebih dahulu.',
      toastBulkOrder: 'Untuk pesanan partai, silakan hubungi email langsung seperti tertera di bawah.',
      toastSendError: '❌ Gagal mengirim file. Coba lagi atau cek konfigurasi EmailJS Anda.',
    },
    en: {
      title: 'Upload your Xlash file now',
      subtitle:
        'Choose your chip configuration, upload your Xlash file, and send it directly to the production team. We add a queue number and timestamp for easy sorting during printing.',
      timeLabel: 'Time:',
      queueLabel: 'Queue number:',
      destinationLabel: 'Destination:',
      nameLabel: 'Name',
      namePlaceholder: 'Full name',
      emailLabel: 'Email',
      emailPlaceholder: 'email@example.com',
      fabricationLabel: 'Fabrication (nm)',
      packageLabel: 'Chip package',
      chipSizeLabel: 'Chip Size',
      chipSizePlaceholder: 'Example: 5mm x 5mm',
      shippingLabel: 'Shipping Address',
      shippingPlaceholder: 'Full shipping address',
      orderTitle: 'Choose Order Package',
      orderOptionFree: 'Free (1 chip prototype)',
      orderOptionFreePrice: 'Free',
      orderOption5: '$5 (10 chips, free shipping)',
      orderOption20: '$20 (50 chips, free shipping)',
      orderOption100: '$100 (250 chips, free shipping)',
      orderOptionBulk: 'Bulk order (Contact email)',
      orderBulkDisclaimer: 'For bulk orders, please email us directly at',
      uploadTitle: 'Upload your Xlash file',
      uploadInstructions: 'Drag and drop your file here, or click to select. We accept .xlash files.',
      uploadNote: 'File will be sent directly to the production team.',
      fileRemove: 'Remove',
      submitButton: 'Send to Ferryfernando',
      submitting: 'Sending...',
      consent: 'By submitting, you agree that your file will be processed according to our production settings.',
      toastSuccess: (queue) => `✅ File sent successfully! Queue number: #${queue}`,
      toastMissingFile: 'Please upload your Xlash file first.',
      toastBulkOrder: 'For bulk orders, please contact the email shown below.',
      toastSendError: '❌ Failed to send file. Please try again or check your EmailJS configuration.',
    },
    zh: {
      title: '现在上传您的 Xlash 文件',
      subtitle:
        '选择您的芯片配置，上传 Xlash 文件，并直接发送给生产团队。我们会添加队列号和时间戳，以便打印时排序。',
      timeLabel: '时间：',
      queueLabel: '队列号：',
      destinationLabel: '目的地：',
      nameLabel: '姓名',
      namePlaceholder: '全名',
      emailLabel: '电子邮件',
      emailPlaceholder: 'email@example.com',
      fabricationLabel: '制程 (nm)',
      packageLabel: '芯片封装',
      chipSizeLabel: '芯片尺寸',
      chipSizePlaceholder: '例如：5mm x 5mm',
      shippingLabel: '收货地址',
      shippingPlaceholder: '完整的收货地址',
      orderTitle: '选择订单套餐',
      orderOptionFree: '免费 (1 片原型)',
      orderOptionFreePrice: '免费',
      orderOption5: '$5 (10 片，免运费)',
      orderOption20: '$20 (50 片，免运费)',
      orderOption100: '$100 (250 片，免运费)',
      orderOptionBulk: '大批量订单（请联系邮箱）',
      orderBulkDisclaimer: '对于大批量订单，请直接发送电子邮件至',
      uploadTitle: '上传您的 Xlash 文件',
      uploadInstructions: '将文件拖放到此处，或点击选择。我们接受 .xlash 文件。',
      uploadNote: '文件将直接发送到生产团队。',
      fileRemove: '删除',
      submitButton: '发送给 Ferryfernando',
      submitting: '发送中...',
      consent: '提交后，您同意文件将按照我们的生产设置进行处理。',
      toastSuccess: (queue) => `✅ 文件发送成功！队列号：#${queue}`,
      toastMissingFile: '请先上传您的 Xlash 文件。',
      toastBulkOrder: '对于大批量订单，请联系下方邮件。',
      toastSendError: '❌ 无法发送文件。请重试或检查 EmailJS 配置。',
    },
    ru: {
      title: 'Загрузите ваш Xlash файл сейчас',
      subtitle:
        'Выберите конфигурацию чипа, загрузите файл Xlash и отправьте его напрямую команде производства. Мы добавляем номер очереди и метку времени для удобной сортировки при печати.',
      timeLabel: 'Время:',
      queueLabel: 'Номер очереди:',
      destinationLabel: 'Куда:',
      nameLabel: 'Имя',
      namePlaceholder: 'Полное имя',
      emailLabel: 'Email',
      emailPlaceholder: 'email@example.com',
      fabricationLabel: 'Фабрикация (нм)',
      packageLabel: 'Тип корпуса',
      chipSizeLabel: 'Размер чипа',
      chipSizePlaceholder: 'Пример: 5мм x 5мм',
      shippingLabel: 'Адрес доставки',
      shippingPlaceholder: 'Полный адрес доставки',
      orderTitle: 'Выберите пакет заказа',
      orderOptionFree: 'Бесплатно (1 прототип)',
      orderOptionFreePrice: 'Бесплатно',
      orderOption5: '$5 (10 чипов, бесплатная доставка)',
      orderOption20: '$20 (50 чипов, бесплатная доставка)',
      orderOption100: '$100 (250 чипов, бесплатная доставка)',
      orderOptionBulk: 'Оптовый заказ (пишите на почту)',
      orderBulkDisclaimer: 'Для оптовых заказов напишите на почту',
      uploadTitle: 'Загрузите файл Xlash',
      uploadInstructions: 'Перетащите файл сюда или нажмите, чтобы выбрать. Мы принимаем .xlash файлы.',
      uploadNote: 'Файл будет отправлен напрямую в производство.',
      fileRemove: 'Удалить',
      submitButton: 'Отправить Ferryfernando',
      submitting: 'Отправка...',
      consent: 'Отправляя, вы соглашаетесь, что файл будет обработан согласно нашим производственным настройкам.',
      toastSuccess: (queue) => `✅ Файл успешно отправлен! Номер очереди: #${queue}`,
      toastMissingFile: 'Пожалуйста, сначала загрузите файл Xlash.',
      toastBulkOrder: 'Для оптовых заказов свяжитесь по указанному ниже email.',
      toastSendError: '❌ Не удалось отправить файл. Пожалуйста, попробуйте снова или проверьте настройки EmailJS.',
    },
    ar: {
      title: 'قم بتحميل ملف Xlash الخاص بك الآن',
      subtitle:
        'اختر تكوين الشريحة الخاصة بك، قم بتحميل ملف Xlash، وأرسله مباشرة إلى فريق الإنتاج. نضيف رقم قائمة الانتظار والطابع الزمني لسهولة الفرز أثناء الطباعة.',
      timeLabel: 'الوقت:',
      queueLabel: 'رقم القائمة:',
      destinationLabel: 'الوجهة:',
      nameLabel: 'الاسم',
      namePlaceholder: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'email@example.com',
      fabricationLabel: 'التصنيع (نانو متر)',
      packageLabel: 'نوع التغليف',
      chipSizeLabel: 'حجم الشريحة',
      chipSizePlaceholder: 'مثال: 5مم × 5مم',
      shippingLabel: 'عنوان الشحن',
      shippingPlaceholder: 'العنوان الكامل للشحن',
      orderTitle: 'اختر حزمة الطلب',
      orderOptionFree: 'مجاني (شريحة نموذجية واحدة)',
      orderOptionFreePrice: 'مجاني',
      orderOption5: '$5 (10 شرائح، شحن مجاني)',
      orderOption20: '$20 (50 شريحة، شحن مجاني)',
      orderOption100: '$100 (250 شريحة، شحن مجاني)',
      orderOptionBulk: 'طلب بالجملة (اتصل بالبريد الإلكتروني)',
      orderBulkDisclaimer: 'لطلبات الجملة، يرجى إرسال بريد إلكتروني إلى',
      uploadTitle: 'حمّل ملف Xlash الخاص بك',
      uploadInstructions: 'اسحب وإفلت الملف هنا، أو انقر لتحديده. نقبل ملفات .xlash.',
      uploadNote: 'سيتم إرسال الملف مباشرةً إلى فريق الإنتاج.',
      fileRemove: 'إزالة',
      submitButton: 'أرسل إلى Ferryfernando',
      submitting: 'جاري الإرسال...',
      consent: 'بإرسال الملف، فإنك توافق على معالجته وفقًا لإعدادات الإنتاج لدينا.',
      toastSuccess: (queue) => `✅ تم إرسال الملف بنجاح! رقم القائمة: #${queue}`,
      toastMissingFile: 'يرجى تحميل ملف Xlash أولاً.',
      toastBulkOrder: 'لطلبات الجملة، يرجى الاتصال بالبريد الإلكتروني أدناه.',
      toastSendError: '❌ فشل إرسال الملف. الرجاء المحاولة مرة أخرى أو التحقق من إعدادات EmailJS.',
    },
  };

  const L = (key, ...args) => {
    const value = t[language]?.[key] ?? t['id'][key] ?? key;
    return typeof value === 'function' ? value(...args) : value;
  };

  const [form, setForm] = useState({
    name: '',
    email: '',
    fabrication: '400nm',
    packageType: 'QFN',
    chipSize: '',
    shipping: '',
    orderTier: 'free',
  });
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [queueNumber, setQueueNumber] = useState(null);

  const orderOptions = useMemo(
    () => [
      { value: 'free', label: L('orderOptionFree'), price: L('orderOptionFreePrice') },
      { value: '5', label: L('orderOption5'), price: '$5' },
      { value: '20', label: L('orderOption20'), price: '$20' },
      { value: '100', label: L('orderOption100'), price: '$100' },
      { value: 'bulk', label: L('orderOptionBulk'), price: null },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [language]
  );

  const timestamp = useMemo(() => {
    const now = new Date();
    return now.toISOString().replace('T', ' ').slice(0, 19);
  }, []);

  const generateQueueNumber = () => {
    // 6 digit random nomor antrian
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  };

  const readFileAsBase64 = (fileToRead) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(fileToRead);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setToast({ message: L('toastMissingFile'), type: 'error' });
      return;
    }

    if (form.orderTier === 'bulk') {
      setToast({
        message: L('toastBulkOrder'),
        type: 'error',
      });
      return;
    }

    setIsLoading(true);
    const generatedQueue = generateQueueNumber();
    setQueueNumber(generatedQueue);

    try {
      const attachment = await readFileAsBase64(file);

      // Kirim email ke tim produksi
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: 'ferryfernando2205@gmail.com',
          from_name: form.name || 'Unknown',
          from_email: form.email || 'no-reply@deepernova.com',
          fabrication_nm: form.fabrication,
          package_model: form.packageType,
          chip_size: form.chipSize,
          shipping_address: form.shipping,
          order_tier: orderOptions.find((o) => o.value === form.orderTier)?.label,
          queue_number: generatedQueue,
          timestamp: timestamp,
          attachment_name: file.name,
          attachment: attachment,
        }
      );

      // Kirim email konfirmasi ke pengirim
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: form.email,
          from_name: 'DEEPERNOVA',
          from_email: 'no-reply@deepernova.com',
          subject: `Konfirmasi Pesanan Chip - Nomor Antrian #${generatedQueue}`,
          message: `Terima kasih! Pesanan Anda telah kami terima dan diberi nomor antrian #${generatedQueue}.\n\nKami akan mencetak chip Anda sesuai giliran nomor antrian. Untuk menanyakan proses produksi, silakan hubungi kami melalui email ini; kami siap melayani 24 jam.\n\nSalam,\nTim DEEPERNOVA`,
          queue_number: generatedQueue,
          timestamp: timestamp,
        }
      );

      setToast({
        message: L('toastSuccess', generatedQueue),
        type: 'success',
      });

      setForm({
        name: '',
        email: '',
        fabrication: '400nm',
        packageType: 'QFN',
        chipSize: '',
        shipping: '',
        orderTier: 'free',
      });
      setFile(null);
    } catch (error) {
      console.error('Email error:', error);
      setToast({
        message: L('toastSendError'),
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const dragClassName = isDragging
    ? 'border-cyan-400 bg-cyan-500/10'
    : 'border-gray-700 bg-gray-900/40';

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-900/20 to-blue-900/10 p-12 border border-cyan-500/30"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
            <div>
              <h2 className="text-4xl font-bold">{L('title')}</h2>
              <p className="text-gray-300 mt-2 max-w-xl">{L('subtitle')}</p>
            </div>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <div className="inline-flex items-center gap-2">
                <FiClock className="text-lg" />
                <span>{L('timeLabel')} {timestamp}</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <FiFileText className="text-lg" />
                <span>{L('queueLabel')} {queueNumber ?? '—'}</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <FiMail className="text-lg" />
                <span>{L('destinationLabel')} ferryfernando2205@gmail.com</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              {/* Personal Info */}
              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm font-medium text-gray-300">
                  {L('nameLabel')}
                  <input
                    value={form.name}
                    name="name"
                    onChange={handleChange}
                    placeholder={L('namePlaceholder')}
                    className="mt-2 w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    required
                  />
                </label>

                <label className="text-sm font-medium text-gray-300">
                  {L('emailLabel')}
                  <input
                    value={form.email}
                    name="email"
                    onChange={handleChange}
                    placeholder={L('emailPlaceholder')}
                    type="email"
                    className="mt-2 w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    required
                  />
                </label>
              </div>

              {/* Chip Config */}
              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm font-medium text-gray-300">
                  {L('fabricationLabel')}
                  <select
                    name="fabrication"
                    value={form.fabrication}
                    onChange={handleChange}
                    className="mt-2 w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  >
                    <option value="400nm">400nm</option>
                    <option value="300nm">300nm</option>
                    <option value="250nm">250nm</option>
                    <option value="200nm">200nm</option>
                    <option value="<200nm">&lt; 200nm</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-gray-300">
                  {L('packageLabel')}
                  <select
                    name="packageType"
                    value={form.packageType}
                    onChange={handleChange}
                    className="mt-2 w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  >
                    <option value="QFN">QFN</option>
                    <option value="BGA">BGA</option>
                    <option value="SOP">SOP</option>
                    <option value="TQFP">TQFP</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
              </div>

              <label className="text-sm font-medium text-gray-300">
                {L('chipSizeLabel')}
                <input
                  name="chipSize"
                  value={form.chipSize}
                  onChange={handleChange}
                  placeholder={L('chipSizePlaceholder')}
                  className="mt-2 w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  required
                />
              </label>

              <label className="text-sm font-medium text-gray-300">
                {L('shippingLabel')}
                <textarea
                  name="shipping"
                  value={form.shipping}
                  onChange={handleChange}
                  placeholder={L('shippingPlaceholder')}
                  rows={4}
                  className="mt-2 w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 resize-none"
                  required
                />
              </label>

              {/* Order Tier */}
              <div className="bg-gray-900/30 border border-gray-700 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-200 mb-3">{L('orderTitle')}</h3>
                <div className="space-y-2">
                  {orderOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-3 text-sm text-gray-200"
                    >
                      <input
                        type="radio"
                        name="orderTier"
                        value={option.value}
                        checked={form.orderTier === option.value}
                        onChange={handleChange}
                        className="h-4 w-4 text-cyan-400 accent-cyan-400"
                      />
                      <span>
                        {option.label}
                        {option.price ? <span className="text-xs text-gray-400"> ({option.price})</span> : null}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-xs text-gray-400">
                  {L('orderBulkDisclaimer')}{' '}
                  <a
                    href="mailto:ferryfernando2205@gmail.com"
                    className="text-cyan-300 underline"
                  >
                    ferryfernando2205@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* File Upload + Submit */}
            <div className="space-y-6">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`relative cursor-pointer rounded-2xl border-2 ${dragClassName} p-10 text-center transition-all duration-300`}
              >
                <FiUploadCloud className="text-5xl text-cyan-400 mx-auto mb-4" />
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-white">{L('uploadTitle')}</p>
                  <p className="text-sm text-gray-400">{L('uploadInstructions')}</p>
                  <p className="text-xs text-gray-500">{L('uploadNote')}</p>
                </div>

                <input
                  type="file"
                  accept=".xlash,application/*"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileSelect(e.target.files[0]);
                    }
                  }}
                />

                {file && (
                  <div className="mt-6 rounded-xl bg-gray-900/60 border border-gray-700 p-4 text-left">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-white">{file.name}</p>
                        <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFile(null)}
                        className="px-3 py-2 bg-gray-800/70 hover:bg-gray-800 rounded-lg text-xs text-gray-200"
                      >
                        {L('fileRemove')}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-4 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold rounded-full hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full" />
                    </motion.div>
                    {L('submitting')}
                  </>
                ) : (
                  <>
                    <FiPackage className="text-lg" />
                    {L('submitButton')}
                  </>
                )}
              </motion.button>

              <div className="text-xs text-gray-400">
                {L('consent')}
              </div>
            </div>
          </form>

          <AnimatePresence>
            {toast && (
              <Toast
                message={toast.message}
                type={toast.type}
                onClose={() => setToast(null)}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export default ChipOrderForm;
