import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';

import { LanguageProvider } from './context/LanguageContext';
import { Portfolio } from './new/Portfolio';

import './index.css';

if (window.location.pathname !== '/') {
  window.history.replaceState(null, '', '/' + window.location.hash);
}

function App() {
  return (
    <LanguageProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Portfolio />
        </MotionConfig>
      </LazyMotion>
    </LanguageProvider>
  );
}

export default App;
