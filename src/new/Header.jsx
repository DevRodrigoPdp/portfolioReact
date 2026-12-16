import { useState } from 'react';
import { m, useScroll, useMotionValueEvent } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export function Header({ onMenuOpen }) {
  const { language, toggleLanguage, t } = useLanguage();
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  let prev = 0;

  useMotionValueEvent(scrollY, 'change', (y) => {
    if (y > prev + 10 && y > 100) setHidden(true);
    else if (y < prev - 10) setHidden(false);
    prev = y;
  });

  return (
    <m.header
      className="p-header"
      animate={{ y: hidden ? '-120%' : '0%' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <span className="p-header-logo">Rodrigo Puerta</span>
      <nav className="p-header-nav" aria-label="Navegación principal">
        <a href="#works">{t('selectedWorks')}</a>
        <a href="#stack">Stack</a>
        <a href="#contact">{t('contact')}</a>
        <button onClick={toggleLanguage} className="p-header-lang">
          {language === 'es' ? 'EN' : 'ES'}
        </button>
        <button
          className="p-header-burger"
          onClick={onMenuOpen}
          aria-label="Menú"
        >
          <span /><span /><span />
        </button>
      </nav>
    </m.header>
  );
}
