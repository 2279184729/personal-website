// Icon names are used as string references, resolved at render time

export interface Project {
  id: string;
  title: string;
  description: string;
  descriptionZh: string;
  tags: string[];
  image?: string;
  link?: string;
  github?: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'languages';
}

export interface Experience {
  id: string;
  role: string;
  roleZh: string;
  company: string;
  period: string;
  description: string;
  descriptionZh: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: 'ai-testing',
    title: 'AI 自动化测试方案',
    description: 'Based on Alibaba Cloud DashScope Qwen-VL, two sets of automated testing tools — regression testing with Midscene.js + Playwright, and exploratory testing with Browser Use.',
    descriptionZh: '基于阿里云百炼 DashScope Qwen-VL 的两套自动化测试工具 — Midscene.js + Playwright 回归测试，Browser Use 探索性测试。',
    tags: ['TypeScript', 'Python', 'Playwright', 'AI/VL', 'Qwen-VL'],
    github: 'https://github.com',
  },
  {
    id: 'personal-website',
    title: 'Personal Portfolio',
    description: 'A stunning personal website with glassmorphism design, Three.js 3D background, bilingual support, and smooth animations.',
    descriptionZh: '玻璃拟态风格个人网站，Three.js 3D 背景、中英双语、流畅动画特效。',
    tags: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
    link: 'https://vercel.com',
  },
  {
    id: 'project-3',
    title: 'Project Three',
    description: 'A full-stack web application with real-time features, user authentication, and a clean API design.',
    descriptionZh: '全栈 Web 应用，实时功能、用户认证、简洁的 API 设计。',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'WebSocket'],
    github: 'https://github.com',
  },
  {
    id: 'project-4',
    title: 'Project Four',
    description: 'Open source CLI tool for developer productivity, with plugin system and cross-platform support.',
    descriptionZh: '开源 CLI 开发者工具，插件系统、跨平台支持。',
    tags: ['Rust', 'CLI', 'Open Source'],
    github: 'https://github.com',
  },
];

export const skills: Skill[] = [
  { name: 'React', icon: 'Code2', level: 92, category: 'frontend' },
  { name: 'TypeScript', icon: 'Terminal', level: 88, category: 'languages' },
  { name: 'Next.js', icon: 'Globe', level: 85, category: 'frontend' },
  { name: 'Vue.js', icon: 'Layers', level: 78, category: 'frontend' },
  { name: 'Tailwind CSS', icon: 'Palette', level: 90, category: 'frontend' },
  { name: 'Node.js', icon: 'Server', level: 85, category: 'backend' },
  { name: 'Python', icon: 'Terminal', level: 80, category: 'languages' },
  { name: 'PostgreSQL', icon: 'Database', level: 75, category: 'backend' },
  { name: 'Rust', icon: 'Cpu', level: 60, category: 'languages' },
  { name: 'Docker', icon: 'Server', level: 72, category: 'tools' },
  { name: 'Git', icon: 'GitBranch', level: 90, category: 'tools' },
  { name: 'Figma', icon: 'PenTool', level: 68, category: 'tools' },
];

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Senior Frontend Developer',
    roleZh: '高级前端开发工程师',
    company: 'Tech Company A',
    period: '2023 - Present',
    description: 'Led the frontend architecture redesign, improving performance by 40%. Built design system used across 3 product teams.',
    descriptionZh: '主导前端架构重构，性能提升 40%。构建设计系统，被 3 个产品团队采用。',
    tags: ['React', 'TypeScript', 'Design System', 'Performance'],
  },
  {
    id: 'exp-2',
    role: 'Full-Stack Developer',
    roleZh: '全栈开发工程师',
    company: 'Startup B',
    period: '2021 - 2023',
    description: 'Built core product features from 0 to 1. Designed RESTful APIs and implemented real-time collaboration features.',
    descriptionZh: '从 0 到 1 构建核心产品功能。设计 RESTful API，实现实时协作功能。',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'WebSocket'],
  },
  {
    id: 'exp-3',
    role: 'Junior Developer',
    roleZh: '初级开发工程师',
    company: 'Company C',
    period: '2019 - 2021',
    description: 'Developed and maintained internal tools. Introduced automated testing practices that reduced bug rate by 30%.',
    descriptionZh: '开发和维护内部工具。引入自动化测试实践，减少 30% 线上缺陷。',
    tags: ['Vue.js', 'Python', 'Testing', 'CI/CD'],
  },
];

export const socialLinks = {
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  email: 'hello@example.com',
};

export const navItems = [
  { key: 'home', href: '#hero' },
  { key: 'about', href: '#about' },
  { key: 'skills', href: '#skills' },
  { key: 'projects', href: '#projects' },
  { key: 'experience', href: '#experience' },
  { key: 'contact', href: '#contact' },
];