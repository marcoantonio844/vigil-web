'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Clock, CheckCircle2, ArrowLeft, Lock, Settings, X } from 'lucide-react';
import Link from 'next/link';

export default function SafetyPage() {
  // Estado do tempo em segundos (Padrão: 2 horas = 7200s)
  const [totalTime, setTotalTime] = useState(7200); 
  const [timeLeft, setTimeLeft] = useState(7200);
  const [isActive, setIsActive] = useState(true);
  
  // Estado para abrir/fechar o menu de configuração
  const [showSettings, setShowSettings] = useState(false);

  // Efeito para fazer o relógio rodar
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Função para formatar segundos em HH:MM:SS
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Função para mudar o tempo escolhido
  const handleTimeChange = (minutes: number) => {
    const seconds = minutes * 60;
    setTotalTime(seconds);
    setTimeLeft(seconds); // Reseta o contador para o novo tempo
    setShowSettings(false); // Fecha o menu
  };

  // Calcula a porcentagem para a barra de progresso
  const progressPercent = (timeLeft / totalTime) * 100;

  return (
    <main className="min-h-screen bg-[#050505] text-white p-6 relative overflow-hidden flex flex-col items-center justify-center">
      
      {/* Background Tático */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(234,88,12,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(234,88,12,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[150px] rounded-full pointer-events-none transition-colors duration-1000 ${isActive ? 'bg-orange-900/10' : 'bg-red-900/20'}`} />

      {/* Botão Voltar */}
      <div className="absolute top-6 left-6 z-20">
        <Link href="/dashboard">
          <button className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-mono uppercase tracking-wider">Voltar</span>
          </button>
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto flex items-center justify-center mb-4 relative">
            <div className="absolute inset-0 bg-orange-500/20 rounded-full animate-ping"></div>
            <div className="bg-[#0a0a0a] border border-orange-500/50 rounded-full w-full h-full flex items-center justify-center z-10 shadow-[0_0_30px_rgba(249,115,22,0.3)]">
              <Clock className="w-10 h-10 text-orange-500" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight uppercase">Monitor de Ausência</h1>
          <p className="text-orange-500/70 mt-2 text-sm font-mono">Protocolo "Dead Man's Switch" Ativo</p>
        </div>

        {/* Card Principal */}
        <div className="bg-[#0a0a0a] border border-orange-900/40 rounded-2xl overflow-hidden shadow-2xl relative">
          
          {/* Barra de Progresso Dinâmica */}
          <div className="h-1 w-full bg-gray-800">
            <motion.div 
              className="h-full bg-orange-500 shadow-[0_0_10px_#f97316]"
              initial={{ width: "100%" }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <div className="p-8 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Próxima Confirmação Exigida Em</p>
            
            {/* Relógio Gigante */}
            <div className="text-6xl font-mono font-bold text-white mb-8 tracking-tighter tabular-nums text-shadow-orange">
              {formatTime(timeLeft)}
            </div>

            <div className="bg-orange-900/10 border border-orange-900/30 rounded-xl p-4 mb-8 text-left flex gap-4">
              <AlertTriangle className="w-6 h-6 text-orange-500 shrink-0" />
              <div className="text-xs text-gray-400">
                <p className="mb-2"><strong className="text-orange-400">SE O CONTADOR ZERAR:</strong></p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Localização enviada aos contatos.</li>
                  <li>Cofre de Arquivos desbloqueado.</li>
                  <li>Mensagem de emergência disparada.</li>
                </ul>
              </div>
            </div>

            {/* Botão de Check-in */}
            <button 
              onClick={() => {
                setTimeLeft(totalTime); // Reseta o tempo
                // Aqui podemos adicionar um som de sucesso depois
              }}
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-5 rounded-xl transition-all shadow-[0_0_20px_rgba(234,88,12,0.3)] flex items-center justify-center gap-3 group uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98]"
            >
              <CheckCircle2 className="w-6 h-6" />
              ESTOU BEM (RESETAR)
            </button>
            
            <p className="mt-4 text-[10px] text-gray-600 uppercase">
               Monitoramento Ativo • IP: Seguro
            </p>
          </div>

          {/* Rodapé do Card */}
          <div className="bg-[#0f0f0f] p-4 border-t border-gray-800 flex justify-between items-center">
             <div className="flex items-center gap-2 text-xs text-gray-500">
               <Lock className="w-3 h-3" /> Cofre: <span className="text-red-500 font-bold">BLOQUEADO</span>
             </div>
             
             {/* 🚀 BOTÃO CONFIGURAR AGORA FUNCIONA */}
             <button 
               onClick={() => setShowSettings(true)}
               className="text-xs text-gray-400 hover:text-white flex items-center gap-1 hover:underline transition-all"
             >
               <Settings className="w-3 h-3" /> Configurar Timer
             </button>
          </div>
        </div>
      </motion.div>

      {/* --- MODAL DE CONFIGURAÇÃO (Janela que abre) --- */}
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0a0a0a] border border-orange-500/30 w-full max-w-sm rounded-2xl p-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowSettings(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>

              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5 text-orange-500" />
                Definir Intervalo
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {/* Opções de Tempo */}
                {[
                  { label: '15 Minutos', val: 15 },
                  { label: '30 Minutos', val: 30 },
                  { label: '1 Hora', val: 60 },
                  { label: '6 Horas', val: 360 },
                  { label: '12 Horas', val: 720 },
                  { label: '24 Horas', val: 1440 },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => handleTimeChange(opt.val)}
                    className="p-4 rounded-xl border border-gray-800 bg-gray-900/50 hover:bg-orange-900/20 hover:border-orange-500/50 hover:text-orange-400 transition-all font-mono text-sm font-bold text-gray-300"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <p className="mt-6 text-xs text-gray-500 text-center leading-relaxed">
                Se você não fizer check-in dentro deste período, o protocolo de emergência será iniciado automaticamente.
              </p>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}