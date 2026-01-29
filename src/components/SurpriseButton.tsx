import { useState } from 'react';
import { Gift, Heart } from 'lucide-react';

export default function SurpriseButton() {
  const [clicked, setClicked] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [confetti, setConfetti] = useState<{ id: number; x: number; y: number; color: string; rotation: number }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (clicked) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    setClicked(true);

    const newHearts = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      x: centerX,
      y: centerY,
    }));

    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: Date.now() + i + 1000,
      x: centerX,
      y: centerY,
      color: ['#f9a8d4', '#c084fc', '#fda4af', '#e9d5ff'][Math.floor(Math.random() * 4)],
      rotation: Math.random() * 360,
    }));

    setHearts(newHearts);
    setConfetti(newConfetti);

    setTimeout(() => {
      setHearts([]);
      setConfetti([]);
      setClicked(false);
    }, 3000);
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <div className="relative inline-block">
          <button
            onClick={handleClick}
            disabled={clicked}
            className={`group relative px-12 py-6 text-xl font-semibold text-white rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-2xl disabled:scale-100 ${
              clicked
                ? 'bg-gradient-to-r from-pink-400 to-purple-400 animate-pulse'
                : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600'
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
              className="fixed w-8 h-8 text-pink-500 fill-pink-400 animate-explode-heart pointer-events-none z-50"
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
              className="fixed w-3 h-3 animate-explode-confetti pointer-events-none z-50"
              style={{
                left: piece.x,
                top: piece.y,
                backgroundColor: piece.color,
                transform: `rotate(${piece.rotation}deg)`,
                animationDelay: `${Math.random() * 0.1}s`,
              }}
            />
          ))}
        </div>

        {clicked && (
          <div className="mt-8 animate-fade-in">
            <p className="text-2xl md:text-3xl text-purple-600 font-serif italic mb-4">
              You make every day feel like magic
            </p>
            <p className="text-lg text-pink-500 font-light">
              Just like these hearts, my love for you multiplies every single day
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
