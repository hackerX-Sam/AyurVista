import { ArrowLeft, Heart, MapPin, Leaf } from 'lucide-react';
import { MedicinalPlant } from '../lib/supabase';

interface PlantDetailProps {
  plant: MedicinalPlant;
  onBack: () => void;
}

export default function PlantDetail({ plant, onBack }: PlantDetailProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={onBack}
          className="flex items-center text-green-700 hover:text-green-800 font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Plant List
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-2/5">
              <img
                src={plant.image_url}
                alt={plant.name}
                className="w-full h-full object-cover min-h-[400px]"
              />
            </div>

            <div className="md:w-3/5 p-8">
              <div className="mb-6">
                <span className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-4 py-1 rounded-full mb-4">
                  {plant.category}
                </span>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  {plant.name}
                </h1>
                <p className="text-green-600 italic text-xl">
                  {plant.scientific_name}
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center mb-3">
                    <Leaf className="w-6 h-6 text-green-600 mr-2" />
                    <h2 className="text-2xl font-semibold text-gray-800">
                      Description
                    </h2>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {plant.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-3">
                    <Heart className="w-6 h-6 text-green-600 mr-2" />
                    <h2 className="text-2xl font-semibold text-gray-800">
                      Medicinal Uses
                    </h2>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-gray-700 leading-relaxed">
                      {plant.medicinal_uses}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center mb-3">
                    <MapPin className="w-6 h-6 text-green-600 mr-2" />
                    <h2 className="text-2xl font-semibold text-gray-800">
                      Habitat & Cultivation
                    </h2>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {plant.habitat}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
          <h3 className="text-xl font-semibold mb-2">
            Traditional Ayurvedic Wisdom
          </h3>
          <p className="leading-relaxed opacity-90">
            The plants featured in AyurVista have been used for centuries in Ayurvedic medicine,
            representing a rich heritage of natural healing. Always consult with a qualified
            healthcare practitioner or Ayurvedic expert before using any medicinal plants for
            treatment purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
