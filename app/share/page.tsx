'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link as LinkIcon, Share2, Copy, Shield, ArrowLeft, QrCode } from 'lucide-react';
import Link from 'next/link';

export default function SharePage() {
  const [duration, setDuration] = useState('30m');
  const [isGenerated, setIsGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [realLink, setRealLink] = useState(''); // Estado para o link real

  // Descobre o endereço real assim que a página carrega
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const baseUrl = window.location.origin;
      setRealLink(`${baseUrl}/track`);
    }
  }, []);

  const generateLink = () => {
    setIsGenerated(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(realLink); // Copia o link real
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareToWhatsapp = () => {
    const message = `🚨 VIGIL: Estou compartilhando minha localização em tempo real com você. Acompanhe aqui: ${realLink} (Link válido por ${duration})`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white p-6 relative overflow-hidden flex flex-col items-center justify-center">
      
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="absolute top-6 left-6 z-20">
        <Link href="/dashboard">
          <button className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-mono uppercase tracking-wider">Voltar ao Comando</span>
          </button>
        </Link>
      </div>

      <div className="max-w-md w-full relative z-10">
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-emerald-900/20 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]">
            <Share2 className="w-8 h-8 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">VIGIL <span className="text-emerald-500">LINK</span></h1>
          <p className="text-gray-400 mt-2 text-sm">Compartilhe sua localização em tempo real via link seguro.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0a0a0a] border border-emerald-900/40 rounded-2xl overflow-hidden shadow-2xl"
        >
          
          {!isGenerated ? (
            <div className="p-8">
              <label className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-4 block">Tempo de Proteção</label>
              
              <div className="grid grid-cols-3 gap-3 mb-8">
                {['30m', '1h', '4h'].map((time) => (
                  <button
                    key={time}
                    onClick={() => setDuration(time)}
                    className={`py-3 px-4 rounded-xl border font-mono font-bold transition-all ${
                      duration === time 
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]' 
                      : 'bg-gray-900/50 text-gray-500 border-gray-800 hover:border-emerald-500/50 hover:text-white'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>

              <div className="bg-emerald-900/10 border border-emerald-900/30 rounded-xl p-4 mb-8 flex items-start gap-3">
                <Shield className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-400 leading-relaxed">
                  Este link concederá acesso total à sua localização e áudio ambiente. O link expira automaticamente após <span className="text-white font-bold">{duration}</span>.
                </p>
              </div>

              <button 
                onClick={generateLink}
                className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-lg group"
              >
                <LinkIcon className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                GERAR LINK SEGURO
              </button>
            </div>
          ) : (
            <div className="p-8 text-center">
              <div className="mb-6 relative">
                <div className="w-40 h-40 bg-white mx-auto rounded-xl p-2 relative overflow-hidden group">
                  <div className="w-full h-full bg-black flex items-center justify-center border-2 border-white rounded-lg">
                    <QrCode className="w-20 h-20 text-white" />
                  </div>
                  <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/50 shadow-[0_0_15px_#10b981] animate-[scan_2s_linear_infinite]"></div>
                </div>
                <p className="text-xs text-emerald-500 font-mono mt-4 animate-pulse">LINK ATIVO • EXPIRA EM {duration}</p>
              </div>

              <div className="bg-gray-900 border border-gray-700 rounded-xl p-1 flex items-center gap-2 mb-6">
                <div className="flex-1 px-3 py-2 text-left overflow-hidden">
                  <p className="text-xs text-gray-500 uppercase">Link de Rastreamento</p>
                  {/* AGORA MOSTRA O LINK REAL */}
                  <p className="text-sm text-emerald-400 font-mono truncate">{realLink || "Carregando..."}</p>
                </div>
                <button 
                  onClick={copyToClipboard}
                  className={`p-3 rounded-lg transition-all ${
                    copied ? 'bg-emerald-500 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {copied ? <Shield className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={shareToWhatsapp}
                  className="py-3 rounded-lg bg-[#25D366] hover:bg-[#1faa53] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Share2 className="w-4 h-4" /> WhatsApp
                </button>
                <button 
                  onClick={() => setIsGenerated(false)}
                  className="py-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold text-sm transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </main>
  );
}