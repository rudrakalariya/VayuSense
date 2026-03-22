import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import AqiDisplay from './components/AqiDisplay';
import PollutantChart from './components/PollutantChart';
import { fetchAqiByCity, fetchAqiByCoords } from './utils/api';
import { Leaf, Moon, Sun } from 'lucide-react';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Initial load: Try to get user's location, else default to Delhi
    handleLocate();
    
    // Check user preference for dark mode
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchAqiByCity(city);
      setData(result);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch AQI for this city.');
    } finally {
      setLoading(false);
    }
  };

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      handleSearch('Delhi'); // Default fallback
      return;
    }

    setLoading(true);
    setError('');
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const result = await fetchAqiByCoords(latitude, longitude);
          setData(result);
        } catch (err) {
          setError('Failed to fetch AQI for your location.');
          handleSearch('Delhi');
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.warn('Geolocation error:', err);
        handleSearch('Delhi'); // Default fallback
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-700/50 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <Leaf size={24} />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-800 dark:text-white">
              Vayu<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">Sense</span>
            </h1>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-sm cursor-pointer"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Search Section */}
        <section className="text-center space-y-6 pt-4 pb-8">
          <h2 className="text-3xl md:text-5xl font-black text-slate-800 dark:text-white tracking-tight">
            Check Air Quality in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">India</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Get accurate, real-time Air Quality Index (AQI) values based on Central Pollution Control Board (CPCB) standards for any Indian city.
          </p>
          <div className="mt-8">
            <SearchBar onSearch={handleSearch} onLocate={handleLocate} isLoading={loading} />
          </div>
        </section>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 p-4 rounded-2xl flex items-center justify-center">
            {error}
          </div>
        )}

        {/* Data Display */}
        {data && !loading && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
            <AqiDisplay data={data} />
            
            <PollutantChart subIndices={data.subIndices} />
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="text-center py-8 text-slate-500 dark:text-slate-400 text-sm border-t border-slate-200 dark:border-slate-800">
        <p>Calculations strictly follow Indian CPCB standards. Data provided by OpenWeather API.</p>
      </footer>
    </div>
  );
}

export default App;
