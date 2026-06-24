import React from 'react';
import { Layers, Map, Satellite, Activity, Camera } from 'lucide-react';
import './PrimaryNav.css';

export default function PrimaryNav({ activeNav, setActiveNav }) {
  const navItems = [
    { id: 'datos_satelitales', icon: <Satellite size={24} />, label: 'Satélites' },
    { id: 'cartografia_tematica', icon: <Map size={24} />, label: 'Temática' },
    { id: 'topobatimetria', icon: <Activity size={24} />, label: 'Topobati.' },
    { id: 'fotos_aereas', icon: <Camera size={24} />, label: 'F. Aéreas' }
  ];

  return (
    <nav className="primary-nav">
      <div className="nav-header">
        <Layers size={30} className="main-logo-icon" />
      </div>
      
      <div className="nav-menu">
        {navItems.map(item => (
          <div 
            key={item.id}
            className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
            onClick={() => setActiveNav(item.id)}
            title={item.label}
          >
            <div className="nav-icon">{item.icon}</div>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </div>
    </nav>
  );
}
