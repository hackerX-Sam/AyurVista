import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import MemoryGallery from './components/MemoryGallery';
import Timeline from './components/Timeline';
import HeartfeltMessage from './components/HeartfeltMessage';
import SurpriseButton from './components/SurpriseButton';
import FloatingHearts from './components/FloatingHearts';
import ClosingMessage from './components/ClosingMessage';

function App() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 100);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 overflow-x-hidden">
      <FloatingHearts />

      <div className={`transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        <Hero />
        <MemoryGallery />
        <Timeline />
        <HeartfeltMessage />
        <SurpriseButton />
        <ClosingMessage />
      </div>
    </div>
  );
}

export default App;
