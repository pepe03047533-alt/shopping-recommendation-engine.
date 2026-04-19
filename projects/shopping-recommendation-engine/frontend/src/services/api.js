const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const fetchBestOptions = async (category, userId = null) => {
  const params = new URLSearchParams({ category });
  if (userId) params.append('user_id', userId);
  
  const response = await fetch(`${API_URL}/best-options?${params}`);
  
  if (!response.ok) {
    throw new Error('Error al obtener recomendaciones');
  }
  
  return response.json();
};

export const fetchStores = async () => {
  const response = await fetch(`${API_URL}/stores`);
  if (!response.ok) throw new Error('Error al obtener tiendas');
  return response.json();
};

export const fetchPromotions = async () => {
  const response = await fetch(`${API_URL}/promotions`);
  if (!response.ok) throw new Error('Error al obtener promociones');
  return response.json();
};
