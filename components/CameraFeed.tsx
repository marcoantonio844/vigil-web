'use client';

import React, { useEffect, useRef, useState } from 'react';
import { EyeOff, Video, Power, PowerOff } from 'lucide-react';

export default function CameraFeed() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isEnabled, setIsEnabled] = useState(true); // Começa ligado
  const [hasPermission, setHasPermission] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    // Relógio da câmera
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString('pt-BR', { hour12: false }) + ':' + now.getMilliseconds().toString().padStart(3, '0'));
    }, 100);

    // Função para ligar a câmera
    async function startCamera() {
      if (!isEnabled) return; // Se estiver desligado, não faz nada
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setHasPermission(true);
        }
      } catch (err) {
        console.error("Erro câmera:", err);
        setHasPermission(false);
      }
    }

    // Função para desligar
    function stopCamera() {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }

    if (isEnabled) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      clearInterval(interval);
      stopCamera();
    }
  }, [isEnabled]); // Roda de novo se você clicar no botão

  return (
    <div className="bg-[#0a0a0a] border border-emerald-900/50 rounded-xl overflow-hidden relative group h-[200px] flex items-center justify-center">
      
      {/* Botão de Ligar/Desligar (Canto Superior Direito) */}
      <button 
        onClick={() => setIsEnabled(!isEnabled)}
        className={`absolute top-2 right-2 z-40 p-1.5 rounded-full transition-colors ${isEnabled ? 'bg-emerald-900/50 text-emerald-500 hover:bg-red-900/50 hover:text-red-500' : 'bg-red-900/50 text-red-500 hover:bg-emerald-900/50 hover:text-emerald-500'}`}
        title={isEnabled ? "Desligar Feed" : "Ligar Feed"}
      >
        {isEnabled ? <Power className="w-3 h-3" /> : <PowerOff className="w-3 h-3" />}
      </button>

      {/* Overlay Tático */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none z-20 opacity-50"></div>
      <div className="absolute inset-0 bg-emerald-900/20 mix-blend-overlay z-10 pointer-events-none"></div>

      {/* Cabeçalho */}
      <div className="absolute top-2 left-3 z-30 flex items-center gap-2">
        {isEnabled && hasPermission && (
          <div className="flex items-center gap-1 bg-red-900/80 text-red-100 text-[9px] font-bold px-2 py-0.5 rounded-sm animate-pulse">
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> REC
          </div>
        )}
        <span className="text-[9px] font-mono text-emerald-400 tracking-widest">CAM-01 // TACTICAL VIEW</span>
      </div>

      <div className="absolute bottom-2 right-3 z-30 text-[10px] font-mono text-emerald-400/80">{time}</div>

      {isEnabled && hasPermission ? (
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className="w-full h-full object-cover filter grayscale contrast-[1.2] brightness-[0.8] sepia-[1] hue-rotate-[90deg] saturate-[3]"
        />
      ) : (
        // Estado Desligado / Sem Sinal
        <div className="flex flex-col items-center text-emerald-900/50">
            {isEnabled ? <EyeOff className="w-10 h-10 mb-2 opacity-50" /> : <PowerOff className="w-10 h-10 mb-2 opacity-50 text-red-900" />}
            <span className="font-mono text-xs animate-pulse">
              {isEnabled ? "SINAL DE VÍDEO PERDIDO" : "FEED DESATIVADO PELO USUÁRIO"}
            </span>
        </div>
      )}
    </div>
  );
}