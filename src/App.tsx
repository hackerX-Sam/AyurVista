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
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 overflow-x-hidden relative">
      <FloatingHearts />

      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-200/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-200/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-pink-200/5 rounded-full filter blur-3xl animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }}></div>
      </div>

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
