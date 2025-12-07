'use client';

import { useEffect } from 'react';

export default function PwaRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => console.log('VIGIL SW registrado:', reg))
        .catch((err) => console.log('Erro SW:', err));
    }
  }, []);

  return null; // Este componente não desenha nada na tela, só roda a lógica
}