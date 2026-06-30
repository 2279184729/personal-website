import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const isZh = i18n.language === 'zh';

  const toggle = () => {
    i18n.changeLanguage(isZh ? 'en' : 'zh');
  };

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full glass text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
      aria-label="Toggle language"
    >
      <Globe size={16} />
      <span>{isZh ? 'EN' : '中文'}</span>
    </motion.button>
  );
}