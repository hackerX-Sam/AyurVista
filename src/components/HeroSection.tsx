import { Heart, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-peach-50 relative overflow-hidden">
      <div className="absolute top-20 left-10 animate-float">
        <Heart className="w-8 h-8 text-pink-400 fill-pink-400" />
      </div>
      <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '1s' }}>
        <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
      </div>
      <div className="absolute bottom-32 left-20 animate-float" style={{ animationDelay: '2s' }}>
        <Heart className="w-6 h-6 text-purple-400 fill-purple-400" />
      </div>
      <div className="absolute bottom-20 right-32 animate-float" style={{ animationDelay: '0.5s' }}>
        <Star className="w-8 h-8 text-pink-400 fill-pink-400" />
      </div>

      <div className="text-center px-6 z-10">
        <div className="relative inline-block">
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient mb-4">
            Happy Birthday
          </h1>
          <div className="absolute -top-6 -right-6 animate-spin-slow">
            <Star className="w-12 h-12 text-yellow-300 fill-yellow-300" />
          </div>
        </div>

        <h2 className="text-7xl md:text-9xl font-bold text-transparent bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text animate-gradient mt-4 mb-6 drop-shadow-lg">
          Manvi
        </h2>

        <div className="flex items-center justify-center gap-4 text-5xl animate-bounce-slow">
          <span>💖</span>
          <span>✨</span>
          <span>🎉</span>
        </div>

        <p className="mt-8 text-xl md:text-2xl text-gray-600 font-serif italic animate-fade-in-up">
          Today the world celebrates someone extraordinarily special
        </p>
      </div>
    </section>
  );
}
