import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Code2, Heart } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

export default function About() {
  const { t } = useTranslation();

  const highlights = [
    { icon: MapPin, label: t('about.location') },
    { icon: Briefcase, label: t('about.status') },
    { icon: Code2, label: '5+ Years Exp' },
    { icon: Heart, label: 'Open Source' },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="section-container">
        <SectionTitle title={t('about.title')} />

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-1 rounded-2xl overflow-hidden">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-cyan/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan p-[2px]">
                    <div className="w-full h-full rounded-full bg-bg-primary flex items-center justify-center">
                      <span className="font-heading text-4xl font-bold gradient-text">Z</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-text-secondary text-lg leading-relaxed mb-8">
              {t('about.content')}
            </p>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="glass-card p-4 flex items-center gap-3"
                >
                  <item.icon size={20} className="text-accent-purple" />
                  <span className="text-sm font-medium text-text-secondary">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}