import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
import * as shp from 'shpjs';

export default function CustomLayerFlyout({ onClose, addCustomLayer }) {
  const [activeTab, setActiveTab] = useState('manual'); // 'manual' | 'shp'
  const [coords, setCoords] = useState([{ lat: '', lon: '' }, { lat: '', lon: '' }]);
  const [type, setType] = useState('LineString');
  const [color, setColor] = useState('#00ff00');
  
  const handleCoordChange = (index, field, value) => {
    const newCoords = [...coords];
    newCoords[index][field] = value;
    setCoords(newCoords);
  };

  const addCoordRow = () => {
    setCoords([...coords, { lat: '', lon: '' }]);
  };

  const handleManualCreate = () => {
    const validCoords = coords.filter(c => c.lat !== '' && c.lon !== '').map(c => [Number(c.lon), Number(c.lat)]);
    if (validCoords.length < 2) return alert('Se necesitan al menos 2 coordenadas.');

    let finalCoords = validCoords;
    if (type === 'Polygon') {
      // Un polígono debe estar cerrado
      if (validCoords.length < 3) return alert('Un polígono necesita al menos 3 puntos.');
      const first = validCoords[0];
      const last = validCoords[validCoords.length - 1];
      if (first[0] !== last[0] || first[1] !== last[1]) {
        finalCoords = [...validCoords, first]; // cerrarlo automáticamente
      }
    }

    const geojson = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: {
            type: type,
            coordinates: type === 'Polygon' ? [finalCoords] : finalCoords
          },
          properties: {}
        }
      ]
    };

    addCustomLayer({
      id: `custom_${Date.now()}`,
      name: `Capa Manual (${type})`,
      geojson: geojson,
      color: color,
      opacity: 1,
      visible: true
    });
    
    onClose();
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const buffer = await file.arrayBuffer();
      // shpjs parsea el buffer del zip directamente
      const geojson = await shp(buffer);
      
      addCustomLayer({
        id: `shp_${Date.now()}`,
        name: file.name,
        geojson: geojson,
        color: color,
        opacity: 1,
        visible: true
      });
      onClose();
    } catch (err) {
      console.error(err);
      alert('Error al leer el archivo SHP. Asegúrate de subir un archivo .zip válido que contenga los archivos .shp, .dbf y .shx.');
    }
  };

  return (
    <div className="toolbar-flyout measure-tooltip glass-panel animate-fade-in" style={{ width: '300px', zIndex: 1000 }}>
      <div className="flyout-header">
        <h4>Añadir Capa Personalizada</h4>
        <button className="close-btn" onClick={onClose}>
          <X size={16} />
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button 
          onClick={() => setActiveTab('manual')}
          style={{ flex: 1, padding: '5px', background: activeTab === 'manual' ? 'var(--accent-primary)' : 'transparent', color: 'white', border: '1px solid var(--accent-primary)', borderRadius: '4px', cursor: 'pointer' }}
        >
          Coordenadas
        </button>
        <button 
          onClick={() => setActiveTab('shp')}
          style={{ flex: 1, padding: '5px', background: activeTab === 'shp' ? 'var(--accent-primary)' : 'transparent', color: 'white', border: '1px solid var(--accent-primary)', borderRadius: '4px', cursor: 'pointer' }}
        >
          Archivo SHP
        </button>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem' }}>Color de la capa:</label>
        <input type="color" value={color} onChange={e => setColor(e.target.value)} style={{ width: '100%', height: '30px', cursor: 'pointer', border: 'none', background: 'transparent' }} />
      </div>

      {activeTab === 'manual' && (
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem' }}>Tipo de trazo:</label>
          <select value={type} onChange={e => setType(e.target.value)} style={{ width: '100%', marginBottom: '15px', padding: '5px', background: 'rgba(0,0,0,0.3)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px', outline: 'none' }}>
            <option value="LineString">Línea</option>
            <option value="Polygon">Polígono</option>
          </select>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '5px' }}>
            <div style={{ flex: 1, fontSize: '0.85rem' }}>Lat</div>
            <div style={{ flex: 1, fontSize: '0.85rem' }}>Lon</div>
          </div>
          
          {coords.map((c, i) => (
            <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '5px' }}>
              <input 
                type="number" 
                value={c.lat} 
                onChange={e => handleCoordChange(i, 'lat', e.target.value)}
                style={{ flex: 1, padding: '5px', background: 'rgba(0,0,0,0.3)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px', outline: 'none' }}
                placeholder="Ej. 24"
              />
              <input 
                type="number" 
                value={c.lon} 
                onChange={e => handleCoordChange(i, 'lon', e.target.value)}
                style={{ flex: 1, padding: '5px', background: 'rgba(0,0,0,0.3)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px', outline: 'none' }}
                placeholder="Ej. -91"
              />
            </div>
          ))}

          <button onClick={addCoordRow} style={{ width: '100%', padding: '5px', marginTop: '5px', background: 'transparent', color: 'white', border: '1px dashed rgba(255,255,255,0.3)', borderRadius: '4px', cursor: 'pointer' }}>
            + Añadir Punto
          </button>

          <button onClick={handleManualCreate} style={{ width: '100%', padding: '8px', marginTop: '15px', background: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Crear
          </button>
        </div>
      )}

      {activeTab === 'shp' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <Upload size={32} style={{ marginBottom: '10px', opacity: 0.7 }} />
          <p style={{ fontSize: '0.85rem', marginBottom: '15px', color: '#ccc' }}>Sube un archivo .zip que contenga el .shp y sus dependencias (.dbf, .shx, etc.)</p>
          <input 
            type="file" 
            accept=".zip"
            onChange={handleFileUpload}
            style={{ width: '100%', fontSize: '0.85rem', color: 'white' }}
          />
        </div>
      )}
    </div>
  );
}
