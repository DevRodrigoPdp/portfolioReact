const DEFAULT_ES = 'DISPONIBLE — RODRIGO PUERTA — SOFTWARE DEVELOPER — MADRID — IA × VELOCIDAD — ';
const DEFAULT_EN = 'AVAILABLE — RODRIGO PUERTA — SOFTWARE DEVELOPER — MADRID — AI × SPEED — ';

export function Marquee({ textEs = DEFAULT_ES, textEn = DEFAULT_EN, lang = 'es' }) {
  const text = lang === 'es' ? textEs : textEn;
  const content = text.repeat(6);

  return (
    <div className="p-marquee" aria-hidden="true">
      <div className="p-marquee-track">
        <span>{content}</span>
        <span>{content}</span>
      </div>
    </div>
  );
}
