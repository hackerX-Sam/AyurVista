import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const quotes = [
  "Every birthday is a gift...",
  "Today celebrates someone truly special...",
  "A day as beautiful as your smile...",
  "Making memories that shine forever..."
];

export default function IntroSection() {
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-pink-100 via-lavender-50 to-peach-100 flex items-center justify-center">
      <div className="text-center px-6">
        <div className="relative inline-block mb-8">
          <Sparkles className="w-16 h-16 text-pink-400 animate-pulse" />
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-200 rounded-full animate-ping opacity-75" />
          <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-pink-300 rounded-full animate-ping opacity-75" style={{ animationDelay: '0.5s' }} />
        </div>

        <p className="text-2xl md:text-4xl font-serif text-gray-700 animate-fade-in italic">
          {quotes[currentQuote]}
        </p>

        <div className="mt-12 flex justify-center gap-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-pink-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
