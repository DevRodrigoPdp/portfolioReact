import { m, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { publishedProjects } from '../data/data';
import { CONTACT } from '../data/contact';
import { NAV_SCROLL_EVENT } from './Header';


const NAV = [
  { href: '#works',   labelEs: 'Proyectos',    labelEn: 'Projects' },
  { href: '#stack',   labelEs: 'STACK',         labelEn: 'STACK' },
  { href: '#career',  labelEs: 'Trayectoria',   labelEn: 'Career' },
  { href: '#contact', labelEs: 'Contacto',      labelEn: 'Contact' },
];

export function AppleMenu({ open, onClose }) {
  const { language } = useLanguage();

  const handleNav = (href) => {
    onClose();
    setTimeout(() => {
      window.dispatchEvent(new Event(NAV_SCROLL_EVENT));
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="a-menu"
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          exit={{ x: '-100%' }}
          transition={{ duration: 0.35, ease: 'linear' }}
        >
          {/* Nav links */}
          <nav className="a-menu-nav">
            {NAV.map((item) => (
              <button
                key={item.href}
                className="a-menu-link"
                onClick={() => handleNav(item.href)}
              >
                {language === 'es' ? item.labelEs : item.labelEn}
              </button>
            ))}
          </nav>

          {/* Projects */}
          <div className="a-menu-projects">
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
          </div>

          {/* Footer */}
          <div className="a-menu-foot">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <div className="a-menu-socials">
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
