import { Heart, Star } from 'lucide-react';

export default function EndingSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-peach-100 py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-pink-300 fill-pink-300 animate-float-up opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-10%',
              width: `${20 + Math.random() * 20}px`,
              height: `${20 + Math.random() * 20}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          />
        ))}
        {[...Array(15)].map((_, i) => (
          <Star
            key={i}
            className="absolute text-yellow-300 fill-yellow-300 animate-float-up opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-10%',
              width: `${15 + Math.random() * 15}px`,
              height: `${15 + Math.random() * 15}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-8 animate-fade-in">
          <div className="text-7xl mb-4">✨💖✨</div>
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-8">
            Forever Wishing You...
          </h2>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-pink-200 mb-12 animate-fade-in-up">
          <p className="text-2xl md:text-3xl text-gray-700 font-serif leading-relaxed mb-6">
            A life filled with endless laughter,
          </p>
          <p className="text-2xl md:text-3xl text-gray-700 font-serif leading-relaxed mb-6">
            Moments that take your breath away,
          </p>
          <p className="text-2xl md:text-3xl text-gray-700 font-serif leading-relaxed mb-6">
            Dreams that come true one by one,
          </p>
          <p className="text-2xl md:text-3xl text-gray-700 font-serif leading-relaxed mb-6">
            And happiness that never fades.
          </p>
          <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mt-8">
            Keep shining, beautiful soul! 🌟
          </p>
        </div>

        <div className="animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <p className="text-xl md:text-2xl text-gray-600 font-serif italic mb-4">
            Happy Birthday, Manvi! 💕
          </p>
          <p className="text-lg text-gray-500">
            You deserve all the magic in the world ✨
          </p>
        </div>

        <div className="mt-16 flex justify-center gap-6 text-5xl animate-bounce-slow">
          🦋 🌸 🦋 🌸 🦋
        </div>
      </div>
    </section>
  );
}
