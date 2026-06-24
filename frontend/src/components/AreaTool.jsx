import React, { useState, useEffect } from 'react';
import { useMapEvents, Polygon, Marker, Polyline } from 'react-leaflet';
import L from 'leaflet';

const createLabelIcon = (text) => {
  return L.divIcon({
    className: 'custom-measure-label area-label',
    html: `<div class="measure-label-content">${text}</div>`,
    iconSize: [0, 0],
    iconAnchor: [-10, 10]
  });
};

const createDotIcon = () => {
  return L.divIcon({
    className: 'custom-measure-dot',
    iconSize: [10, 10],
    iconAnchor: [5, 5]
  });
};

function calculateArea(locations) {
  if (locations.length < 3) return 0;
  let area = 0;
  const kEarthRadius = 6378137;
  const coords = locations.map(p => ({
    lat: p.lat * Math.PI / 180,
    lng: p.lng * Math.PI / 180
  }));
  for (let i = 0; i < coords.length; i++) {
    const p1 = coords[i];
    const p2 = coords[(i + 1) % coords.length];
    area += (p2.lng - p1.lng) * (2 + Math.sin(p1.lat) + Math.sin(p2.lat));
  }
  return Math.abs(area * kEarthRadius * kEarthRadius / 2.0);
}

export default function AreaTool({ isMeasuring, map }) {
  const [points, setPoints] = useState([]);
  const [mousePos, setMousePos] = useState(null);

  useEffect(() => {
    if (!isMeasuring) {
      setPoints([]);
      setMousePos(null);
      if (map) map.getContainer().style.cursor = '';
    } else {
      if (map) map.getContainer().style.cursor = 'crosshair';
    }
  }, [isMeasuring, map]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMeasuring) {
        setPoints([]);
        setMousePos(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMeasuring]);

  useMapEvents({
    click(e) {
      if (!isMeasuring) return;
      setPoints(prev => [...prev, e.latlng]);
    },
    mousemove(e) {
      if (!isMeasuring || points.length === 0) return;
      setMousePos(e.latlng);
    },
    contextmenu(e) {
      if (!isMeasuring) return;
      setMousePos(null);
    },
    dblclick(e) {
      if (!isMeasuring) return;
      setMousePos(null);
    }
  });

  if (!isMeasuring && points.length === 0) return null;

  const polygonPositions = [...points];
  if (mousePos && points.length > 0) {
    polygonPositions.push(mousePos);
  }

  let area = 0;
  if (polygonPositions.length >= 3) {
    area = calculateArea(polygonPositions);
  }

  let resultText = '';
  if (area > 0) {
    if (area >= 10000) {
      resultText = `Área: ${(area / 10000).toFixed(2)} ha`;
    } else {
      resultText = `Área: ${area.toFixed(2)} m²`;
    }
  }

  const labelPos = mousePos || (points.length > 0 ? points[points.length - 1] : null);

  return (
    <>
      {polygonPositions.length > 2 && (
        <Polygon 
          positions={polygonPositions} 
          pathOptions={{ color: '#ffb300', fillColor: '#ffb300', fillOpacity: 0.3, weight: 2 }} 
        />
      )}

      {polygonPositions.length <= 2 && polygonPositions.length > 1 && (
        <Polyline 
          positions={polygonPositions} 
          pathOptions={{ color: '#ffb300', weight: 2, dashArray: '5, 8' }} 
        />
      )}

      {points.map((p, idx) => (
        <Marker key={idx} position={p} icon={createDotIcon()} interactive={false} />
      ))}

      {labelPos && resultText && (
        <Marker position={labelPos} icon={createLabelIcon(resultText)} interactive={false} />
      )}
    </>
  );
}
