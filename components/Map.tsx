'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- ÍCONES ---
const iconDefault = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41],
});

// Componente para mover a câmera
function FlyToLocation({ coords }: { coords: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (coords) { map.flyTo(coords, 15, { duration: 2 }); }
  }, [coords, map]);
  return null;
}

interface MapProps {
    coords: [number, number] | null;
    gpsActive: boolean;
}

export default function MapComponent({ coords, gpsActive }: MapProps) {
  const displayCoords = coords || [-23.55052, -46.633309];

  // 📍 ZONA DE PERIGO SIMULADA (Um pouco ao lado da sua posição inicial)
  // Calculamos uma posição levemente deslocada para aparecer na tela junto com você
  const dangerZoneCoords: [number, number] = [
    displayCoords[0] + 0.004, // Desloca um pouco para cima
    displayCoords[1] + 0.004  // Desloca um pouco para a direita
  ];

  return (
    <MapContainer 
      center={displayCoords} 
      zoom={13} 
      scrollWheelZoom={true} 
      style={{ height: "100%", width: "100%", borderRadius: "0.75rem", background: "#000" }}
    >
      <TileLayer attribution='&copy; CARTO' url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
      
      <FlyToLocation coords={displayCoords} />

      {/* 1. SEU MARCADOR (PONTO SEGURO) */}
      <Marker position={displayCoords} icon={iconDefault}>
        <Popup>
          <div className="text-black font-bold text-center text-sm">
            {gpsActive ? "VOCÊ" : "SIMULAÇÃO"} <br /> 
            <span className="text-green-600 font-mono text-xs">Seguro</span>
          </div>
        </Popup>
      </Marker>

      {/* 2. ZONA DE PERIGO (NOVO!) */}
      <Circle 
        center={dangerZoneCoords}
        pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.2 }}
        radius={300} // 300 metros de raio
      >
        <Popup>
          <div className="text-red-600 font-bold text-center uppercase text-xs">
            ⚠️ ZONA DE RISCO <br />
            <span className="text-black">Assaltos Recentes</span>
          </div>
        </Popup>
      </Circle>

    </MapContainer>
  );
}