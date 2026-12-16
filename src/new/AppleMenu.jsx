import { m, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { publishedProjects } from '../data/data';
import { CONTACT } from '../data/contact';

const ease = [0.16, 1, 0.3, 1];

const NAV = [
  { href: '#works',   labelEs: 'Proyectos',    labelEn: 'Projects' },
  { href: '#stack',   labelEs: 'Stack',         labelEn: 'Stack' },
  { href: '#career',  labelEs: 'Trayectoria',   labelEn: 'Career' },
  { href: '#contact', labelEs: 'Contacto',      labelEn: 'Contact' },
];

export function AppleMenu({ open, onClose }) {
  const { language, toggleLanguage } = useLanguage();

  const handleNav = (href) => {
    onClose();
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="a-menu"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.38, ease }}
        >
          {/* Top bar */}
          <div className="a-menu-bar">
            <span className="a-menu-logo">Rodrigo Puerta</span>
            <div className="a-menu-bar-right">
              <button
                className="a-menu-lang"
                onClick={toggleLanguage}
              >
                {language === 'es' ? 'EN' : 'ES'}
              </button>
              <button
                className="a-menu-close"
                onClick={onClose}
                aria-label="Cerrar menú"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <line x1="2" y1="2" x2="16" y2="16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  <line x1="16" y1="2" x2="2" y2="16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Nav links */}
          <nav className="a-menu-nav">
            {NAV.map((item, i) => (
              <m.button
                key={item.href}
                className="a-menu-link"
                onClick={() => handleNav(item.href)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.05 + i * 0.06 }}
              >
                {language === 'es' ? item.labelEs : item.labelEn}
              </m.button>
            ))}
          </nav>

          {/* Projects */}
          <m.div
            className="a-menu-projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="a-menu-section-label">
              {language === 'es' ? 'Proyectos' : 'Projects'}
            </span>
            <div className="a-menu-proj-grid">
              {publishedProjects.map((p) => {
                const href = p.demo ?? p.repo;
                return (
                  <a
                    key={p.slug}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="a-menu-proj"
                    onClick={onClose}
                  >
                    <img src={p.cover} alt={p.title} />
                    <span>{p.title}</span>
                  </a>
                );
              })}
            </div>
          </m.div>

          {/* Footer */}
          <m.div
            className="a-menu-foot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <div className="a-menu-socials">
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
