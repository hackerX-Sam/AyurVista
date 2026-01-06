import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function CakeSection() {
  const [isBlown, setIsBlown] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleBlowCandles = () => {
    setIsBlown(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-lavender-50 to-purple-50 py-20 px-6 relative overflow-hidden">
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            >
              {['🎉', '🎊', '✨', '💖', '🌟'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-12 animate-fade-in">
          Make a Wish! 🎂
        </h2>

        <div className="relative inline-block mb-12">
          <div className="text-9xl animate-bounce-slow">
            🎂
          </div>

          {!isBlown && (
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="relative"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  <div className="w-1 h-8 bg-gradient-to-t from-yellow-400 to-orange-400 rounded-full" />
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-yellow-400 rounded-full animate-flicker shadow-lg shadow-yellow-400/50" />
                </div>
              ))}
            </div>
          )}

          {isBlown && (
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
              <Sparkles className="w-16 h-16 text-pink-500 animate-ping" />
            </div>
          )}
        </div>

        {!isBlown ? (
          <button
            onClick={handleBlowCandles}
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-12 py-4 rounded-full text-xl font-semibold hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-pink-500/50"
          >
            Blow the Candles ✨
          </button>
        ) : (
          <div className="animate-fade-in">
            <p className="text-3xl font-serif text-gray-700 mb-4">
              May all your wishes come true! 🌟
            </p>
            <div className="flex justify-center gap-4 text-4xl">
              🎈 🎁 🎊 🎉 🎈
            </div>
          </div>
        )}

        <div className="mt-16 flex justify-center gap-6 text-7xl animate-float">
          🎈 🎀 🎈
        </div>
      </div>
    </section>
  );
}
