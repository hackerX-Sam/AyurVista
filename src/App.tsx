import { useState } from 'react';
import Homepage from './components/Homepage';
import PlantList from './components/PlantList';
import PlantDetail from './components/PlantDetail';
import { MedicinalPlant } from './lib/supabase';

type View = 'home' | 'list' | 'detail';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedPlant, setSelectedPlant] = useState<MedicinalPlant | null>(null);

  const handleExplore = () => {
    setCurrentView('list');
  };

  const handleSelectPlant = (plant: MedicinalPlant) => {
    setSelectedPlant(plant);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setSelectedPlant(null);
    setCurrentView('list');
  };

  const handleBackToHome = () => {
    setSelectedPlant(null);
    setCurrentView('home');
  };

  return (
    <>
      {currentView === 'home' && <Homepage onExplore={handleExplore} />}
      {currentView === 'list' && (
        <PlantList onBack={handleBackToHome} onSelectPlant={handleSelectPlant} />
      )}
      {currentView === 'detail' && selectedPlant && (
        <PlantDetail plant={selectedPlant} onBack={handleBackToList} />
      )}
    </>
  );
}

export default App;
