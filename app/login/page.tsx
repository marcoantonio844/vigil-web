'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import api from '../../services/api'; // Importando nossa ponte de conexão

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(''); // Estado para guardar erros
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // 🚀 1. Envia email e senha para o Backend
      const response = await api.post('/auth/login', {
        email: email,
        password: password
      });

      // 🚀 2. O Backend devolve um Token (access_token)
      const { access_token } = response.data;

      // 🚀 3. Salvamos esse token na memória do navegador
      localStorage.setItem('vigil_token', access_token);
      
      // (Opcional) Salvamos o email para mostrar no Dashboard depois
      localStorage.setItem('vigil_user_email', email);

      // 🚀 4. Entramos no sistema!
      router.push('/dashboard');

    } catch (err: any) {
      console.error(err);
      // Se der erro (senha errada, etc), mostramos na tela
      setError('Credenciais inválidas ou acesso negado.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] p-4 overflow-hidden relative">
      
      {/* Fundo Tático (Grade Sutil) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      
      {/* Luz de fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-[450px] z-10 relative"
      >
        <div className="text-center mb-8">
          <div className="relative w-20 h-20 mx-auto flex items-center justify-center mb-4">
             <div className="absolute inset-0 bg-emerald-500/20 rounded-xl animate-pulse"></div>
             <div className="relative bg-[#0a0a0a] border border-emerald-800/50 rounded-xl p-4 backdrop-blur-sm shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]">
                <ShieldCheck className="w-10 h-10 text-emerald-500" />
             </div>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Acesso Seguro VIGIL</h1>
          <p className="text-emerald-700/80 mt-2 text-sm font-mono tracking-wider">Insira credenciais operacionais.</p>
        </div>

        <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-emerald-900/30 rounded-2xl p-8 shadow-[0_0_50px_-15px_rgba(16,185,129,0.2)] relative overflow-hidden">
          
          {/* MENSAGEM DE ERRO NA TELA */}
          {error && (
            <div className="mb-6 p-3 bg-red-900/20 border border-red-500/50 rounded-lg flex items-center gap-2 text-red-200 text-sm animate-pulse">
              <AlertCircle className="w-4 h-4 text-red-500" />
              {error}
            </div>
          )}
          
          <form onSubmit={handleLogin} className="space-y-6 relative z-10">
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-emerald-600/80 uppercase tracking-widest ml-1 font-mono">ID Operacional</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-600 group-focus-within:text-emerald-400 transition-colors duration-300" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#050505] border border-emerald-900/40 text-white rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/50 transition-all duration-300 placeholder:text-gray-700 font-mono text-sm"
                  placeholder="agente@vigil.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-emerald-600/80 uppercase tracking-widest ml-1 font-mono">Chave de Segurança</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-600 group-focus-within:text-emerald-400 transition-colors duration-300" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#050505] border border-emerald-900/40 text-white rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/50 transition-all duration-300 placeholder:text-gray-700 font-mono text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-emerald-900/30 hover:shadow-emerald-600/30 flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed mt-8 tracking-wider uppercase text-sm border border-emerald-500/20"
            >
              {isLoading ? 'Verificando Credenciais...' : (
                <span className="flex items-center gap-2">
                  Conectar ao Sistema
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link href="/register" className="text-xs font-mono text-emerald-700 hover:text-emerald-400 transition-colors duration-300 tracking-wider uppercase">
              [ Solicitar Nova Credencial ]
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  );
}