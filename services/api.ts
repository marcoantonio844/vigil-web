import axios from 'axios';

// Aqui definimos onde está seu cérebro (Backend no Render)
const api = axios.create({
  baseURL: 'https://vigil-api.onrender.com', 
  // Se quiser testar com o backend rodando no seu PC, troque por: 'http://localhost:3000'
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptador: Adiciona o "Crachá" (Token) em toda requisição se você estiver logado
api.interceptors.request.use(async (config) => {
  // Vamos salvar o token no navegador com o nome 'vigil_token'
  const token = typeof window !== 'undefined' ? localStorage.getItem('vigil_token') : null;
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;