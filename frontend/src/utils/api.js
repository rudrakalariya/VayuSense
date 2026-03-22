import axios from 'axios';

// Make sure to match the backend port in server.js
const API_URL = 'http://localhost:5000/api';

export const fetchAqiByCoords = async (lat, lon) => {
  const res = await axios.get(`${API_URL}/aqi?lat=${lat}&lon=${lon}`);
  return res.data;
};

export const fetchAqiByCity = async (city) => {
  const res = await axios.get(`${API_URL}/city?q=${city}`);
  return res.data;
};
