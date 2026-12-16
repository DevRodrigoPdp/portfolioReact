import { useState, useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { publishedProjects } from '../data/data';

const ease = [0.16, 1, 0.3, 1];
const FALL_ROTATIONS = [-14, 9, -7, 12];

function ProjectCard({ project, t, index }) {
  const [falling, setFalling] = useState(false);
  const rot = FALL_ROTATIONS[index % FALL_ROTATIONS.length];

  const handleClick = (e) => {
    e.preventDefault();
    if (falling) return;
    setFalling(true);
    setTimeout(() => {
      window.open(project.demo ?? project.repo, '_blank', 'noopener,noreferrer');
    }, 480);
  };

  return (
    <m.a
      href={project.demo ?? project.repo}
      className="p-mcard"
      onClick={handleClick}
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: -24 }}
      animate={falling
        ? { y: 760, rotate: rot, opacity: 0, scale: 0.95 }
        : { opacity: 1, y: 0 }}
      transition={falling
        ? { duration: 0.52, ease: [0.4, 0, 1, 1] }
        : { duration: 0.5, ease, delay: 0.08 + index * 0.07 }}
    >
      <div className="p-mcard-img">
        <img src={project.cover} alt={project.title} />
      </div>
      <div className="p-mcard-info">
        <span className="p-mcard-title">{project.title}</span>
        <span className="p-mcard-meta">{t(project.typeKey)} · {project.year}</span>
      </div>
    </m.a>
  );
}

export function ProjectMenu() {
  const [open, setOpen] = useState(false);
  const { t, language } = useLanguage();

  const label = language === 'es' ? 'Proyectos' : 'Projects';
  const closeLabel = language === 'es' ? 'Cerrar' : 'Close';

  return (
    <>
      <button
        className="p-menu-fab"
        onClick={() => setOpen(true)}
        aria-label={label}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor"/>
          <rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor"/>
          <rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor"/>
          <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/>
        </svg>
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              className="p-menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
            />

            <m.aside
              className="p-menu-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.48, ease }}
              aria-label={label}
            >
              <div className="p-menu-top">
                <span className="p-menu-heading">{label}</span>
                <button
                  className="p-menu-close"
                  onClick={() => setOpen(false)}
                  aria-label={closeLabel}
                >
                  ✕
                </button>
              </div>

              <div className="p-menu-cards">
                {publishedProjects.map((p, i) => (
                  <ProjectCard key={p.slug} project={p} t={t} index={i} />
                ))}
              </div>
            </m.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
