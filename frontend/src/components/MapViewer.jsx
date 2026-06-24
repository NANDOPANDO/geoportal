import React, { useState } from 'react';
import { MapContainer, TileLayer, WMSTileLayer, ScaleControl, useMapEvents, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { layerCategories } from '../data/layers';
import MapToolbar from './MapToolbar';
import MeasureTool from './MeasureTool';
import AreaTool from './AreaTool';

// Componente para capturar y mostrar las coordenadas del cursor
function MouseCoordinates() {
  const [position, setPosition] = useState(null);

  useMapEvents({
    mousemove(e) {
      setPosition(e.latlng);
    }
  });

  if (!position) return null;

  return (
    <div className="coordinates-control glass-panel">
      Lat: {position.lat.toFixed(5)} | Lng: {position.lng.toFixed(5)}
    </div>
  );
}

// Simulación de Leyenda WMS (GetLegendGraphic)
function LayerLegend({ activeLayers }) {
  if (activeLayers.length === 0) return null;

  return (
    <div className="legend-control glass-panel animate-fade-in">
      <h4>Simbología (Leyenda)</h4>
      <div className="legend-items">
        {activeLayers.map(layerId => {
          return (
            <div key={layerId} className="legend-item">
              <div className="legend-color-box"></div>
              <span>Capa: {layerId.replace('_', ' ')}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function MapViewer({ activeLayers, layerOpacities, customLayers, addCustomLayer }) {
  const [basemap, setBasemap] = useState('topo');
  const [map, setMap] = useState(null);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [isAreaMeasuring, setIsAreaMeasuring] = useState(false);

  const allLayers = layerCategories.reduce((acc, cat) => {
    const subLayers = cat.subcategories ? cat.subcategories.reduce((subAcc, subCat) => [...subAcc, ...subCat.layers], []) : [];
    return [...acc, ...subLayers];
  }, []);

  const basemaps = {
    topo: {
      name: 'Topográfico',
      url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      attribution: 'Map data: © OpenStreetMap contributors'
    },
    satellite: {
      name: 'Satelital',
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: 'Tiles © Esri'
    },
    dark: {
      name: 'Modo Oscuro',
      url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      attribution: '© OpenStreetMap contributors © CARTO'
    }
  };

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      <MapContainer 
        center={[4.5709, -74.2973]} 
        zoom={6} 
        style={{ height: '100%', width: '100%', background: 'var(--bg-primary)' }}
        zoomControl={false}
        ref={setMap}
      >
        <ScaleControl position="bottomright" metric={true} imperial={false} />
        
        <TileLayer
          url={basemaps[basemap].url}
          attribution={basemaps[basemap].attribution}
        />

        {allLayers.map(layer => {
          if (!activeLayers.includes(layer.id)) return null;
          const opacity = layerOpacities[layer.id] !== undefined ? layerOpacities[layer.id] : layer.opacity;

          return (
            <WMSTileLayer
              key={layer.id}
              url={layer.wmsUrl}
              layers={layer.layers}
              format={layer.format}
              transparent={true}
              opacity={opacity}
              zIndex={10}
            />
          );
        })}

        {/* Capas Personalizadas del Usuario */}
        {customLayers && customLayers.map(layer => {
          if (!layer.visible) return null;
          return (
            <GeoJSON 
              key={`${layer.id}-${layer.opacity}-${layer.color}`}
              data={layer.geojson}
              style={{
                color: layer.color || '#ff0000',
                weight: 2,
                opacity: layer.opacity,
                fillOpacity: layer.opacity * 0.4
              }}
            />
          );
        })}

        <MouseCoordinates />
        <MeasureTool isMeasuring={isMeasuring} map={map} />
        <AreaTool isMeasuring={isAreaMeasuring} map={map} />
      </MapContainer>

      <LayerLegend activeLayers={activeLayers} />
      
      <MapToolbar 
        map={map} 
        basemap={basemap} 
        setBasemap={setBasemap}
        isMeasuring={isMeasuring}
        setIsMeasuring={setIsMeasuring}
        isAreaMeasuring={isAreaMeasuring}
        setIsAreaMeasuring={setIsAreaMeasuring}
        addCustomLayer={addCustomLayer}
      />
    </div>
  );
}
