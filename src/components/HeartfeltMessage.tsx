import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

const message = `My dearest Shunu, four years ago, you walked into my life and changed everything. Every day with you has been a gift, filled with love, laughter, and countless beautiful moments. You've been my strength in difficult times, my joy in happy moments, and my constant companion through it all. Thank you for being you, for loving me, for believing in us. Here's to many more years of adventures, dreams, and love. You are my forever. I love you more than words can express.`;

export default function HeartfeltMessage() {
  const [displayedText, setDisplayedText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('heartfelt-message');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= message.length) {
        setDisplayedText(message.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section id="heartfelt-message" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200 rounded-full filter blur-3xl opacity-30 animate-pulse-slow"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-200 rounded-full filter blur-3xl opacity-30 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

          <div className="relative z-10">
            <div className="flex justify-center mb-8">
              <Heart className="w-16 h-16 text-pink-400 fill-pink-300 animate-heartbeat" />
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-center text-purple-600 mb-8">
              A Message from My Heart
            </h2>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed text-center font-light">
                {displayedText}
                <span className="inline-block w-0.5 h-6 bg-pink-400 animate-blink ml-1"></span>
              </p>
            </div>

            <div className="mt-12 text-center">
              <p className="text-2xl text-pink-500 font-serif italic">Forever yours,</p>
              <div className="mt-4 flex justify-center gap-2">
                <Heart className="w-6 h-6 text-pink-400 fill-pink-300" />
                <Heart className="w-6 h-6 text-purple-400 fill-purple-300" />
                <Heart className="w-6 h-6 text-pink-400 fill-pink-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
