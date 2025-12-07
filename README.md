# 🛡️ VIGIL OPS - Tactical Surveillance Platform

> **Status:** v1.0 (Stable) | **Tipo:** PWA (Progressive Web App)

O **VIGIL OPS** é uma aplicação web de segurança pessoal desenvolvida para transformar qualquer smartphone ou computador em uma Central de Comando Tática. O sistema utiliza sensores nativos do dispositivo (GPS, Câmera, Microfone, Giroscópio, Bateria) para fornecer consciência situacional e resposta rápida em emergências.

![VIGIL OPS Dashboard](https://via.placeholder.com/800x400?text=Preview+do+Dashboard) 
*(Dica: Depois você pode trocar esse link por um print real da sua tela)*

## 🚀 Funcionalidades de Elite

### 🛰️ Monitoramento & Rastreamento
- **Mapa Tático em Tempo Real:** Integração com Leaflet/OpenStreetMap com tema "Dark Matter".
- **GPS de Alta Precisão:** Rastreamento contínuo com atualização dinâmica de coordenadas.
- **Geo-fencing:** Visualização de zonas de perigo e áreas seguras no mapa.
- **Link Mágico:** Compartilhamento de localização ao vivo via link seguro (expirável).

### 🚨 Protocolos de Segurança (SOS)
- **Modo Pânico:** Botão de acionamento rápido com contagem regressiva.
- **Feedback por Voz (TTS):** O sistema fala com o usuário ("Mantenha a calma, ajuda enviada").
- **Integração WhatsApp:** Disparo automático de localização para contatos de emergência pré-configurados.
- **Monitor de Ausência (Dead Man's Switch):** Timer que dispara alerta se o usuário não fizer check-in.

### 💻 Interface Tática (Dashboard)
- **VIGIL AI (Comandos de Voz):** Controle o sistema falando ("Ativar Alerta", "Status", "Mapa").
- **Câmera Tática:** Feed de vídeo ao vivo com filtros de visão noturna e sobreposição de dados (HUD).
- **Telemetria Real:** Leitura de nível de bateria, tipo de conexão (4G/5G/Wifi) e relógio do sistema.
- **Radar Meteorológico:** Dados de clima em tempo real baseados na localização atual.

### 📱 Tecnologia PWA
- **Instalável:** Funciona como aplicativo nativo (Android/iOS/Windows).
- **Imersivo:** Modo Tela Cheia e persistência de dados local (LocalStorage).

---

## 🛠️ Tech Stack (Tecnologias)

* **Core:** [Next.js 14](https://nextjs.org/) (React)
* **Estilização:** [Tailwind CSS](https://tailwindcss.com/) (Design Responsivo & Animações)
* **Mapas:** React Leaflet & CartoDB
* **Sensores & APIs:**
    * Geolocation API (GPS)
    * Web Speech API (Reconhecimento de Voz e Fala)
    * MediaDevices API (Câmera)
    * Battery Status API & Network Information API
* **Deploy:** Vercel

---

## ⚠️ Nota Legal
Este projeto foi desenvolvido para fins de estudo e segurança pessoal. O autor não se responsabiliza pelo uso indevido das ferramentas de monitoramento.

---
*Desenvolvido por [Marco Antonio Santana]*