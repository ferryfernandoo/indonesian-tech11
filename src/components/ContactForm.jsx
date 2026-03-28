import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiMail, FiCheck, FiAlertCircle, FiX, FiSend } from 'react-icons/fi';

// Initialize EmailJS (ganti YOUR_PUBLIC_KEY dengan public key Anda dari EmailJS)
emailjs.init('YOUR_PUBLIC_KEY');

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

function ContactForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await emailjs.send(
        'YOUR_SERVICE_ID', // Ganti dengan service ID Anda
        'YOUR_TEMPLATE_ID', // Ganti dengan template ID Anda
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'your-email@example.com', // Ganti dengan email tujuan Anda
        }
      );

      if (response.status === 200) {
        setToastMessage({
          message: '✨ Pesan terkirim! Terima kasih telah menghubungi kami.',
          type: 'success',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        setTimeout(() => {
          setToastMessage(null);
          if (onSuccess) onSuccess();
        }, 2000);
      }
    } catch (error) {
      console.error('Email error:', error);
      setToastMessage({
        message: '❌ Gagal mengirim pesan. Silakan coba lagi.',
        type: 'error',
      });
      
      setTimeout(() => setToastMessage(null), 4000);
    } finally {
      setIsLoading(false);
    }
  };

  const inputClasses = `w-full px-5 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-300`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="relative">
        {/* Background glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-2xl blur-2xl" />
        
        <form onSubmit={handleSubmit} className="relative bg-gray-900/80 backdrop-blur-md p-8 rounded-2xl border border-cyan-500/30 shadow-2xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-8 flex items-center gap-3"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <FiMail className="text-3xl text-cyan-400" />
            </motion.div>
            <div>
              <h3 className="text-2xl font-bold text-white">Hubungi Kami</h3>
              <p className="text-gray-400 text-sm">Kirim pesan langsung ke tim kami</p>
            </div>
          </motion.div>

          {/* Form Fields */}
          <div className="space-y-5">
            {/* Name Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Nama Anda</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap Anda"
                required
                className={inputClasses}
              />
            </motion.div>

            {/* Email Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Anda</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@example.com"
                required
                className={inputClasses}
              />
            </motion.div>

            {/* Subject Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Subjek</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Apa yang ingin Anda diskusikan?"
                required
                className={inputClasses}
              />
            </motion.div>

            {/* Message Textarea */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Pesan</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tulis pesan Anda di sini..."
                required
                rows="5"
                className={`${inputClasses} resize-none`}
              />
            </motion.div>
          </div>

          {/* Submit Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full" />
                </motion.div>
                Mengirim...
              </>
            ) : (
              <>
                <FiSend className="text-lg" />
                Kirim Pesan
              </>
            )}
          </motion.button>

          {/* Info text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-gray-500 text-sm mt-6"
          >
            Kami akan merespon pesan Anda dalam waktu 24 jam
          </motion.p>
        </form>
      </div>

      {/* Toast notification */}
      <AnimatePresence>
        {toastMessage && (
          <Toast
            message={toastMessage.message}
            type={toastMessage.type}
            onClose={() => setToastMessage(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default ContactForm;
