import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../data/contact';

const ease = [0.16, 1, 0.3, 1];

const CODE_LINES = [
  { type: 'comment', text: '// software-developer.ts' },
  { type: 'blank' },
  { type: 'keyword', text: 'interface', rest: ' Developer {' },
  { type: 'prop', text: '  role',    value: "'Software Developer'" },
  { type: 'prop', text: '  web',     value: "['Angular', 'React', 'Next.js']" },
  { type: 'prop', text: '  backend', value: "['Spring Boot', 'Spring AI']" },
  { type: 'prop', text: '  mobile',  value: "['Kotlin', 'Android']" },
  { type: 'prop', text: '  ai',      value: "['Claude', 'Cursor', 'Kiro']" },
  { type: 'prop', text: '  location',value: "'Madrid, ES'" },
  { type: 'close', text: '}' },
];

function CodeLine({ line }) {
  if (line.type === 'blank')   return <div className="p-code-blank" />;
  if (line.type === 'comment') return (
    <div className="p-code-line"><span className="p-code-comment">{line.text}</span></div>
  );
  if (line.type === 'keyword') return (
    <div className="p-code-line">
      <span className="p-code-keyword">{line.text}</span>
      <span className="p-code-plain">{line.rest}</span>
    </div>
  );
  if (line.type === 'prop') return (
    <div className="p-code-line">
      <span className="p-code-prop">{line.text}</span>
      <span className="p-code-plain">: </span>
      <span className="p-code-value">{line.value}</span>
      <span className="p-code-plain">;</span>
    </div>
  );
  return (
    <div className="p-code-line"><span className="p-code-plain">{line.text}</span></div>
  );
}

function CodePanel() {
  return (
    <m.div
      className="p-hero-right"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease, delay: 0 }}
      aria-hidden="true"
    >
      <div className="p-code-chrome">
        <div className="p-code-dots">
          <span className="p-code-dot p-code-dot--red" />
          <span className="p-code-dot p-code-dot--yellow" />
          <span className="p-code-dot p-code-dot--green" />
        </div>
        <span className="p-code-tab">software-developer.ts</span>
      </div>

      <div className="p-code-body">
        <div className="p-code-gutter" aria-hidden="true">
          {CODE_LINES.map((_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <pre className="p-hero-code">
          {CODE_LINES.map((line, i) => (
            <CodeLine key={i} line={line} />
          ))}
        </pre>
      </div>
    </m.div>
  );
}

export function Hero() {
  const { t, language } = useLanguage();

  const role = language === 'es'
    ? 'Web · Android · IA'
    : 'Web · Android · AI';

  return (
    <section className="p-hero" aria-label="Introducción">
      <m.div
        className="p-hero-left"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}
      >
        <div className="p-hero-name">
          <m.span
            initial={{ y: 56, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.2 }}
          >
            Rodrigo
          </m.span>
          <m.span
            initial={{ y: 56, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.32 }}
          >
            Puerta
          </m.span>
          <m.span
            initial={{ y: 56, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.44 }}
          >
            Del Pozo
          </m.span>
        </div>

        <m.div
          className="p-hero-foot"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.7 }}
        >
          <div className="p-hero-role">
            <span className="p-hero-role-main">Software Developer</span>
            <span className="p-hero-role-sub">{role}</span>
          </div>

          <div className="p-hero-meta">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <span>
              <span className="p-dot" aria-hidden="true" />
              {t('available')}
            </span>
            <span>{t('location')}</span>
          </div>
        </m.div>
      </m.div>

      <CodePanel />
    </section>
  );
}
