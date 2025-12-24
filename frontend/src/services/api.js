import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

export const api = {
  getRegions: async () => {
    const response = await axios.get(`${API_URL}/regions/`);
    return response.data;
  },
  getItems: async () => {
    const response = await axios.get(`${API_URL}/items/`);
    return response.data;
  },
  getInventory: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.region_type) params.append('region_type', filters.region_type);
    if (filters.min_stock) params.append('min_stock', filters.min_stock);
    
    const response = await axios.get(`${API_URL}/inventory/?${params.toString()}`);
    return response.data;
  },
  simulateCrisis: async () => {
    const response = await axios.post(`${API_URL}/simulation/crisis`);
    return response.data;
  },
  sendSOS: async (data) => {
    const response = await axios.post(`${API_URL}/sos/?region_id=${data.region_id}&message=${data.message}`);
    return response.data;
  }
};
