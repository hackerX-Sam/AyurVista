import { Heart, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ClosingMessage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('closing-message');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="closing-message" className="py-20 px-6 bg-gradient-to-b from-transparent via-pink-50/50 to-white relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-300/20 rounded-full filter blur-3xl animate-float-gentle"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-300/20 rounded-full filter blur-3xl animate-float-gentle" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className={`mb-12 flex justify-center gap-6 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Sparkles className="w-10 h-10 text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
          <div className="relative">
            <Heart className="w-12 h-12 text-pink-500 fill-pink-400 animate-heartbeat animate-glow-pulse" />
          </div>
          <Sparkles className="w-10 h-10 text-purple-400 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }} />
        </div>

        <h2 className={`text-5xl md:text-6xl font-serif bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-6 transition-all duration-1000 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          Happy 4th Anniversary
        </h2>

        <p className={`text-3xl text-pink-500 font-light italic mb-12 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          My beloved Shunu
        </p>

        <div className={`relative transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 rounded-3xl opacity-10 blur-xl"></div>

          <div className="relative bg-white/70 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-pink-200/40">
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
              Four years of us, and my heart still skips a beat every time I see you.
            </p>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Thank you for being my partner, my best friend, and my everything.
              Here's to forever and always, together.
            </p>
          </div>
        </div>

        <div className={`mt-12 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="relative inline-block">
            <div className="absolute -inset-2 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 rounded-full opacity-30 blur-lg animate-glow-pulse"></div>
            <div className="relative bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl shadow-pink-400/50">
              I love you more than yesterday, less than tomorrow
            </div>
          </div>
        </div>

        <div className={`mt-16 flex justify-center gap-3 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          {[...Array(7)].map((_, i) => (
            <div key={i} className="relative">
              <Heart
                className="w-4 h-4 text-pink-400 fill-pink-300 animate-heartbeat"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
              <div className="absolute inset-0 bg-pink-400/20 rounded-full filter blur-sm -z-10"></div>
            </div>
          ))}
        </div>

        <p className={`mt-12 text-sm text-gray-500 italic transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          Made with endless love, just for you
        </p>
      </div>
    </section>
  );
}
