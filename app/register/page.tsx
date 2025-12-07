'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, ArrowRight, ShieldPlus, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import api from '../../services/api'; // <--- Importando nossa ponte

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(''); // Para mostrar erros na tela
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      // 🚀 ENVIANDO PARA O BACKEND DE VERDADE
      // Nota: O backend espera 'mobile' ou 'phone', vamos garantir o formato
      await api.post('/users', {
        fullName: formData.name,
        email: formData.email,
        password: formData.password,
        mobile: formData.phone // Adaptando para o que o backend espera
      });

      alert("Agente registrado com sucesso! Faça login para ativar.");
      router.push('/login');

    } catch (err: any) {
      console.error(err);
      // Se o backend devolver erro (ex: Email já existe), mostramos aqui
      const mensagemErro = err.response?.data?.message || 'Falha ao conectar com o Quartel General (Servidor Offline?)';
      setError(mensagemErro);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] p-4 overflow-hidden relative">
      
      {/* Fundo Tático */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[500px] z-10 relative"
      >
        <div className="text-center mb-8">
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center mb-4">
             <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-pulse"></div>
             <ShieldPlus className="w-10 h-10 text-emerald-500 relative z-10" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Novo Operador</h1>
          <p className="text-emerald-700/80 mt-2 text-sm font-mono tracking-wider">Preencha ficha para acesso ao VIGIL.</p>
        </div>

        <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-emerald-900/30 rounded-2xl p-8 shadow-[0_0_50px_-15px_rgba(16,185,129,0.2)]">
          
          {/* MENSAGEM DE ERRO (Se houver) */}
          {error && (
            <div className="mb-4 p-3 bg-red-900/20 border border-red-500/50 rounded-lg flex items-center gap-2 text-red-200 text-sm">
              <AlertCircle className="w-4 h-4 text-red-500" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Nome Completo */}
            <div className="relative group">
              <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-600 group-focus-within:text-emerald-400 transition-colors" />
              <input 
                type="text" 
                placeholder="NOME DE GUERRA (Completo)"
                className="w-full bg-[#050505] border border-emerald-900/40 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/50 transition-all font-mono text-sm"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            {/* Email */}
            <div className="relative group">
              <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-600 group-focus-within:text-emerald-400 transition-colors" />
              <input 
                type="email" 
                placeholder="EMAIL OPERACIONAL"
                className="w-full bg-[#050505] border border-emerald-900/40 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/50 transition-all font-mono text-sm"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>

            {/* Telefone (WhatsApp) */}
            <div className="relative group">
              <Phone className="absolute left-4 top-3.5 w-5 h-5 text-gray-600 group-focus-within:text-emerald-400 transition-colors" />
              <input 
                type="tel" 
                placeholder="WHATSAPP (Com DDD)"
                className="w-full bg-[#050505] border border-emerald-900/40 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/50 transition-all font-mono text-sm"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>

            {/* Senha */}
            <div className="relative group">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-600 group-focus-within:text-emerald-400 transition-colors" />
              <input 
                type="password" 
                placeholder="CRIAR SENHA FORTE"
                className="w-full bg-[#050505] border border-emerald-900/40 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/50 transition-all font-mono text-sm"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                minLength={6}
              />
            </div>

            {/* Botão Cadastrar */}
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-3 group mt-6 uppercase tracking-wider text-sm border border-emerald-500/20 disabled:opacity-50"
            >
              {isLoading ? 'Transmitindo Dados...' : (
                <>
                  CONFIRMAR REGISTRO
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/login" className="text-xs font-mono text-emerald-700 hover:text-emerald-400 transition-colors uppercase">
              [ Já possuo credencial ]
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  );
}