const quotes = [
  {
    text: "A birthday is just the first day of another 365-day journey around the sun. Enjoy the trip!",
    author: "Unknown"
  },
  {
    text: "Count your life by smiles, not tears. Count your age by friends, not years.",
    author: "John Lennon"
  },
  {
    text: "Today you are you! That is truer than true! There is no one alive who is you-er than you!",
    author: "Dr. Seuss"
  },
  {
    text: "The more you praise and celebrate your life, the more there is in life to celebrate.",
    author: "Oprah Winfrey"
  }
];

export default function QuotesSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-peach-50 via-pink-50 to-purple-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-16 animate-fade-in">
          Beautiful Thoughts for You
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className="relative group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-300 to-purple-300 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-pink-100 animate-fade-in-up">
                <div className="text-5xl mb-4 opacity-20">❝</div>
                <p className="text-lg text-gray-700 font-serif italic leading-relaxed mb-4">
                  {quote.text}
                </p>
                <p className="text-right text-pink-600 font-semibold">
                  — {quote.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
