import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { JOBS, STUDIES } from '../data/career';

const ease = [0.16, 1, 0.3, 1];

export function Career() {
  const { t, language } = useLanguage();

  const expLabel  = language === 'es' ? 'Experiencia' : 'Experience';
  const eduLabel  = language === 'es' ? 'Formación'   : 'Education';
  const titleText = language === 'es' ? 'Trayectoria' : 'Career';

  return (
    <section className="p-section" id="career">
      <div className="p-section-top">
        <div className="p-overflow-wrap">
          <span className="p-display">{titleText}</span>
        </div>
      </div>

      <div className="p-career-grid">
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
        >
          <h3>{expLabel}</h3>
          <div className="p-career-entries">
            {JOBS.map((job, i) => {
              const year  = job.yearsKey ? `${job.years} / ${t(job.yearsKey)}` : job.years;
              const role  = job.roleKey ? t(job.roleKey) : job.role;
              const place = t(job.placeKey);
              const desc  = job.descKey ? t(job.descKey) : null;

              return (
                <div key={i} className="p-career-entry">
                  <span className="p-career-year">{year}</span>
                  <div>
                    <div className="p-career-role">{place}</div>
                    <div className="p-career-place">{role}</div>
                    {desc && <p className="p-career-desc">{desc}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
        >
          <h3>{eduLabel}</h3>
          <div className="p-career-entries">
            {STUDIES.map((s, i) => (
              <div key={i} className="p-career-entry">
                <span className="p-career-year">{t(s.titleKey)}</span>
                <div>
                  <div className="p-career-role">{t(s.placeKey)}</div>
                  <div className="p-career-place">{s.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
