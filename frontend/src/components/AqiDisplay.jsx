import React from 'react';
import { Wind } from 'lucide-react';

const AqiDisplay = ({ data }) => {
  if (!data) return null;

  const { aqi, category, color, prominentPollutant, location, coord } = data;

  // A sleek glassmorphism card
  return (
    <div className="relative overflow-hidden rounded-3xl p-8 md:p-10 text-white shadow-2xl transition-all duration-500 hover:shadow-3xl"
         style={{ background: `linear-gradient(135deg, ${color}cc, ${color}99)` }}>
      
      {/* Decorative background shape */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/20 rounded-full blur-3xl mix-blend-overlay pointer-events-none transition-transform duration-700 hover:scale-110"></div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/80 mb-2 flex items-center gap-2">
            <Wind size={18} />
            Air Quality Index
          </h2>
          <div className="flex items-baseline gap-4">
            <span className="text-8xl font-black tracking-tighter drop-shadow-lg">{aqi}</span>
            <span className="text-3xl font-light opacity-95">{category}</span>
          </div>
          <div className="mt-5 text-white/90 font-medium text-lg">
            Primary Pollutant: <span className="px-3 py-1 bg-white/20 rounded-lg uppercase font-bold ml-2 backdrop-blur-sm shadow-sm">{prominentPollutant || 'None'}</span>
          </div>
        </div>
        
        <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 w-full md:w-auto shadow-inner">
          <div className="text-xs text-white/70 uppercase tracking-widest mb-2 font-bold">Monitored Location</div>
          <div className="text-xl font-medium leading-tight max-w-[200px]">
            {location ? `${location.name}, ${location.state || ''} ${location.country}` : `Coord: ${coord.lat.toFixed(4)}, ${coord.lon.toFixed(4)}`}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AqiDisplay;
