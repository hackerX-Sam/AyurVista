import { useEffect, useState } from 'react';
import { Heart, Sparkles, Sun, Star } from 'lucide-react';

const timelineEvents = [
  {
    icon: Heart,
    title: 'The Day We Met',
    date: 'Four Years Ago',
    description: 'The moment that changed everything. When our eyes first met, I knew something magical had begun.',
    color: 'pink',
  },
  {
    icon: Sparkles,
    title: 'First Adventures',
    date: 'Year One',
    description: 'Discovering the world together, one adventure at a time. Every moment felt like a dream.',
    color: 'purple',
  },
  {
    icon: Sun,
    title: 'Growing Together',
    date: 'Year Two',
    description: 'Through ups and downs, we learned to support each other and grow stronger together.',
    color: 'pink',
  },
  {
    icon: Star,
    title: 'Forever & Always',
    date: 'Today',
    description: 'Four years of love, and this is just the beginning of our beautiful forever.',
    color: 'purple',
  },
];

export default function Timeline() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(timelineEvents.length).fill(false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setTimeout(() => {
              setVisibleItems((prev) => {
                const newVisible = [...prev];
                newVisible[index] = true;
                return newVisible;
              });
            }, index * 300);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll('.timeline-item').forEach((item) => {
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-transparent via-white/30 to-transparent relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-pink-200/15 rounded-full filter blur-3xl animate-float-gentle"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-200/15 rounded-full filter blur-3xl animate-float-gentle" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Our Love Story
          </h2>
          <p className="text-lg text-gray-600 italic">The journey of us, beautifully unfolding</p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-pink-300 via-purple-300 to-pink-300 shadow-lg shadow-pink-300/50"></div>

          {timelineEvents.map((event, index) => {
            const Icon = event.icon;
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                data-index={index}
                className={`timeline-item relative mb-16 transition-all duration-700 ${
                  visibleItems[index] ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className={`flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-full md:w-5/12 ${isLeft ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                    <div
                      className={`bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-pink-200/50 shadow-2xl transform transition-all duration-700 hover:shadow-2xl hover:shadow-pink-300/50 hover:scale-105 ${
                        visibleItems[index]
                          ? 'translate-x-0'
                          : isLeft
                          ? '-translate-x-10'
                          : 'translate-x-10'
                      }`}
                    >
                      <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'md:justify-end' : ''}`}>
                        <Icon className={`w-6 h-6 text-${event.color}-500 animate-glow-pulse`} />
                        <h3 className="text-2xl font-semibold bg-gradient-to-r from-gray-800 to-gray-700 bg-clip-text text-transparent">{event.title}</h3>
                      </div>
                      <p className={`text-sm text-${event.color}-600 font-medium mb-3`}>{event.date}</p>
                      <p className="text-gray-600 leading-relaxed">{event.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center shadow-xl z-10 animate-glow-pulse">
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="hidden md:block w-5/12"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
