import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { publishedProjects } from '../data/data';
import { useIsMobile } from './useIsMobile';

const ease = [0.16, 1, 0.3, 1];

function ProjectSpread({ project, index, t, language, isMobile }) {
  const href = project.demo ?? project.repo;
  const reverse = index % 2 !== 0;
  const cta = language === 'es' ? 'Ver proyecto' : 'View project';

  const imgVariants = isMobile
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8, ease } } }
    : { hidden: { opacity: 0, scale: 1.07 }, visible: { opacity: 1, scale: 1, transition: { duration: 1.4, ease } } };

  return (
    <m.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-spread${reverse ? ' p-spread--rev' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <m.div className="p-spread-img" variants={imgVariants}>
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          decoding="async"
          width="800"
          height="600"
        />
      </m.div>

      <div className="p-spread-body">
        <m.h2
          className="p-spread-title"
          variants={{
            hidden: { opacity: 0, y: isMobile ? 16 : 36 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.15 } },
          }}
        >
          {project.title}
        </m.h2>

        <m.div
          className="p-spread-meta"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.6, delay: 0.3 } },
          }}
        >
          <span>{t(project.typeKey)}</span>
          <span className="p-spread-stack">{project.stackLabel}</span>
          <span>{project.year}</span>
        </m.div>

        <m.span
          className="p-spread-cta"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.5, delay: 0.45 } },
          }}
        >
          {cta}
          <span className="p-spread-arrow" aria-hidden="true">↗</span>
        </m.span>
      </div>
    </m.a>
  );
}

export function Works() {
  const { t, language } = useLanguage();
  const isMobile = useIsMobile();

  return (
    <section className="p-works-section" id="works">
      <div className="p-section-top">
        <div className="p-overflow-wrap">
          <span className="p-display">Works</span>
        </div>
      </div>

      {publishedProjects.map((p, i) => (
        <ProjectSpread key={p.slug} project={p} index={i} t={t} language={language} isMobile={isMobile} />
      ))}
    </section>
  );
}
