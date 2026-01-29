import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 300);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      <div className="absolute inset-0 bg-gradient-radial from-pink-200/30 via-transparent to-transparent animate-pulse-slow"></div>

      <div className={`text-center z-10 max-w-4xl transition-all duration-1500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="mb-8 flex justify-center">
          <Heart className="w-20 h-20 text-pink-400 fill-pink-300 animate-heartbeat" />
        </div>

        <h1 className="text-6xl md:text-8xl font-serif text-pink-600 mb-6 tracking-wide">
          Four Years
        </h1>

        <p className="text-2xl md:text-4xl text-purple-600 font-light mb-8 italic">
          of love, laughter & endless memories
        </p>

        <div className="h-1 w-32 bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 mx-auto mb-8 rounded-full"></div>

        <p className="text-xl md:text-2xl text-gray-700 font-light">
          To my dearest <span className="text-pink-500 font-semibold">Shunu</span>,
        </p>

        <p className="text-lg md:text-xl text-gray-600 mt-4 leading-relaxed max-w-2xl mx-auto">
          Four years ago, our journey began. Every moment with you has been a beautiful chapter in our story.
        </p>

        <div className="mt-12 animate-bounce-slow">
          <div className="text-pink-400 text-3xl">↓</div>
        </div>
      </div>
    </section>
  );
}
