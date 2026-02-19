import { useState, useEffect } from 'react';
import { Search, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase, MedicinalPlant } from '../lib/supabase';

interface PlantListProps {
  onBack: () => void;
  onSelectPlant: (plant: MedicinalPlant) => void;
}

export default function PlantList({ onBack, onSelectPlant }: PlantListProps) {
  const [plants, setPlants] = useState<MedicinalPlant[]>([]);
  const [filteredPlants, setFilteredPlants] = useState<MedicinalPlant[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPlants();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredPlants(plants);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = plants.filter(
        (plant) =>
          plant.name.toLowerCase().includes(query) ||
          plant.scientific_name.toLowerCase().includes(query) ||
          plant.category.toLowerCase().includes(query)
      );
      setFilteredPlants(filtered);
    }
  }, [searchQuery, plants]);

  const fetchPlants = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('medicinal_plants')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;

      setPlants(data || []);
      setFilteredPlants(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load plants');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-green-700 hover:text-green-800 font-medium mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>

          <h1 className="text-4xl font-bold text-green-800 mb-4">
            Medicinal Plants Collection
          </h1>
          <p className="text-gray-700 text-lg mb-6">
            Discover the healing power of Ayurvedic botanical treasures
          </p>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by plant name, scientific name, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500 text-gray-700"
            />
          </div>

          {searchQuery && (
            <p className="mt-3 text-gray-600">
              Found {filteredPlants.length} plant{filteredPlants.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-green-600 animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-700 font-medium">Error loading plants</p>
            <p className="text-red-600 mt-2">{error}</p>
          </div>
        ) : filteredPlants.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">
              {searchQuery
                ? 'No plants found matching your search'
                : 'No plants available'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlants.map((plant) => (
              <div
                key={plant.id}
                onClick={() => onSelectPlant(plant)}
                className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl"
              >
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img
                    src={plant.image_url}
                    alt={plant.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {plant.name}
                  </h3>
                  <p className="text-green-600 italic text-sm mb-3">
                    {plant.scientific_name}
                  </p>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-3">
                    {plant.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                      {plant.category}
                    </span>
                    <span className="text-green-600 font-medium text-sm">
                      Learn more →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
