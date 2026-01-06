import { Heart, Sparkles, Star, Smile } from 'lucide-react';

const reasons = [
  {
    icon: Heart,
    text: "Your kindness makes the world brighter",
    color: "text-pink-500"
  },
  {
    icon: Sparkles,
    text: "Your smile is pure magic",
    color: "text-purple-500"
  },
  {
    icon: Star,
    text: "You shine in everything you do",
    color: "text-yellow-500"
  },
  {
    icon: Smile,
    text: "Your laughter is contagious joy",
    color: "text-pink-400"
  }
];

export default function WhySpecialSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-lavender-50 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-16 animate-fade-in">
          Why You're So Special
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up border border-pink-100"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-start gap-4">
                <div className={`${reason.color} bg-pink-50 p-3 rounded-full`}>
                  <reason.icon className="w-8 h-8" />
                </div>
                <p className="text-xl text-gray-700 font-serif pt-2">
                  {reason.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-2xl text-gray-600 font-serif italic animate-fade-in">
            And a thousand more reasons that make you unforgettable 💫
          </p>
        </div>
      </div>
    </section>
  );
}
