import React, { useState, useEffect } from 'react';
import { useMap, useMapEvents, Polyline, Marker } from 'react-leaflet';
import L from 'leaflet';

// Icono invisible para poder poner un DivIcon flotante
const createLabelIcon = (text) => {
  return L.divIcon({
    className: 'custom-measure-label',
    html: `<div class="measure-label-content">${text}</div>`,
    iconSize: [0, 0],
    iconAnchor: [-10, 10] // Desplazado del punto exacto
  });
};

const createDotIcon = () => {
  return L.divIcon({
    className: 'custom-measure-dot',
    iconSize: [10, 10],
    iconAnchor: [5, 5]
  });
};

export default function MeasureTool({ isMeasuring, map }) {
  const [points, setPoints] = useState([]);
  const [mousePos, setMousePos] = useState(null);

  // Limpiar si se desactiva
  useEffect(() => {
    if (!isMeasuring) {
      setPoints([]);
      setMousePos(null);
      if (map) map.getContainer().style.cursor = '';
    } else {
      if (map) map.getContainer().style.cursor = 'crosshair';
    }
  }, [isMeasuring, map]);

  // Manejar tecla ESC para cancelar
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
      // Click derecho para terminar
      if (!isMeasuring) return;
      setMousePos(null);
    },
    dblclick(e) {
      if (!isMeasuring) return;
      // Dbl click también termina
      setMousePos(null);
    }
  });

  if (!isMeasuring && points.length === 0) return null;

  // Calcular distancias acumuladas
  let totalDistance = 0;
  const labels = [];

  for (let i = 1; i < points.length; i++) {
    const dist = map.distance(points[i - 1], points[i]);
    totalDistance += dist;
    labels.push({
      pos: points[i],
      text: `${(totalDistance / 1000).toFixed(2)} km`
    });
  }

  // Línea finalizada
  const polylinePositions = [...points];
  
  // Línea temporal (siguiendo el mouse)
  const tempPositions = mousePos && points.length > 0 ? [points[points.length - 1], mousePos] : [];
  let tempDistanceText = null;
  
  if (mousePos && points.length > 0) {
    const dist = map.distance(points[points.length - 1], mousePos);
    const tempTotal = totalDistance + dist;
    tempDistanceText = `${(tempTotal / 1000).toFixed(2)} km`;
  }

  return (
    <>
      {/* Línea principal dibujada */}
      {points.length > 1 && (
        <Polyline 
          positions={polylinePositions} 
          pathOptions={{ color: 'white', weight: 3, dashArray: '5, 8' }} 
        />
      )}

      {/* Línea dinámica siguiendo el mouse */}
      {tempPositions.length > 0 && (
        <Polyline 
          positions={tempPositions} 
          pathOptions={{ color: 'white', weight: 3, dashArray: '5, 8', opacity: 0.6 }} 
        />
      )}

      {/* Puntos (vértices) */}
      {points.map((p, idx) => (
        <Marker key={idx} position={p} icon={createDotIcon()} interactive={false} />
      ))}

      {/* Etiquetas de distancia en cada vértice */}
      {labels.map((label, idx) => (
        <Marker key={`label-${idx}`} position={label.pos} icon={createLabelIcon(label.text)} interactive={false} />
      ))}

      {/* Etiqueta dinámica en el cursor */}
      {mousePos && tempDistanceText && (
        <Marker position={mousePos} icon={createLabelIcon(tempDistanceText)} interactive={false} />
      )}
    </>
  );
}
