import { useState } from 'react';
import './portfolio.css';
import { Header }      from './Header';
import { Hero }        from './Hero';
import { Works }       from './Works';
import { Skills }      from './Skills';
import { Career }      from './Career';
import { Contact }     from './Contact';
import { AppleMenu }   from './AppleMenu';

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio">
      <Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((o) => !o)} />
      <AppleMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <Works />
        <Skills />
        <Career />
        <Contact />
      </main>
    </div>
  );
}
