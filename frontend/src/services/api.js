import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

export async function fetchSales(params) {
  const res = await axios.get(`${API_BASE_URL}/api/sales`, { params });
  return res.data;
}

export async function fetchFilterOptions() {
  const res = await axios.get(`${API_BASE_URL}/api/sales/filters`);
  return res.data;
}
