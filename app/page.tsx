import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-[#050505] relative overflow-hidden">
      
      {/* Background Sutil (Grade Tática) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,20,20,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(20,20,20,0.5)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
      
      <div className="z-10 flex flex-col items-center">
        {/* Logo Minimalista */}
        <div className="mb-6 px-4 py-1 border border-emerald-900/30 rounded-full bg-emerald-950/10 backdrop-blur-sm">
          <span className="text-emerald-500 text-xs font-bold tracking-[0.2em] uppercase">Sistema Ativo v1.0</span>
        </div>

        <h1 className="text-7xl font-bold text-white tracking-tighter mb-4 drop-shadow-xl">
          VIGIL
        </h1>
        
        <p className="text-gray-500 text-lg mb-12 tracking-wide font-light max-w-md text-center">
          Monitoramento pessoal inteligente e resposta tática em tempo real.
        </p>
        
        {/* Botão Premium */}
        <Link href="/login">
          <button className="group relative px-12 py-4 bg-white text-black font-bold text-sm tracking-wider rounded-none overflow-hidden transition-all hover:bg-emerald-500 hover:text-white border border-transparent hover:border-emerald-400">
            {/* Efeito de hover sutil */}
            <span className="absolute inset-0 w-0 bg-emerald-600 transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></span>
            
            <span className="relative flex items-center gap-3">
              INICIAR PLATAFORMA
              {/* Seta animada */}
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </span>
          </button>
        </Link>
      </div>

      {/* Rodapé técnico */}
      <div className="absolute bottom-8 text-center text-gray-800 text-xs tracking-widest uppercase">
        Segurança Criptografada • Conexão Segura
      </div>
    </main>
  );
}