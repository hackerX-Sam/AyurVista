import { useState } from 'react';
import { Gift, Heart, Sparkles } from 'lucide-react';

export default function SurpriseButton() {
  const [clicked, setClicked] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [confetti, setConfetti] = useState<{ id: number; x: number; y: number; color: string; rotation: number }[]>([]);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (clicked) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    setClicked(true);

    const newHearts = Array.from({ length: 30 }, (_, i) => ({
      id: Date.now() + i,
      x: centerX,
      y: centerY,
    }));

    const newConfetti = Array.from({ length: 80 }, (_, i) => ({
      id: Date.now() + i + 1000,
      x: centerX,
      y: centerY,
      color: ['#f9a8d4', '#c084fc', '#fda4af', '#e9d5ff', '#fb7185', '#d946ef'][Math.floor(Math.random() * 6)],
      rotation: Math.random() * 360,
    }));

    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: Date.now() + i + 2000,
      x: centerX,
      y: centerY,
      color: ['rgba(244, 114, 182, 0.8)', 'rgba(192, 132, 252, 0.8)', 'rgba(236, 72, 153, 0.8)'][Math.floor(Math.random() * 3)],
    }));

    setHearts(newHearts);
    setConfetti(newConfetti);
    setParticles(newParticles);

    setTimeout(() => {
      setHearts([]);
      setConfetti([]);
      setParticles([]);
      setClicked(false);
    }, 3500);
  };

  return (
    <section className="py-20 px-6 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-300/20 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDuration: '5s' }}></div>
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <div className="relative inline-block">
          <div className="absolute -inset-4 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 rounded-full opacity-0 blur-xl group-hover:opacity-20 transition-opacity duration-300"></div>

          <button
            onClick={handleClick}
            disabled={clicked}
            className={`group relative px-12 py-6 text-xl font-semibold text-white rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-2xl disabled:scale-100 disabled:shadow-xl ${
              clicked
                ? 'bg-gradient-to-r from-pink-400 to-purple-400 animate-pulse shadow-2xl shadow-pink-400/50'
                : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 shadow-lg hover:shadow-2xl hover:shadow-pink-400/50'
            }`}
          >
            <span className="flex items-center gap-3">
              <Gift className="w-6 h-6 group-hover:animate-bounce" />
              Click for a surprise, Shunu
              <Gift className="w-6 h-6 group-hover:animate-bounce" />
            </span>
          </button>

          {hearts.map((heart) => (
            <Heart
              key={heart.id}
              className="fixed w-8 h-8 text-pink-500 fill-pink-400 animate-explode-heart pointer-events-none z-50 drop-shadow-lg"
              style={{
                left: heart.x,
                top: heart.y,
                animationDelay: `${Math.random() * 0.2}s`,
              }}
            />
          ))}

          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="fixed w-3 h-3 animate-explode-confetti pointer-events-none z-50 rounded-full"
              style={{
                left: piece.x,
                top: piece.y,
                backgroundColor: piece.color,
                transform: `rotate(${piece.rotation}deg)`,
                animationDelay: `${Math.random() * 0.15}s`,
                boxShadow: `0 0 8px ${piece.color}`,
              }}
            />
          ))}

          {particles.map((particle) => (
            <Sparkles
              key={particle.id}
              className="fixed w-4 h-4 animate-particle-rise pointer-events-none z-50"
              style={{
                left: particle.x,
                top: particle.y,
                color: particle.color,
                animationDelay: `${Math.random() * 0.2}s`,
              }}
            />
          ))}
        </div>

        {clicked && (
          <div className="mt-8 animate-fade-in">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/0 via-pink-400/30 to-pink-400/0 filter blur-xl rounded-lg"></div>
              <div className="relative bg-white/50 backdrop-blur-sm rounded-lg p-6 border border-pink-200/50">
                <p className="text-2xl md:text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-serif italic mb-4">
                  You make every day feel like magic
                </p>
                <p className="text-lg text-pink-500 font-light">
                  Just like these hearts, my love for you multiplies every single day
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
