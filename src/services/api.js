import axios from 'axios';

const API_BASE_URL = 'https://krushisarjana-backend.vercel.app/api';
const PREDICTION_API_URL = 'https://voice-krushisarjana-2.onrender.com/predict';
const PROFIT_API_URL = 'https://evoprox-kisan-ai.hf.space/crop-price/';

const API = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  login: async (email, password) => {
    try {
      const response = await API.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Login failed';
      throw new Error(message);
    }
  },
  register: async (userData) => {
    try {
      const response = await API.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Registration failed';
      throw new Error(message);
    }
  },
  getUser: async (id, token) => {
    const response = await API.get(`/auth/user/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export const agricultureAPI = {
  // Products
  getAllProducts: async () => {
    try {
      const response = await API.get('/products/all-products');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch products');
    }
  },
  addProduct: async (formData, token) => {
    try {
      const response = await API.post('/products/add-product', formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}` 
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to add product');
    }
  },
  // Orders
  getUserOrders: async (userId) => {
    try {
      const response = await API.get(`/orders/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch orders');
    }
  },
  createOrder: async (orderData, token) => {
    try {
      const response = await API.post('/orders/create-order', orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create order');
    }
  },
  // Analysis
  getPricePrediction: async (commodity) => {
    const response = await axios.get(`${PREDICTION_API_URL}?commodity=${commodity}`);
    return response.data;
  },
  getProfitEstimation: async (crop, district) => {
    const url = new URL(PROFIT_API_URL);
    url.searchParams.append('crop_name', crop);
    if (district) url.searchParams.append('district', district);
    const response = await fetch(url);
    if (!response.ok) throw new Error('Profit prediction failed');
    return response.json();
  },
};

export default API;
