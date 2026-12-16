import { useState } from 'react';
import './portfolio.css';
import { Intro }       from './Intro';
import { Header }      from './Header';
import { Hero }        from './Hero';
import { Works }       from './Works';
import { Marquee }     from './Marquee';
import { Skills }      from './Skills';
import { Career }      from './Career';
import { Contact }     from './Contact';
import { AppleMenu }   from './AppleMenu';
import { useLanguage } from '../context/LanguageContext';

export function Portfolio() {
  const { language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio">
      <Intro />
      <Header onMenuOpen={() => setMenuOpen(true)} />
      <AppleMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <Works />
        <Marquee lang={language} />
        <Skills />
        <Marquee
          lang={language}
          textEs="VER PROYECTOS — RODRIGO PUERTA — OPEN TO WORK — SOFTWARE DEVELOPER — "
          textEn="VIEW PROJECTS — RODRIGO PUERTA — OPEN TO WORK — SOFTWARE DEVELOPER — "
        />
        <Career />
        <Contact />
      </main>
    </div>
  );
}
