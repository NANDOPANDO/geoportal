import React, { useState } from 'react';
import { Ruler, Map, Maximize, Home, Plus, Minus, X, Square, FilePlus } from 'lucide-react';
import CustomLayerFlyout from './CustomLayerFlyout';
import './MapToolbar.css';

export default function MapToolbar({ map, basemap, setBasemap, isMeasuring, setIsMeasuring, isAreaMeasuring, setIsAreaMeasuring, addCustomLayer }) {
  const [showMeasureTooltip, setShowMeasureTooltip] = useState(false);
  const [showAreaTooltip, setShowAreaTooltip] = useState(false);
  const [showBasemapMenu, setShowBasemapMenu] = useState(false);
  const [showCustomLayerTool, setShowCustomLayerTool] = useState(false);

  const handleZoomIn = () => {
    if (map) map.zoomIn();
  };

  const handleZoomOut = () => {
    if (map) map.zoomOut();
  };

  const handleHome = () => {
    if (map) map.setView([4.5709, -74.2973], 6);
  };

  const toggleMeasure = () => {
    setIsMeasuring(!isMeasuring);
    setShowMeasureTooltip(!isMeasuring);
    if (!isMeasuring) {
      setIsAreaMeasuring(false);
      setShowAreaTooltip(false);
      setShowCustomLayerTool(false);
    }
    if (showBasemapMenu) setShowBasemapMenu(false);
  };

  const toggleArea = () => {
    setIsAreaMeasuring(!isAreaMeasuring);
    setShowAreaTooltip(!isAreaMeasuring);
    if (!isAreaMeasuring) {
      setIsMeasuring(false);
      setShowMeasureTooltip(false);
      setShowCustomLayerTool(false);
    }
    if (showBasemapMenu) setShowBasemapMenu(false);
  };

  const toggleBasemapMenu = () => {
    setShowBasemapMenu(!showBasemapMenu);
    if (showMeasureTooltip) setShowMeasureTooltip(false);
    if (showAreaTooltip) setShowAreaTooltip(false);
    if (showCustomLayerTool) setShowCustomLayerTool(false);
  };

  const toggleCustomLayerTool = () => {
    setShowCustomLayerTool(!showCustomLayerTool);
    if (!showCustomLayerTool) {
      setIsMeasuring(false);
      setShowMeasureTooltip(false);
      setIsAreaMeasuring(false);
      setShowAreaTooltip(false);
    }
    if (showBasemapMenu) setShowBasemapMenu(false);
  };

  return (
    <>
      <div className="map-toolbar glass-panel">
        <button 
          className={`toolbar-btn ${isMeasuring ? 'active' : ''}`} 
          onClick={toggleMeasure}
          title="Medir Distancia"
        >
          <Ruler size={20} />
        </button>
        <button 
          className={`toolbar-btn ${isAreaMeasuring ? 'active' : ''}`} 
          onClick={toggleArea}
          title="Medir Área"
        >
          <Square size={20} />
        </button>
        <button 
          className={`toolbar-btn ${showCustomLayerTool ? 'active' : ''}`} 
          onClick={toggleCustomLayerTool}
          title="Añadir Capa Personalizada"
        >
          <FilePlus size={20} />
        </button>
        <button 
          className={`toolbar-btn ${showBasemapMenu ? 'active' : ''}`} 
          onClick={toggleBasemapMenu}
          title="Mapas Base"
        >
          <Map size={20} />
        </button>
        <div className="toolbar-divider"></div>
        <button className="toolbar-btn" title="Pantalla Completa">
          <Maximize size={20} />
        </button>
        <button className="toolbar-btn" onClick={handleHome} title="Vista Inicial">
          <Home size={20} />
        </button>
        <div className="toolbar-divider"></div>
        <button className="toolbar-btn" onClick={handleZoomIn} title="Acercar">
          <Plus size={20} />
        </button>
        <button className="toolbar-btn" onClick={handleZoomOut} title="Alejar">
          <Minus size={20} />
        </button>
      </div>

      {/* Tooltip de Medición (Flotante) */}
      {showMeasureTooltip && (
        <div className="toolbar-flyout measure-tooltip glass-panel animate-fade-in">
          <div className="flyout-header">
            <span className="info-icon">i</span>
            <h4>Medidor de Distancias</h4>
            <button className="close-btn" onClick={() => setShowMeasureTooltip(false)}>
              <X size={16} />
            </button>
          </div>
          <ol>
            <li>Para activar el modo Medidor de Distancia, pulsa este botón.</li>
            <li>Para iniciar un segmento haz click con el botón izquierdo de tu mouse en cualquier parte del mapa.</li>
            <li>Para terminar un segmento, pulsa doble click izquierdo de tu mouse.</li>
            <li>Para cancelar la definición de una nueva línea, pulsa escape (ESC).</li>
          </ol>
        </div>
      )}

      {/* Tooltip de Área (Flotante) */}
      {showAreaTooltip && (
        <div className="toolbar-flyout measure-tooltip glass-panel animate-fade-in">
          <div className="flyout-header">
            <span className="info-icon">i</span>
            <h4>Medidor de Área</h4>
            <button className="close-btn" onClick={() => setShowAreaTooltip(false)}>
              <X size={16} />
            </button>
          </div>
          <ol>
            <li>Para activar el modo Medidor de Área, pulsa este botón.</li>
            <li>Para crear un polígono haz click con el botón izquierdo de tu mouse en cada vértice.</li>
            <li>Para terminar el polígono, pulsa doble click izquierdo de tu mouse.</li>
            <li>Para cancelar, pulsa escape (ESC).</li>
          </ol>
        </div>
      )}

      {/* Menú de Mapas Base (Flotante) */}
      {showBasemapMenu && (
        <div className="toolbar-flyout basemap-flyout glass-panel animate-fade-in">
          <h4>Mapas Base</h4>
          <button 
            className={`flyout-btn ${basemap === 'topo' ? 'active' : ''}`} 
            onClick={() => setBasemap('topo')}
          >
            Topográfico
          </button>
          <button 
            className={`flyout-btn ${basemap === 'satellite' ? 'active' : ''}`} 
            onClick={() => setBasemap('satellite')}
          >
            Satelital
          </button>
          <button 
            className={`flyout-btn ${basemap === 'dark' ? 'active' : ''}`} 
            onClick={() => setBasemap('dark')}
          >
            Modo Oscuro
          </button>
        </div>
      )}

      {/* Flyout de Capa Personalizada */}
      {showCustomLayerTool && (
        <CustomLayerFlyout 
          onClose={() => setShowCustomLayerTool(false)} 
          addCustomLayer={addCustomLayer} 
        />
      )}
    </>
  );
}
