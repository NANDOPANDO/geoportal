import { useState } from 'react';
import PrimaryNav from './components/PrimaryNav';
import LayerTree from './components/LayerTree';
import MapViewer from './components/MapViewer';
import './App.css';

function App() {
  const [activeLayers, setActiveLayers] = useState([]);
  const [layerOpacities, setLayerOpacities] = useState({});
  const [customLayers, setCustomLayers] = useState([]);
  const [activeNav, setActiveNav] = useState('datos_satelitales');

  const addCustomLayer = (layer) => {
    setCustomLayers(prev => [...prev, layer]);
  };

  const toggleCustomLayer = (id) => {
    setCustomLayers(prev => prev.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
  };

  const changeCustomLayerOpacity = (id, opacity) => {
    setCustomLayers(prev => prev.map(l => l.id === id ? { ...l, opacity } : l));
  };

  const toggleLayer = (layerId) => {
    setActiveLayers(prev => 
      prev.includes(layerId) 
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    );
  };

  const changeOpacity = (layerId, opacity) => {
    setLayerOpacities(prev => ({
      ...prev,
      [layerId]: opacity
    }));
  };

  return (
    <div className="app-container">
      <div className="floating-ui-wrapper">
        <PrimaryNav activeNav={activeNav} setActiveNav={setActiveNav} />
        
        {activeNav && (
          <aside className="secondary-sidebar liquid-glass-panel">
            <LayerTree 
              activeTab={activeNav}
              activeLayers={activeLayers}
              layerOpacities={layerOpacities}
              toggleLayer={toggleLayer}
              changeOpacity={changeOpacity}
              customLayers={customLayers}
              toggleCustomLayer={toggleCustomLayer}
              changeCustomLayerOpacity={changeCustomLayerOpacity}
            />
          </aside>
        )}
      </div>
      
      <main className="map-container">
        <MapViewer 
          activeLayers={activeLayers} 
          layerOpacities={layerOpacities} 
          customLayers={customLayers}
          addCustomLayer={addCustomLayer}
        />
      </main>
    </div>
  );
}

export default App;
