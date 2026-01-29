import { Heart, Sparkles } from 'lucide-react';

export default function ClosingSection() {
  return (
    <section className="py-20 px-6 text-center bg-gradient-to-b from-transparent via-pink-50 to-purple-100">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex justify-center gap-4">
          <Heart className="w-12 h-12 text-pink-400 animate-pulse" fill="currentColor" />
          <Sparkles className="w-12 h-12 text-purple-400 animate-pulse" />
          <Heart className="w-12 h-12 text-pink-400 animate-pulse" fill="currentColor" />
        </div>

        <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-6">
          Happy 4th Anniversary
        </h2>

        <p className="text-2xl md:text-3xl text-purple-600 font-light mb-8">
          My Beloved Shunu
        </p>

        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl mb-12">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
            Four years ago, you walked into my life and changed everything.
            Today, I celebrate not just the time we've spent together, but the
            person you've helped me become and the love that continues to grow
            stronger each day.
          </p>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Thank you for being my partner, my love, my everything.
            Here's to forever with you. ❤️
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full shadow-lg">
          <Heart className="w-5 h-5" fill="currentColor" />
          <span className="font-medium">Forever Yours</span>
          <Heart className="w-5 h-5" fill="currentColor" />
        </div>

        <p className="mt-12 text-gray-500 text-sm">
          Made with endless love for Shunu 💕
        </p>
      </div>
    </section>
  );
}
