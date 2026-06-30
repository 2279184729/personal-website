import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Code2, Globe, Server, Database, Palette, GitBranch, PenTool, Terminal, Layers, Cpu } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import { skills, type Skill } from '../../data/portfolio';

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  Code2, Globe, Server, Database, Palette, GitBranch, PenTool, Terminal, Layers, Cpu,
};

const categories = [
  { key: 'frontend', label: 'skills.frontend' },
  { key: 'backend', label: 'skills.backend' },
  { key: 'languages', label: 'skills.languages' },
  { key: 'tools', label: 'skills.tools' },
] as const;

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const Icon = iconMap[skill.icon] || Code2;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="text-accent-purple group-hover:text-accent-cyan transition-colors">
            <Icon size={18} />
          </div>
          <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">{skill.name}</span>
        </div>
        <span className="text-xs text-text-muted">{skill.level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan"
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="py-24 relative">
      <div className="section-container">
        <SectionTitle title={t('skills.title')} />

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {categories.map((cat) => {
            const catSkills = skills.filter((s) => s.category === cat.key);
            return (
              <div key={cat.key} className="glass-card p-6">
                <h3 className="font-heading text-lg font-semibold text-text-primary mb-6">
                  {t(cat.label)}
                </h3>
                <div className="space-y-4">
                  {catSkills.map((skill, i) => (
                    <SkillBar key={skill.name} skill={skill} index={i} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}