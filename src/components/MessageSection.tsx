export default function MessageSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-lavender-50 via-pink-50 to-peach-50 py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-pink-200 hover:shadow-pink-200/50 transition-all duration-500 hover:scale-105">
          <div className="text-center mb-8">
            <span className="text-6xl">💝</span>
          </div>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-serif space-y-6 text-center">
            <span className="block animate-fade-in-up">
              Dear Manvi, on this beautiful day, I want you to know just how incredibly special you are.
              Your smile lights up every room you walk into, and your kindness touches everyone around you.
            </span>

            <span className="block animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              You bring so much joy, warmth, and magic into this world. The way you care for others,
              the way you laugh, the way you make everything better just by being yourself — it's truly extraordinary.
            </span>

            <span className="block animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              Today isn't just about celebrating another year. It's about celebrating YOU —
              your beautiful heart, your amazing spirit, and all the wonderful moments you create.
            </span>

            <span className="block animate-fade-in-up font-semibold text-pink-600" style={{ animationDelay: '0.9s' }}>
              May this year bring you endless happiness, countless reasons to smile,
              and all the love your heart can hold. You deserve nothing but the very best! 💕
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
