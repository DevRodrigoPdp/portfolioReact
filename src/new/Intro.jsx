import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';

const ease = [0.76, 0, 0.24, 1];

export function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <m.div
          className="p-intro"
          key="intro"
          initial={{ y: '0%' }}
          exit={{ y: '-101%' }}
          transition={{ duration: 0.95, ease }}
        >
          <m.span
            className="p-intro-mark"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            Rodrigo Puerta
          </m.span>
        </m.div>
      )}
    </AnimatePresence>
  );
}
