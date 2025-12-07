'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Shield, Eye, Battery, Signal } from 'lucide-react';

// Importação do Mapa
const Map = dynamic(() => import('../../components/Map'), { 
  ssr: false, 
  loading: () => <div className="w-full h-full flex items-center justify-center bg-[#0a0a0a] text-emerald-500 animate-pulse font-mono tracking-widest">LOCALIZANDO ALVO...</div>
});

export default function TrackPage() {
  // Estados para guardar a posição
  const [coords, setCoords] = useState<[number, number] | null>(null);
  const [gpsActive, setGpsActive] = useState(false);

  useEffect(() => {
    // 🛰️ Tenta pegar a localização de quem abriu o link
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition((pos) => {
          setCoords([pos.coords.latitude, pos.coords.longitude]);
          setGpsActive(true);
        }, (err) => {
          console.error("Erro ao rastrear:", err);
          // Se der erro, mantém null (vai mostrar São Paulo)
        });
    }
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-[#050505] relative overflow-hidden">
      
      {/* Header Público Tático */}
      <header className="h-16 border-b border-emerald-900/30 flex items-center justify-between px-6 bg-[#0a0a0a] z-10">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-emerald-500" />
          <span className="font-bold text-white tracking-widest">VIGIL <span className="text-emerald-500">PUBLIC</span></span>
        </div>
        <div className="flex items-center gap-2 bg-red-900/20 px-3 py-1 rounded-full border border-red-900/50 animate-pulse">
            <Eye className="w-4 h-4 text-red-500" />
            <span className="text-xs text-red-500 font-bold uppercase">Transmissão Ao Vivo</span>
        </div>
      </header>

      {/* Mapa Tela Cheia */}
      <div className="flex-1 relative">
         <div className="absolute inset-0 z-0">
            {/* Agora passamos as coordenadas reais para o mapa */}
            <Map coords={coords} gpsActive={gpsActive} /> 
         </div>
         
         {/* Card Flutuante de Status */}
         <div className="absolute bottom-8 left-4 right-4 md:left-auto md:right-8 md:w-80 bg-black/80 backdrop-blur-md border border-emerald-900/50 p-6 rounded-2xl z-[1000] shadow-2xl">
            <div className="flex items-start justify-between mb-2">
                <div>
                    <h3 className="text-white font-bold text-lg">Agente em Deslocamento</h3>
                    <p className="text-emerald-500 text-xs font-mono animate-pulse">● SINAL GPS SINCRONIZADO</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-900/30 border border-emerald-500/30 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald-500" />
                </div>
            </div>
            
            <p className="text-gray-400 text-xs mb-6 leading-relaxed">
                Esta localização está sendo compartilhada via protocolo de segurança criptografado. O link expira automaticamente.
            </p>
            
            <div className="flex justify-between items-center pt-4 border-t border-gray-800">
                <div className="flex items-center gap-2 text-emerald-500">
                    <Battery className="w-4 h-4" />
                    <span className="text-xs font-bold font-mono">85%</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-500">
                    <Signal className="w-4 h-4" />
                    <span className="text-xs font-bold font-mono">4G - FORTE</span>
                </div>
            </div>
         </div>
      </div>
    </main>
  );
}