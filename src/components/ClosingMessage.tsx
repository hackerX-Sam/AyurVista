import { Heart, Sparkles } from 'lucide-react';

export default function ClosingMessage() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-transparent to-pink-100">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 flex justify-center gap-4">
          <Sparkles className="w-10 h-10 text-purple-400 animate-pulse" />
          <Heart className="w-12 h-12 text-pink-500 fill-pink-400 animate-heartbeat" />
          <Sparkles className="w-10 h-10 text-purple-400 animate-pulse" />
        </div>

        <h2 className="text-5xl md:text-6xl font-serif text-purple-600 mb-6">
          Happy 4th Anniversary
        </h2>

        <p className="text-3xl text-pink-500 font-light italic mb-8">
          My beloved Shunu
        </p>

        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-10 shadow-xl mb-8">
          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
            Four years of us, and my heart still skips a beat every time I see you.
          </p>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Thank you for being my partner, my best friend, and my everything.
            Here's to forever and always, together.
          </p>
        </div>

        <div className="inline-block bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg">
          I love you more than yesterday, less than tomorrow
        </div>

        <div className="mt-12 flex justify-center gap-2">
          {[...Array(7)].map((_, i) => (
            <Heart
              key={i}
              className="w-4 h-4 text-pink-400 fill-pink-300 animate-heartbeat"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>

        <p className="mt-12 text-sm text-gray-500 italic">
          Made with endless love, just for you
        </p>
      </div>
    </section>
  );
}
