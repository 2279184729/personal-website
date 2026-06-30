import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import { experiences } from '../../data/portfolio';

export default function Experience() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';

  return (
    <section id="experience" className="py-24 relative">
      <div className="section-container">
        <SectionTitle title={t('experience.title')} />

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-purple via-accent-cyan to-transparent md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative flex items-start mb-12 last:mb-0 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 w-[38px] h-[38px] -translate-x-1/2 rounded-full bg-bg-primary border-2 border-accent-purple flex items-center justify-center z-10">
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan" />
              </div>

              {/* Spacer */}
              <div className="hidden md:block w-1/2" />

              {/* Content */}
              <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="glass-card p-5">
                  <div className="flex items-center gap-2 text-accent-cyan mb-2">
                    <Calendar size={14} />
                    <span className="text-xs font-medium">{exp.period}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-text-primary mb-1">
                    {isZh ? exp.roleZh : exp.role}
                  </h3>
                  <div className="flex items-center gap-1.5 text-text-muted mb-3">
                    <Briefcase size={14} />
                    <span className="text-sm">{exp.company}</span>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed mb-3">
                    {isZh ? exp.descriptionZh : exp.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs rounded-full bg-white/5 text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}