import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../data/contact';

const ease = [0.16, 1, 0.3, 1];

export function Contact() {
  const { t, language } = useLanguage();

  const title1 = language === 'es' ? '¿Construimos' : "Let's craft";
  const title2 = language === 'es' ? 'algo juntos?' : 'something?';

  return (
    <section className="p-section p-contact" id="contact">
      <div className="p-section-top" style={{ marginBottom: '3rem' }}>
        <div className="p-overflow-wrap">
          <span className="p-display">Contacto</span>
        </div>
      </div>

      <m.h2
        className="p-contact-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease }}
      >
        {title1}<br />{title2}
      </m.h2>

      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease, delay: 0.15 }}
      >
        <a className="p-contact-email" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
      </m.div>

      <m.nav
        className="p-contact-links"
        aria-label={t('contactLinks')}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease, delay: 0.3 }}
      >
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href={CONTACT.github}   target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </m.nav>

      <div className="p-footer">
        <span>Rodrigo Puerta — Portfolio 2026</span>
        <span>{t('location')}</span>
      </div>
    </section>
  );
}
