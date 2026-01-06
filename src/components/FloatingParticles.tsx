import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  type: string;
  left: number;
  delay: number;
  duration: number;
}

export default function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const particleTypes = ['✨', '💖', '🌟', '💫', '🦋', '🌸'];
    const newParticles: Particle[] = [];

    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        type: particleTypes[Math.floor(Math.random() * particleTypes.length)],
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 6,
      });
    }

    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute text-2xl animate-float-up opacity-40"
          style={{
            left: `${particle.left}%`,
            bottom: '-10%',
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        >
          {particle.type}
        </div>
      ))}
    </div>
  );
}
