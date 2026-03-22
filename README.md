# VayuSense - India AQI Tracker 🍃

A full-stack web application designed to track and visualize the Air Quality Index (AQI) of Indian cities accurately based on the Central Pollution Control Board (CPCB) standards. Features an eye-catching, responsive UI using React, Vite, and Tailwind CSS v4, with a Node.js Express backend serving OpenWeather API data.

## Features ✨

- **Accurate Indian AQI Calculation**: Computes AQI natively using CPCB standards from raw pollutant data (PM2.5, PM10, NO2, SO2, CO, O3, NH3).
- **Auto-Location Detection**: Instantly checks air quality using HTML5 Geolocation.
- **City Search**: Easily search for any Indian city by name.
- **Pollutant Breakdown**: Beautiful `Recharts` visualizations showing individual pollutant severity.
- **Dark Mode**: Seamless toggle between sleek light and dark themes.

---

## Getting Started 🚀

### 1. Prerequisites
- Node.js (v18+ recommended)
- OpenWeather API Key (Free tier available)

### 2. Backend Setup
Navigate to the `backend` folder:
```bash
cd backend
npm install
```
Configure your environment variables. Rename `.env.example` to `.env` and add your OpenWeather API key:
```ini
PORT=5000
OPENWEATHER_API_KEY=your_openweather_api_key_here
```
Start the backend server:
```bash
npm run dev
# Server starts on http://localhost:5000
```

### 3. Frontend Setup
Open a new terminal and navigate to the `frontend` folder:
```bash
cd frontend
npm install
```
Start the Vite development server:
```bash
npm run dev
# App runs on http://localhost:5173
```

---
## Tech Stack 🛠️
- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide React, Recharts, Axios.
- **Backend**: Node.js, Express, Axios, dotenv.

## License
MIT
