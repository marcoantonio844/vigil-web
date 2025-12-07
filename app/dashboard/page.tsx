'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import axios from 'axios';
import { 
  Map as MapIcon, Shield, Bell, Settings, LogOut, Radio, Battery, Wifi, User, Share2, Clock, 
  Lock, EyeOff, Trash2, Save, AlertOctagon, Siren, Zap, Signal,
  ThermometerSun, Wind, CloudRain, Cloud, Sun, Mic, MicOff, Phone, AlertTriangle, Maximize, Minimize, Menu as MenuIcon, X
} from 'lucide-react';

// --- IMPORTAÇÕES ---
const Map = dynamic(() => import('../../components/Map'), { 
  ssr: false, 
  loading: () => <div className="w-full h-full flex items-center justify-center bg-[#0a0a0a] text-emerald-500 animate-pulse font-mono tracking-widest">CARREGANDO MAPA...</div>
});
const CameraFeed = dynamic(() => import('../../components/CameraFeed'), { ssr: false });

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('map');
  const [agentName, setAgentName] = useState('Carregando...');
  const [agentEmail, setAgentEmail] = useState('');
  
  // DADOS DO USUÁRIO & EMERGÊNCIA
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [alertHistory, setAlertHistory] = useState<{time: string, msg: string, type: 'danger' | 'info'}[]>([]);

  // ESTADOS GERAIS
  const [sosActive, setSosActive] = useState(false);
  const [sosCountdown, setSosCountdown] = useState(10);
  const [batteryLevel, setBatteryLevel] = useState<number>(100);
  const [isCharging, setIsCharging] = useState(false);
  const [networkType, setNetworkType] = useState('4G');
  const [systemTime, setSystemTime] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // NOVO: Estado do Menu Mobile

  // GPS E CLIMA
  const [coords, setCoords] = useState<[number, number] | null>(null);
  const [gpsActive, setGpsActive] = useState(false);
  const [weather, setWeather] = useState<any>(null);

  // VIGIL AI
  const [isListening, setIsListening] = useState(false);
  const [aiFeedback, setAiFeedback] = useState('');

  // --- STARTUP ---
  useEffect(() => {
    const email = localStorage.getItem('vigil_user_email');
    const savedPhone = localStorage.getItem('vigil_emergency_phone');
    const savedHistory = localStorage.getItem('vigil_alert_history');
    
    if (email) { setAgentEmail(email); setAgentName(email.split('@')[0].toUpperCase()); } 
    else { setAgentName('AGENTE VISITANTE'); }

    if (savedPhone) setEmergencyPhone(savedPhone);
    if (savedHistory) { setAlertHistory(JSON.parse(savedHistory)); } 
    else if (alertHistory.length === 0) {
        setAlertHistory([
            { time: '14:00', msg: 'Sistema iniciado com sucesso.', type: 'info' },
            { time: '14:05', msg: 'Conexão segura estabelecida.', type: 'info' }
        ]);
    }

    const timeInterval = setInterval(() => {
      setSystemTime(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);

    if ('getBattery' in navigator) { (navigator as any).getBattery().then((battery: any) => { const updateBattery = () => { setBatteryLevel(Math.floor(battery.level * 100)); setIsCharging(battery.charging); }; updateBattery(); battery.addEventListener('levelchange', updateBattery); battery.addEventListener('chargingchange', updateBattery); }); }
    if ('connection' in navigator) { const conn = (navigator as any).connection; const updateNetwork = () => { setNetworkType(conn.effectiveType ? conn.effectiveType.toUpperCase() : 'WIFI'); }; updateNetwork(); conn.addEventListener('change', updateNetwork); }

    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition((pos) => {
          setCoords([pos.coords.latitude, pos.coords.longitude]);
          setGpsActive(true);
          fetchWeather(pos.coords.latitude, pos.coords.longitude);
        }, (err) => console.error("Erro GPS:", err));
    }

    return () => clearInterval(timeInterval);
  }, []);

  const fetchWeather = async (lat: number, lon: number) => {
    try {
      const res = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,is_day,weather_code,wind_speed_10m&timezone=auto`);
      setWeather(res.data.current);
    } catch (error) { console.error("Erro clima:", error); }
  };

  const getWeatherIcon = (code: number) => {
      if (code <= 1) return <Sun className="w-8 h-8 text-yellow-500" />;
      if (code <= 3) return <Cloud className="w-8 h-8 text-gray-400" />;
      return <CloudRain className="w-8 h-8 text-blue-400" />;
  }

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) { document.documentElement.requestFullscreen(); setIsFullscreen(true); } 
    else { if (document.exitFullscreen) { document.exitFullscreen(); setIsFullscreen(false); } }
  };

  const saveSettings = () => {
    localStorage.setItem('vigil_emergency_phone', emergencyPhone);
    alert('Configurações salvas com sucesso!');
    speak("Preferências atualizadas.");
  };

  const handleSOS = () => {
    if (sosActive) return; 
    setSosActive(true); setSosCountdown(10);

    const newAlert = { time: new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'}), msg: 'SINAL DE SOS DISPARADO PELO USUÁRIO', type: 'danger' as const };
    setAlertHistory(prev => { const updated = [newAlert, ...prev]; localStorage.setItem('vigil_alert_history', JSON.stringify(updated)); return updated; });

    const msgAlert = new SpeechSynthesisUtterance("Atenção. Protocolo de emergência iniciado."); 
    msgAlert.lang = 'pt-BR'; msgAlert.rate = 1.2; msgAlert.pitch = 0.9;
    window.speechSynthesis.speak(msgAlert);

    setTimeout(() => {
        const msgCalm = new SpeechSynthesisUtterance("Mantenha a calma. Respire fundo. Sua localização foi enviada para a segurança. Busque um abrigo imediatamente.");
        msgCalm.lang = 'pt-BR'; msgCalm.rate = 0.9; window.speechSynthesis.speak(msgCalm);
    }, 2500);

    const timer = setInterval(() => { 
        setSosCountdown((prev) => { 
            if (prev <= 1) { 
                clearInterval(timer); 
                const msgFinal = new SpeechSynthesisUtterance("Sinal de socorro transmitido."); window.speechSynthesis.speak(msgFinal);
                if (emergencyPhone) { const text = `🚨 SOS VIGIL: Preciso de ajuda! Minha localização: http://maps.google.com/?q=${coords?.[0]},${coords?.[1]}`; window.open(`https://wa.me/${emergencyPhone}?text=${encodeURIComponent(text)}`, '_blank'); }
                setTimeout(() => setSosActive(false), 3000); return 0; 
            } return prev - 1; 
        }); 
    }, 1000);
  };

  const toggleVoiceCommand = () => {
    if (isListening) return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) { alert("Navegador sem suporte a voz."); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR'; recognition.start(); setIsListening(true); setAiFeedback("OUVINDO...");
    recognition.onresult = (event: any) => { const command = event.results[0][0].transcript.toLowerCase(); setAiFeedback(`COMANDO: "${command.toUpperCase()}"`); processCommand(command); setIsListening(false); };
    recognition.onend = () => { setIsListening(false); setTimeout(() => setAiFeedback(''), 3000); };
  };

  const speak = (text: string) => { const msg = new SpeechSynthesisUtterance(text); msg.lang = 'pt-BR'; msg.rate = 1.2; window.speechSynthesis.speak(msg); };

  const processCommand = (cmd: string) => {
    if (cmd.includes('socorro') || cmd.includes('alerta')) handleSOS();
    else if (cmd.includes('mapa')) { setActiveTab('map'); speak("Exibindo mapa."); }
    else if (cmd.includes('alertas')) { setActiveTab('alerts'); speak("Histórico de alertas."); }
    else if (cmd.includes('configurações')) { setActiveTab('settings'); speak("Configurações."); }
    else if (cmd.includes('tela cheia') || cmd.includes('maximizar')) { toggleFullScreen(); speak("Modo imersivo ativado."); }
    else speak("Comando não reconhecido.");
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'map':
        return (
          <>
            <h2 className="text-2xl font-light mb-6 uppercase tracking-wider flex items-center gap-3"><span className={`w-1 h-8 block shadow-[0_0_10px] ${sosActive ? 'bg-red-500 shadow-red-500 animate-pulse' : 'bg-emerald-500 shadow-emerald-500'}`}></span>{sosActive ? <span className="text-red-500 animate-pulse font-bold">ALERTA EM ANDAMENTO</span> : "Visão Tática Global"}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full pb-10">
              <div className={`lg:col-span-2 bg-[#0a0a0a] border rounded-xl relative overflow-hidden group min-h-[400px] transition-all duration-500 ${sosActive ? 'border-red-600 shadow-[0_0_50px_rgba(220,38,38,0.3)]' : 'border-emerald-900/30'}`}>
                {sosActive && <div className="absolute inset-0 bg-red-900/20 z-[900] animate-pulse pointer-events-none"></div>}
                <div className="absolute inset-0 z-0"><Map coords={coords} gpsActive={gpsActive} /></div>
                <div className="absolute bottom-6 right-6 z-[1000]"><button onClick={handleSOS} disabled={sosActive} className={`font-bold p-6 rounded-full shadow-[0_0_30px] transition-all transform hover:scale-105 active:scale-95 border-4 ${sosActive ? 'bg-red-700 text-white border-red-500 shadow-red-600 w-32 h-32 flex flex-col items-center justify-center animate-pulse' : 'bg-red-600 hover:bg-red-500 text-white border-red-400/30 shadow-red-900/50 w-24 h-24'}`}>{sosActive ? (<><span className="text-3xl">{sosCountdown}</span><span className="text-[10px] uppercase">Enviando</span></>) : (<span className="text-xl tracking-widest">SOS</span>)}</button></div>
              </div>
              <div className="space-y-6">
                <div><h3 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 ml-1">Feed Visual Tático</h3><CameraFeed /></div>
                <div className={`bg-[#0a0a0a] border rounded-xl p-5 transition-colors ${sosActive ? 'border-red-900/50' : 'border-emerald-900/30'}`}><h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2 flex items-center justify-between">Condições Locais {gpsActive && <span className="text-[10px] text-emerald-600 bg-emerald-900/20 px-2 rounded-full animate-pulse">GPS ATIVO</span>}</h3>{weather ? (<div className="grid grid-cols-2 gap-4"><div className="flex items-center gap-3">{getWeatherIcon(weather.weather_code)}<div><span className="text-2xl font-mono font-bold text-white">{weather.temperature_2m}°C</span><p className="text-xs text-gray-500 uppercase">Temperatura</p></div></div><div className="flex items-center gap-3"><Wind className="w-8 h-8 text-gray-500" /><div><span className="text-xl font-mono font-bold text-white">{weather.wind_speed_10m}<span className="text-sm">km/h</span></span><p className="text-xs text-gray-500 uppercase">Vento</p></div></div></div>) : (<div className="flex items-center gap-2 text-gray-500 text-xs font-mono py-4"><ThermometerSun className="w-4 h-4 animate-spin" />Analisando dados atmosféricos...</div>)}</div>
                <div className="bg-[#0a0a0a] border border-emerald-900/30 rounded-xl p-5 flex-1"><h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 pb-2 border-b border-gray-800">Log Recente</h3><div className="space-y-3 font-mono text-[10px] uppercase">{sosActive && <div className="flex gap-2 animate-pulse text-red-500 font-bold"><span>{systemTime}</span><span>!!! ALERTA GERAL INICIADO !!!</span></div>}{gpsActive && <div className="flex gap-2"><span className="text-emerald-600">{systemTime}</span><span className="text-gray-400">Coordenadas GPS fixadas.</span></div>}<div className="flex gap-2"><span className="text-emerald-600">{systemTime}</span><span className="text-gray-400">Sistemas operacionais ativos.</span></div><div className="flex gap-2"><span className="text-emerald-600">14:02</span><span className="text-gray-400">Login autorizado ({agentName})</span></div></div></div>
              </div>
            </div>
          </>
        );
      case 'alerts': return (<div className="max-w-4xl mx-auto pb-10"><div className="flex items-center justify-between mb-8"><h2 className="text-2xl font-light uppercase tracking-wider flex items-center gap-3"><span className="w-1 h-8 bg-emerald-500 block shadow-[0_0_10px_#10b981]"></span>Histórico de Alertas</h2><button onClick={() => { localStorage.removeItem('vigil_alert_history'); setAlertHistory([]); }} className="text-xs text-red-500 hover:underline">Limpar Histórico</button></div><div className="bg-[#0a0a0a] border border-emerald-900/30 rounded-xl overflow-hidden">{alertHistory.length === 0 ? (<div className="p-8 text-center text-gray-500">Nenhum alerta registrado.</div>) : (<div className="divide-y divide-emerald-900/20">{alertHistory.map((alert, idx) => (<div key={idx} className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors"><div className={`p-2 rounded-full ${alert.type === 'danger' ? 'bg-red-900/20 text-red-500' : 'bg-emerald-900/20 text-emerald-500'}`}>{alert.type === 'danger' ? <Siren className="w-5 h-5" /> : <Shield className="w-5 h-5" />}</div><div className="flex-1"><p className={`font-bold text-sm ${alert.type === 'danger' ? 'text-red-400' : 'text-white'}`}>{alert.msg}</p><p className="text-xs text-gray-500 font-mono">Horário do Evento: {alert.time}</p></div></div>))}</div>)}</div></div>);
      case 'settings': return (<div className="max-w-4xl mx-auto pb-10"><h2 className="text-2xl font-light mb-8 uppercase tracking-wider flex items-center gap-3"><span className="w-1 h-8 bg-emerald-500 block shadow-[0_0_10px_#10b981]"></span>Configurações do Sistema</h2><div className="space-y-6"><div className="bg-[#0a0a0a] border border-emerald-900/30 rounded-xl p-8"><div className="flex items-center gap-4 mb-6"><div className="w-16 h-16 rounded-full bg-red-900/10 border border-red-500/30 flex items-center justify-center"><Phone className="w-8 h-8 text-red-500" /></div><div><h3 className="text-xl font-bold text-white">Contato de Resgate</h3><p className="text-gray-500 text-sm">Quem deve ser avisado no disparo do SOS?</p></div></div><div className="space-y-2"><label className="text-xs font-bold text-gray-500 uppercase">Número do WhatsApp (Com DDD)</label><input type="tel" value={emergencyPhone} onChange={(e) => setEmergencyPhone(e.target.value)} placeholder="Ex: 5511999999999" className="w-full bg-gray-900/50 border border-gray-800 rounded-lg p-3 text-white focus:border-emerald-500 outline-none font-mono" /><p className="text-[10px] text-gray-500">Coloque o código do país (55 para Brasil) sem espaços.</p></div><button onClick={saveSettings} className="mt-4 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg flex items-center gap-2 text-sm uppercase"><Save className="w-4 h-4" /> Salvar Número</button></div><div className="bg-[#0a0a0a] border border-emerald-900/30 rounded-xl p-8"><div className="flex items-center gap-4 mb-6"><div className="w-16 h-16 rounded-full bg-emerald-900/20 border border-emerald-500/30 flex items-center justify-center"><User className="w-8 h-8 text-emerald-500" /></div><div><h3 className="text-xl font-bold text-white">Perfil do Agente</h3><p className="text-gray-500 text-sm">Gerencie suas credenciais de acesso.</p></div></div><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div className="space-y-2"><label className="text-xs font-bold text-gray-500 uppercase">Nome de Guerra</label><input type="text" value={agentName} disabled className="w-full bg-gray-900/50 border border-gray-800 rounded-lg p-3 text-gray-400 cursor-not-allowed" /></div><div className="space-y-2"><label className="text-xs font-bold text-gray-500 uppercase">Email Operacional</label><input type="text" value={agentEmail} disabled className="w-full bg-gray-900/50 border border-gray-800 rounded-lg p-3 text-gray-400 cursor-not-allowed" /></div></div></div><div className="bg-[#0a0a0a] border border-emerald-900/30 rounded-xl p-8"><div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4"><Shield className="w-5 h-5 text-emerald-500" /><h3 className="font-bold text-white uppercase tracking-wider">Protocolos de Segurança</h3></div><div className="space-y-6"><div className="flex items-center justify-between p-4 bg-gray-900/30 rounded-lg border border-gray-800"><div className="flex items-center gap-3"><EyeOff className="w-5 h-5 text-gray-400" /><div><p className="font-bold text-sm">Modo Furtivo</p><p className="text-xs text-gray-500">Ocultar notificações na tela de bloqueio</p></div></div><div className="w-12 h-6 bg-gray-800 rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-4 h-4 bg-gray-600 rounded-full"></div></div></div><div className="flex items-center justify-between p-4 bg-gray-900/30 rounded-lg border border-gray-800"><div className="flex items-center gap-3"><Lock className="w-5 h-5 text-gray-400" /><div><p className="font-bold text-sm">Autenticação de Dois Fatores (2FA)</p><p className="text-xs text-gray-500">Exigir código extra ao logar</p></div></div><div className="w-12 h-6 bg-emerald-900/50 rounded-full relative cursor-pointer border border-emerald-500/30"><div className="absolute right-1 top-1 w-4 h-4 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div></div></div></div></div><div className="border border-red-900/30 bg-red-900/5 rounded-xl p-8"><div className="flex items-center gap-3 mb-4"><Trash2 className="w-5 h-5 text-red-500" /><h3 className="font-bold text-red-500 uppercase tracking-wider">Zona de Perigo</h3></div><p className="text-sm text-gray-400 mb-6">Esta ação é irreversível. Todos os seus dados de rastreamento e histórico serão apagados permanentemente.</p><button className="px-6 py-3 bg-red-600/10 text-red-500 border border-red-600/50 rounded-lg hover:bg-red-600 hover:text-white transition-all text-sm font-bold uppercase tracking-wider">Excluir Minha Conta</button></div></div></div>);
      default: return null;
    }
  };

  return (
    <div className={`flex h-screen text-white overflow-hidden font-sans transition-colors duration-1000 ${sosActive ? 'bg-[#1a0505]' : 'bg-[#050505]'}`}>
      
      {/* MENU MOBILE (NOVO!) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col p-6 animate-in fade-in slide-in-from-left duration-200 md:hidden">
            <div className="flex justify-end mb-8"><button onClick={() => setMobileMenuOpen(false)}><X className="w-8 h-8 text-white" /></button></div>
            <nav className="flex flex-col gap-4">
                <MenuButton icon={<MapIcon />} label="Monitoramento" active={activeTab === 'map'} onClick={() => { setActiveTab('map'); setMobileMenuOpen(false); }} />
                <MenuButton icon={<Bell />} label="Alertas" active={activeTab === 'alerts'} onClick={() => { setActiveTab('alerts'); setMobileMenuOpen(false); }} />
                <Link href="/share" onClick={() => setMobileMenuOpen(false)}><MenuButton icon={<Share2 />} label="Link Mágico" /></Link>
                <Link href="/safety" onClick={() => setMobileMenuOpen(false)}><MenuButton icon={<Clock />} label="Monitor Ausência" /></Link>
                <MenuButton icon={<Settings />} label="Configurações" active={activeTab === 'settings'} onClick={() => { setActiveTab('settings'); setMobileMenuOpen(false); }} />
                <div className="border-t border-gray-800 my-4"></div>
                <Link href="/login"><button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 font-bold"><LogOut className="w-5 h-5" /> DESCONECTAR</button></Link>
            </nav>
        </div>
      )}

      {/* SIDEBAR DESKTOP (MANTIDA) */}
      <aside className="w-64 bg-[#0a0a0a] border-r border-emerald-900/30 hidden md:flex flex-col z-20"><div className="p-6 flex items-center gap-3 border-b border-emerald-900/30"><div className={`w-8 h-8 rounded flex items-center justify-center border ${sosActive ? 'bg-red-500/20 border-red-500 animate-pulse' : 'bg-emerald-500/20 border-emerald-500/50'}`}>{sosActive ? <Siren className="w-5 h-5 text-red-500" /> : <Shield className="w-5 h-5 text-emerald-500" />}</div><span className="font-bold tracking-widest text-lg">VIGIL<span className={sosActive ? "text-red-500" : "text-emerald-500"}>OPS</span></span></div><nav className="flex-1 p-4 space-y-2"><MenuButton icon={<MapIcon />} label="Monitoramento" active={activeTab === 'map'} onClick={() => setActiveTab('map')} alert={sosActive} /><MenuButton icon={<Bell />} label={`Alertas (${alertHistory.filter(a => a.type === 'danger').length})`} active={activeTab === 'alerts'} onClick={() => setActiveTab('alerts')} alert={sosActive} /><Link href="/share" className="block"><MenuButton icon={<Share2 />} label="Link Mágico" alert={sosActive} /></Link><Link href="/safety" className="block"><MenuButton icon={<Clock />} label="Monitor Ausência" alert={sosActive} /></Link><div className="pt-4 mt-4 border-t border-emerald-900/20"><MenuButton icon={<Settings />} label="Configurações" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} alert={sosActive} /></div></nav><div className="p-4 border-t border-emerald-900/30 bg-emerald-900/5"><div className="flex items-center gap-3 mb-4"><div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${sosActive ? 'bg-red-700 animate-pulse' : 'bg-emerald-700'}`}>OP</div><div><p className="text-sm font-bold">{agentName}</p><p className={`text-xs ${sosActive ? 'text-red-500 font-bold' : 'text-emerald-500/70'}`}>{sosActive ? 'EMERGÊNCIA' : 'Status: Online'}</p></div></div><Link href="/login"><button className="w-full flex items-center justify-center gap-2 text-xs uppercase tracking-widest p-2 rounded hover:bg-red-900/20 hover:text-red-500 transition-colors border border-transparent hover:border-red-900/50"><LogOut className="w-4 h-4" /> Desconectar</button></Link></div></aside>
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <div className={`absolute inset-0 bg-[size:40px_40px] pointer-events-none transition-colors duration-500 ${sosActive ? 'bg-[linear-gradient(rgba(220,38,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.1)_1px,transparent_1px)]' : 'bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)]'}`} />
        <header className="h-16 border-b border-emerald-900/30 flex items-center justify-between px-6 bg-[#0a0a0a]/50 backdrop-blur-sm z-10">
            
            {/* BOTÃO MOBILE (NOVO!) */}
            <div className="md:hidden flex items-center gap-2">
                <button onClick={() => setMobileMenuOpen(true)} className="text-emerald-500"><MenuIcon className="w-6 h-6" /></button>
                <Shield className="w-6 h-6 text-emerald-500" /><span className="font-bold">VIGIL</span>
            </div>

            <div className="hidden md:flex flex-1 justify-center">{isListening && (<div className="flex items-center gap-2 text-emerald-500 bg-emerald-900/20 px-4 py-1 rounded-full border border-emerald-500/50 animate-pulse"><div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div><span className="text-xs font-mono font-bold tracking-widest">OUVINDO...</span></div>)}{aiFeedback && !isListening && (<div className="flex items-center gap-2 text-emerald-400 bg-emerald-900/10 px-4 py-1 rounded-full border border-emerald-900/30"><span className="text-xs font-mono tracking-widest">{aiFeedback}</span></div>)}</div>
            <div className="flex items-center gap-6 ml-auto">
                {sosActive && <div className="text-red-500 font-bold animate-pulse tracking-widest mr-4 hidden md:block">EMERGÊNCIA</div>}
                <button onClick={toggleFullScreen} className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white border border-emerald-900/30 hover:border-emerald-500 transition-all hidden md:block" title="Tela Cheia">{isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}</button>
                <button onClick={toggleVoiceCommand} className={`p-2 rounded-full transition-all hover:scale-110 ${isListening ? 'bg-emerald-500 text-black shadow-[0_0_15px_#10b981]' : 'bg-gray-800 text-emerald-500 border border-emerald-900/50 hover:border-emerald-500'}`} title="Comando de Voz (VIGIL AI)">{isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}</button>
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400 border-r border-gray-800 pr-6 mr-2"><Clock className="w-3 h-3" /> {systemTime}</div>
                <div className="flex items-center gap-4 text-gray-500"><div className="flex items-center gap-2" title="Tipo de Conexão"><Signal className={`w-4 h-4 ${sosActive ? 'text-red-500' : 'text-emerald-500'}`} /> <span className="text-xs font-mono">{networkType}</span></div><div className="flex items-center gap-2" title={`Bateria: ${batteryLevel}% ${isCharging ? '(Carregando)' : ''}`}>{isCharging ? <Zap className="w-4 h-4 text-yellow-500 animate-pulse" /> : <Battery className={`w-4 h-4 ${batteryLevel < 20 ? 'text-red-500' : 'text-gray-400'}`} />} <span className={`text-xs font-mono ${batteryLevel < 20 ? 'text-red-500 font-bold' : 'text-gray-400'}`}>{batteryLevel}%</span></div></div>
            </div>
        </header>
        <div className="flex-1 p-6 overflow-y-auto z-10">{renderContent()}</div>
      </main>
    </div>
  );
}
// Botão Menu
function MenuButton({ icon, label, active = false, onClick, alert = false }: { icon: any, label: string, active?: boolean, onClick?: () => void, alert?: boolean }) {
  return (<button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${active ? (alert ? 'bg-red-900/30 text-red-500 border border-red-500' : 'bg-emerald-600/10 text-emerald-400 border border-emerald-600/30') : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}><div className={`${active ? (alert ? 'text-red-500' : 'text-emerald-400') : 'text-gray-500 group-hover:text-white'}`}>{icon}</div><span className="text-sm font-medium">{label}</span>{active && <div className={`ml-auto w-1.5 h-1.5 rounded-full shadow-[0_0_8px] ${alert ? 'bg-red-500 shadow-red-500' : 'bg-emerald-400 shadow-emerald-400'}`}></div>}</button>);
}