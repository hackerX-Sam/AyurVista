import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface FloatingHeart {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  colorClass: string;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    const colors = [
      'text-pink-400',
      'text-purple-400',
      'text-pink-300',
      'text-rose-300',
    ];

    const newHearts: FloatingHeart[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 18 + Math.random() * 15,
      size: 16 + Math.random() * 28,
      colorClass: colors[Math.floor(Math.random() * colors.length)],
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`absolute animate-float-up ${heart.colorClass}`}
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            bottom: '-50px',
            opacity: Math.random() * 0.2 + 0.08,
            filter: `drop-shadow(0 0 ${Math.random() * 8}px rgba(244, 114, 182, 0.3))`,
          }}
        >
          <Heart
            className={`fill-current ${heart.colorClass}`}
            style={{ width: heart.size, height: heart.size }}
          />
        </div>
      ))}
    </div>
  );
}
