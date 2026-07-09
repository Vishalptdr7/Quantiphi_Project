import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5174/api',
  timeout: 8000,
});

export const fetchProducts = async () => {
  const response = await apiClient.get('/products');
  return response.data.products;
};
