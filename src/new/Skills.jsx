import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import {
  SiReact, SiAngular, SiNextdotjs, SiTypescript, SiTailwindcss, SiKotlin,
  SiVite, SiVercel, SiSupabase, SiGithub,
  SiSpringboot, SiSpring, SiSpringsecurity, SiHibernate, SiPostgresql,
  SiAnthropic,
} from 'react-icons/si';
import { HiMiniSparkles } from 'react-icons/hi2';

const ease = [0.16, 1, 0.3, 1];

const COLS = [
  {
    id: 'frontend',
    titleEs: 'Frontend',
    titleEn: 'Frontend',
    items: [
      { label: 'React',            icon: SiReact },
      { label: 'Angular',          icon: SiAngular },
      { label: 'Next.js',          icon: SiNextdotjs },
      { label: 'TypeScript',       icon: SiTypescript },
      { label: 'CSS · Tailwind',   icon: SiTailwindcss },
      { label: 'Kotlin · Android', icon: SiKotlin },
    ],
  },
  {
    id: 'backend',
    titleEs: 'Backend',
    titleEn: 'Backend',
    items: [
      { label: 'Spring Boot',        icon: SiSpringboot },
      { label: 'Spring AI',          icon: SiSpring },
      { label: 'Spring Security',    icon: SiSpringsecurity },
      { label: 'Hibernate · JPA',    icon: SiHibernate },
      { label: 'PostgreSQL · MySQL', icon: SiPostgresql },
    ],
  },
  {
    id: 'deploy',
    titleEs: 'Build & Deploy',
    titleEn: 'Build & Deploy',
    items: [
      { label: 'Vite · Webpack',      icon: SiVite },
      { label: 'Vercel · Netlify',    icon: SiVercel },
      { label: 'Supabase · Firebase', icon: SiSupabase },
      { label: 'Git · GitHub',        icon: SiGithub },
    ],
  },
  {
    id: 'ai',
    titleEs: 'IA & Workflow',
    titleEn: 'AI & Workflow',
    items: [
      { label: 'Claude · GPT',  icon: SiAnthropic },
      { label: 'Cursor · Kiro', icon: HiMiniSparkles },
      { label: 'Claude Code',   icon: SiAnthropic },
      { label: 'MCP',           icon: HiMiniSparkles },
    ],
  },
];

export function Skills() {
  const { language } = useLanguage();

  return (
    <section className="p-section" id="stack">
      <div className="p-section-top">
        <div className="p-overflow-wrap">
          <span className="p-display">Stack</span>
        </div>
      </div>

      <div className="p-skills-grid">
        {COLS.map((col, i) => {
          const title = language === 'es' ? col.titleEs : col.titleEn;
          return (
            <m.div
              key={col.id}
              className="p-skills-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
            >
              <span className="p-skills-col-title">{title}</span>
              <ul>
                {col.items.map(({ label, icon: Icon }) => (
                  <li key={label}>
                    <Icon className="p-skills-icon" aria-hidden="true" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          );
        })}
      </div>
    </section>
  );
}
