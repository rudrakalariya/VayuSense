const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');
const { calculateIndianAQI } = require('./utils/aqiCalculator');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

// Mock data generator for when the API key is still activating
const generateMockData = (lat, lon, q) => {
  const mockComponents = { pm2_5: 145, pm10: 210, no2: 55, o3: 40, co: 1200, so2: 25, nh3: 15 };
  const aqiData = calculateIndianAQI(mockComponents);
  return {
    coord: { lat: lat || 28.6139, lon: lon || 77.2090 },
    location: { name: q || 'Mock City (API Key Activating...)', state: 'Wait ~30 mins', country: 'IN', lat: lat || 28.61, lon: lon || 77.2 },
    ...aqiData,
    isMock: true
  };
};

// Endpoint: Get AQI by Coordinates
app.get('/api/aqi', async (req, res) => {
  const { lat, lon } = req.query;
  try {
    if (!lat || !lon) {
      return res.status(400).json({ error: 'Latitude (lat) and Longitude (lon) are required' });
    }

    // Fetch pollution data from OpenWeather API
    const pollutionRes = await axios.get(`http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}`);
    const data = pollutionRes.data.list[0];

    const components = data.components;
    const aqiData = calculateIndianAQI(components);

    res.json({
      coord: { lat: parseFloat(lat), lon: parseFloat(lon) },
      ...aqiData
    });

  } catch (error) {
    if (error.response?.status === 401) {
      console.log('OpenWeather API Key is still activating. Serving mock data.');
      return res.json(generateMockData(lat, lon, null));
    }
    console.error('Error fetching AQI data:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch AQI data' });
  }
});

// Endpoint: Search City and Get AQI
app.get('/api/city', async (req, res) => {
  const { q } = req.query;
  try {
    if (!q) {
      return res.status(400).json({ error: 'City query (q) is required' });
    }

    // Geocode city to coords
    const geoRes = await axios.get(`http://api.openweathermap.org/geo/1.0/direct?q=${q}&limit=1&appid=${OPENWEATHER_API_KEY}`);
    
    if (geoRes.data.length === 0) {
      return res.status(404).json({ error: 'City not found' });
    }

    const { lat, lon, name, state, country } = geoRes.data[0];

    // Fetch pollution data using coords
    const pollutionRes = await axios.get(`http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}`);
    const data = pollutionRes.data.list[0];

    const components = data.components;
    const aqiData = calculateIndianAQI(components);

    res.json({
      location: { name, state, country, lat, lon },
      ...aqiData
    });

  } catch (error) {
    if (error.response?.status === 401) {
      console.log('OpenWeather API Key is still activating. Serving mock data.');
      return res.json(generateMockData(null, null, q));
    }
    console.error('Error fetching city data:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch city data' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
