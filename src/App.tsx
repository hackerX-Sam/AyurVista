import { useEffect, useState } from 'react';
import IntroSection from './components/IntroSection';
import HeroSection from './components/HeroSection';
import MessageSection from './components/MessageSection';
import WhySpecialSection from './components/WhySpecialSection';
import QuotesSection from './components/QuotesSection';
import CakeSection from './components/CakeSection';
import EndingSection from './components/EndingSection';
import FloatingParticles from './components/FloatingParticles';
import MusicPlayer from './components/MusicPlayer';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      <FloatingParticles />
      <MusicPlayer />

      {showIntro && <IntroSection />}

      <div className={`transition-opacity duration-1000 ${showIntro ? 'opacity-0' : 'opacity-100'}`}>
        <HeroSection />
        <MessageSection />
        <WhySpecialSection />
        <QuotesSection />
        <CakeSection />
        <EndingSection />
      </div>
    </div>
  );
}

export default App;
