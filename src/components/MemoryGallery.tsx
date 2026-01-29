import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';

const memories = [
  {
    url: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Our first adventure together',
  },
  {
    url: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Sunset walks & endless talks',
  },
  {
    url: 'https://images.pexels.com/photos/1004014/pexels-photo-1004014.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Dancing under the stars',
  },
  {
    url: 'https://images.pexels.com/photos/2111997/pexels-photo-2111997.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Coffee dates & sweet moments',
  },
  {
    url: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Exploring the world together',
  },
  {
    url: 'https://images.pexels.com/photos/1028807/pexels-photo-1028807.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Laughter that never ends',
  },
];

export default function MemoryGallery() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(memories.length).fill(false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setTimeout(() => {
              setVisibleCards((prev) => {
                const newVisible = [...prev];
                newVisible[index] = true;
                return newVisible;
              });
            }, index * 150);
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.memory-card').forEach((card) => {
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 px-6 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-20 w-64 h-64 bg-pink-200/20 rounded-full filter blur-3xl animate-float-gentle"></div>
        <div className="absolute bottom-10 left-20 w-64 h-64 bg-purple-200/20 rounded-full filter blur-3xl animate-float-gentle" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Camera className="w-12 h-12 text-pink-400 animate-glow-pulse" />
          </div>
          <h2 className="text-5xl font-serif bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Our Beautiful Memories
          </h2>
          <p className="text-lg text-gray-600 italic">Moments frozen in time, forever in my heart</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {memories.map((memory, index) => (
            <div
              key={index}
              data-index={index}
              className={`memory-card group relative overflow-hidden rounded-3xl transition-all duration-700 transform ${
                visibleCards[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

              <div className="relative aspect-square overflow-hidden bg-white rounded-3xl shadow-xl">
                <img
                  src={memory.url}
                  alt={memory.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/0 via-transparent to-pink-500/0 group-hover:from-pink-500/10 group-hover:to-purple-500/10 transition-all duration-300"></div>
              </div>

              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-pink-900/90 via-purple-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                <p className="text-white text-lg font-light transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {memory.caption}
                </p>
              </div>

              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-full p-3 shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                <Camera className="w-5 h-5 text-pink-500" />
              </div>

              <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-gradient-to-br from-pink-300 to-purple-300 opacity-0 group-hover:opacity-40 transition-opacity duration-300 filter blur-2xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
