import { useEffect, useRef, useState } from 'react';
import { m, useScroll, useMotionValueEvent } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const THRESHOLD = 12;
/** Disparado al navegar a una sección: el header no debe ocultarse por ese scroll. */
export const NAV_SCROLL_EVENT = 'portfolio:navscroll';

export function Header({ menuOpen, onMenuToggle }) {
  const { language, toggleLanguage, t } = useLanguage();
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  // Ref, not a local variable: a plain `let` reset to 0 on every re-render,
  // so each hide/show toggle compared against 0 and the header could bounce.
  const anchor = useRef(0);
  // While navigating to a section, scroll events come from the jump, not the user.
  const navLock = useRef(null);

  const lockForNav = () => {
    setHidden(false);
    clearTimeout(navLock.current);
    navLock.current = setTimeout(() => { navLock.current = null; }, 300);
  };

  // Scroll to the section without writing "#section" into the URL.
  const handleNavClick = (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lockForNav();
    target.scrollIntoView(); // smooth via CSS scroll-behavior (respects reduced motion)
  };

  useEffect(() => {
    window.addEventListener(NAV_SCROLL_EVENT, lockForNav);
    return () => {
      window.removeEventListener(NAV_SCROLL_EVENT, lockForNav);
      clearTimeout(navLock.current);
    };
  }, []);

  useMotionValueEvent(scrollY, 'change', (y) => {
    if (navLock.current) {
      // Extend the lock until the (smooth) scroll settles.
      lockForNav();
      anchor.current = y;
      return;
    }

    // Ignore iOS rubber-band overscroll (negative / past-the-end values).
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (y < 0 || y > max) return;

    if (y <= 100) {
      setHidden(false);
      anchor.current = y;
      return;
    }

    const delta = y - anchor.current;
    if (delta > THRESHOLD) {
      setHidden(true);
      anchor.current = y;
    } else if (delta < -THRESHOLD) {
      setHidden(false);
      anchor.current = y;
    } else if ((hidden && delta > 0) || (!hidden && delta < 0)) {
      // Keep anchor at the extreme of the current direction.
      anchor.current = y;
    }
  });

  return (
    <m.header
      className="p-header"
      animate={{ y: hidden && !menuOpen ? '-120%' : '0%' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <button
        className={`p-header-burger${menuOpen ? ' is-open' : ''}`}
        onClick={onMenuToggle}
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
      >
        <span /><span /><span />
      </button>
      <nav className="p-header-nav" aria-label="Navegación principal" onClick={handleNavClick}>
        <a href="#works">{t('selectedWorks')}</a>
        <a href="#stack">STACK</a>
        <a href="#contact">{t('contact')}</a>
      </nav>
      <div className="p-header-actions">
        <button onClick={toggleLanguage} className="p-header-lang">
          {language === 'es' ? 'EN' : 'ES'}
        </button>
      </div>
    </m.header>
  );
}
