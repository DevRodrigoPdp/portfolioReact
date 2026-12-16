import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.16, 1, 0.3, 1];

export function About() {
  const { t, language } = useLanguage();

  const label   = language === 'es' ? 'Sobre mí'  : 'About';
  const heading = language === 'es' ? 'Construyo con criterio,\nenvío con velocidad.' : 'Build with craft,\nship with speed.';

  return (
    <section className="p-about">
      <m.div
        className="p-about-img"
        initial={{ opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease }}
      >
        <img src="/about.jpg" alt="Rodrigo Puerta" />
      </m.div>

      <m.div
        className="p-about-body"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease, delay: 0.2 }}
      >
        <span className="p-about-label">{label}</span>
        <h2 className="p-about-heading">
          {heading.split('\n').map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
        </h2>
        <p className="p-about-text">{t('aboutText')}</p>
      </m.div>
    </section>
  );
}
