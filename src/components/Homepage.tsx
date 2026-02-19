import { Sprout, Leaf, Heart, BookOpen } from 'lucide-react';

interface HomepageProps {
  onExplore: () => void;
}

export default function Homepage({ onExplore }: HomepageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Sprout className="w-16 h-16 text-green-600" />
          </div>
          <h1 className="text-5xl font-bold text-green-800 mb-4">
            AyurVista
          </h1>
          <p className="text-xl text-green-700 mb-2">
            Virtual Botanical Ecosystem
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the ancient wisdom of Ayurveda through interactive botanical learning
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
            Welcome to AyurVista
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            AyurVista is your gateway to discovering the profound healing power of medicinal plants
            used in Ayurveda, the ancient Indian system of medicine. For thousands of years, these
            plants have been revered for their ability to restore balance, promote wellness, and
            nurture the connection between humans and nature.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            Our virtual botanical ecosystem allows you to explore detailed information about each
            plant, including their scientific classification, medicinal properties, traditional uses,
            and natural habitats. Whether you're a student, practitioner, or simply curious about
            holistic wellness, AyurVista provides an engaging and educational journey through the
            world of Ayurvedic botanicals.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="flex flex-col items-center text-center p-6 bg-green-50 rounded-xl">
              <Leaf className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Rich Database
              </h3>
              <p className="text-gray-600">
                Comprehensive information on traditional Ayurvedic medicinal plants
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-green-50 rounded-xl">
              <Heart className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Healing Properties
              </h3>
              <p className="text-gray-600">
                Learn about medicinal uses and health benefits of each plant
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-green-50 rounded-xl">
              <BookOpen className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Educational
              </h3>
              <p className="text-gray-600">
                Interactive learning experience with detailed plant profiles
              </p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={onExplore}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-10 py-4 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
            >
              Start Exploring Plants
            </button>
          </div>
        </div>

        <footer className="text-center text-gray-600 text-sm">
          <p>
            AyurVista - Connecting Ancient Wisdom with Modern Learning
          </p>
        </footer>
      </div>
    </div>
  );
}
