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
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/2 w-96 h-96 bg-pink-300/20 rounded-full filter blur-3xl transform -translate-x-1/2 animate-float-rotate"></div>
        <div className="absolute -bottom-40 left-1/2 w-96 h-96 bg-purple-300/20 rounded-full filter blur-3xl transform -translate-x-1/2 animate-float-gentle" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 rounded-3xl opacity-20 blur-xl animate-glow-pulse"></div>

          <div className="bg-gradient-to-br from-white/90 via-pink-50/80 to-purple-50/80 backdrop-blur-xl rounded-3xl p-12 shadow-2xl relative overflow-hidden border border-pink-200/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200/40 rounded-full filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-200/40 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

            <div className="relative z-10">
              <div className="flex justify-center mb-8 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-400/0 via-pink-400/40 to-pink-400/0 filter blur-2xl rounded-full"></div>
                <Heart className="w-16 h-16 text-pink-400 fill-pink-300 animate-heartbeat animate-glow-pulse relative" />
              </div>

              <h2 className="text-4xl md:text-5xl font-serif text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-8">
                A Message from My Heart
              </h2>

              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 text-lg md:text-xl leading-relaxed text-center font-light">
                  {displayedText}
                  <span className="inline-block w-0.5 h-6 bg-pink-400 animate-blink ml-1"></span>
                </p>
              </div>

              <div className="mt-12 text-center">
                <div className="inline-block relative">
                  <p className="text-2xl text-pink-500 font-serif italic">Forever yours,</p>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent animate-glow-border"></div>
                </div>

                <div className="mt-8 flex justify-center gap-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="relative">
                      <Heart
                        className="w-6 h-6 text-pink-400 fill-pink-300 animate-heartbeat"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                      <div className="absolute inset-0 bg-pink-400/20 rounded-full filter blur-sm -z-10"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
