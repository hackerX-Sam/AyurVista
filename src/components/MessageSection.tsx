import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';

const fullMessage = `My Dearest Shunu,

Four years ago, our paths crossed and my life changed forever. Every moment with you has been a gift, every laugh we've shared a treasure, and every challenge we've overcome together has only made us stronger.

You are my best friend, my confidant, my greatest adventure, and my home. Your smile brightens my darkest days, your kindness inspires me to be better, and your love fills my heart with endless joy.

Thank you for being you—for your patience, your understanding, your incredible heart, and for choosing to walk this journey with me every single day.

Here's to the memories we've made, the dreams we're building, and the beautiful future that awaits us.

I love you more than words could ever express.

Forever yours,
Always and forever ❤️`;

export default function MessageSection() {
  const [displayedText, setDisplayedText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      let index = 0;
      const interval = setInterval(() => {
        if (index <= fullMessage.length) {
          setDisplayedText(fullMessage.slice(0, index));
          index++;
        } else {
          clearInterval(interval);
        }
      }, 20);

      return () => clearInterval(interval);
    }
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-20 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <Heart className="w-16 h-16 mx-auto text-pink-400 mb-6 animate-pulse" fill="currentColor" />
        <h2 className="text-4xl md:text-5xl font-bold text-purple-600 mb-4">
          A Message from My Heart
        </h2>
      </div>

      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-pink-100">
        <div className="prose prose-lg max-w-none">
          <p className="whitespace-pre-wrap text-gray-700 leading-relaxed text-lg">
            {displayedText}
            <span className="inline-block w-0.5 h-6 bg-pink-400 ml-1 animate-blink"></span>
          </p>
        </div>
      </div>
    </section>
  );
}
