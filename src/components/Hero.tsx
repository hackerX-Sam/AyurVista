import { Heart, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    setTimeout(() => setVisible(true), 300);

    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-radial from-pink-200/30 via-transparent to-transparent animate-pulse-slow"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-300/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDuration: '8s', animationDelay: '1s' }}></div>
      </div>

      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 bg-pink-400 rounded-full animate-particle-rise"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            opacity: 0.6,
            animationDelay: `${particle.id * 0.3}s`,
          }}
        ></div>
      ))}

      <div className={`text-center z-10 max-w-4xl transition-all duration-1500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="mb-8 flex justify-center relative">
          <Heart className="w-20 h-20 text-pink-400 fill-pink-300 animate-heartbeat animate-glow-pulse" />
          <Sparkles className="absolute w-8 h-8 text-purple-400 -top-2 -right-2 animate-spin" style={{ animationDuration: '4s' }} />
          <Sparkles className="absolute w-8 h-8 text-pink-300 -bottom-2 -left-2 animate-spin" style={{ animationDuration: '5s' }} />
        </div>

        <div className="relative mb-6">
          <h1 className="text-6xl md:text-8xl font-serif bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-wide">
            Four Years
          </h1>
          <div className="absolute -inset-2 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 opacity-20 blur-lg rounded-full -z-10"></div>
        </div>

        <p className="text-2xl md:text-4xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-light mb-8 italic">
          of love, laughter & endless memories
        </p>

        <div className="h-1 w-32 bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 mx-auto mb-8 rounded-full animate-glow-border shadow-lg shadow-pink-300/50"></div>

        <p className="text-xl md:text-2xl text-gray-700 font-light">
          To my dearest <span className="text-pink-500 font-semibold animate-shimmer">Shunu</span>,
        </p>

        <p className="text-lg md:text-xl text-gray-600 mt-4 leading-relaxed max-w-2xl mx-auto">
          Four years ago, our journey began. Every moment with you has been a beautiful chapter in our story.
        </p>

        <div className="mt-12 flex justify-center">
          <div className="animate-bounce-slow">
            <div className="text-pink-400 text-3xl drop-shadow-lg">↓</div>
          </div>
        </div>
      </div>
    </section>
  );
}
