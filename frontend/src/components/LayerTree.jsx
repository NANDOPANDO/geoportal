import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Download, Info } from 'lucide-react';
import { layerCategories } from '../data/layers';

export default function LayerTree({ activeTab, activeLayers, layerOpacities, toggleLayer, changeOpacity, customLayers, toggleCustomLayer, changeCustomLayerOpacity }) {
  const [expandedCats, setExpandedCats] = useState(
    [...layerCategories.flatMap(c => c.subcategories ? c.subcategories.map(s => s.id) : []), 'custom']
  );

  const toggleCategory = (id) => {
    setExpandedCats(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleDownload = (layer, format) => {
    const baseUrl = layer.wmsUrl.replace('/wms', '');
    let downloadUrl = '';

    if (format === 'SHP') {
      downloadUrl = `${baseUrl}/wfs?request=GetFeature&service=WFS&version=1.0.0&typeName=${layer.layers}&outputFormat=SHAPE-ZIP`;
    } else if (format === 'TIF') {
      downloadUrl = `${baseUrl}/wcs?service=WCS&version=2.0.1&request=GetCoverage&coverageId=${layer.layers}&format=image/geotiff`;
    }

    window.open(downloadUrl, '_blank');
  };

  const activeCategory = layerCategories.find(c => c.id === activeTab);

  if (!activeCategory) return null;

  return (
    <div className="sidebar-content animate-fade-in" style={{ padding: 0 }}>
      {/* Panel Header */}
      <div className="panel-header">
        <div className="panel-title">{activeCategory.title.toUpperCase()}</div>
        <div className="info-icon-wrapper" title={activeCategory.description}>
          <Info size={14} />
        </div>
      </div>

      <div className="subcategories-list">
        {activeCategory.subcategories && activeCategory.subcategories.map(subCat => {
          const isSubExpanded = expandedCats.includes(subCat.id);
          
          return (
            <div key={subCat.id} className="subcategory-group">
              <div 
                className="subcategory-header" 
                onClick={() => toggleCategory(subCat.id)}
              >
                <div className="subcategory-title-area">
                  <div className="subcategory-title">{subCat.title}</div>
                  {subCat.description && <div className="subcategory-desc">{subCat.description}</div>}
                </div>
                <div className="info-icon-wrapper" title={subCat.title}>
                  <Info size={14} />
                </div>
              </div>
              
              {isSubExpanded && (
                <div className="layer-list">
                  {subCat.layers.map(layer => {
                    const isActive = activeLayers.includes(layer.id);
                    const opacity = layerOpacities[layer.id] !== undefined ? layerOpacities[layer.id] : layer.opacity;

                    return (
                      <div key={layer.id} className="layer-item">
                        <div className="layer-info">
                          <div className="layer-name-wrapper">
                            <input 
                              type="checkbox" 
                              className="custom-checkbox"
                              checked={isActive}
                              onChange={() => toggleLayer(layer.id)}
                            />
                            <span className="layer-name">{layer.name}</span>
                          </div>
                          <div className="layer-actions">
                            {layer.dataType === 'vector' && (
                              <button 
                                className="icon-btn" 
                                title="Descargar Vectorial (SHP)"
                                onClick={() => handleDownload(layer, 'SHP')}
                              >
                                <Download size={14} style={{marginRight: '2px'}} />
                                <span style={{fontSize: '0.6rem', fontWeight: 'bold'}}>SHP</span>
                              </button>
                            )}
                            {layer.dataType === 'raster' && (
                              <button 
                                className="icon-btn" 
                                title="Descargar Ráster (TIF)"
                                onClick={() => handleDownload(layer, 'TIF')}
                              >
                                <Download size={14} style={{marginRight: '2px'}} />
                                <span style={{fontSize: '0.6rem', fontWeight: 'bold'}}>TIF</span>
                              </button>
                            )}
                          </div>
                        </div>
                        
                        {isActive && (
                          <div className="opacity-control animate-fade-in">
                            <label>Opacidad</label>
                            <input 
                              type="range" 
                              min="0" 
                              max="1" 
                              step="0.05"
                              value={opacity}
                              className="custom-slider"
                              onChange={(e) => changeOpacity(layer.id, parseFloat(e.target.value))}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Capas Personalizadas solo en Cartografía Temática o siempre? Lo dejamos siempre al final del panel */}
      {customLayers && customLayers.length > 0 && activeTab === 'cartografia_tematica' && (
        <div className="subcategory-group" style={{ marginTop: '1rem', borderTop: '2px solid rgba(93, 173, 226, 0.3)' }}>
          <div 
            className="subcategory-header"
            onClick={() => toggleCategory('custom')}
          >
            <div className="subcategory-title-area">
              <div className="subcategory-title">CAPAS DEL USUARIO</div>
            </div>
            <div className="info-icon-wrapper" title="Capas cargadas o dibujadas manualmente">
              <Info size={14} />
            </div>
          </div>
          
          {expandedCats.includes('custom') && (
            <div className="subcategories-list">
              <div className="layer-list" style={{ padding: '0.5rem 1.5rem 1rem' }}>
                {customLayers.map(layer => (
                  <div key={layer.id} className="layer-item">
                    <div className="layer-info">
                      <div className="layer-name-wrapper">
                        <input 
                          type="checkbox" 
                          className="custom-checkbox"
                          checked={layer.visible}
                          onChange={() => toggleCustomLayer(layer.id)}
                        />
                        <span className="layer-name">{layer.name}</span>
                      </div>
                    </div>
                    
                    {layer.visible && (
                      <div className="opacity-control animate-fade-in">
                        <label>Opacidad</label>
                        <input 
                          type="range" 
                          min="0" 
                          max="1" 
                          step="0.05"
                          value={layer.opacity}
                          className="custom-slider"
                          onChange={(e) => changeCustomLayerOpacity(layer.id, parseFloat(e.target.value))}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
