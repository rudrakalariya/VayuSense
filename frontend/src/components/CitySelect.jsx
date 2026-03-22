import React, { useState, useEffect, useRef } from 'react';
import { City } from 'country-state-city';
import { Check, ChevronDown, Search } from 'lucide-react';

const cities = City.getCitiesOfCountry('IN');

const CitySelect = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 100);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between pl-11 pr-4 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
      >
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400 transition-colors" />
        </div>
        <span className={`text-lg truncate ${value ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
          {value || 'Search for an Indian city (e.g. Delhi, Mumbai)...'}
        </span>
        <div className="pl-2">
          <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white/90 dark:bg-slate-800/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-3 border-b border-slate-100 dark:border-slate-700/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text"
                autoFocus
                placeholder="Type to search cities..."
                className="w-full pl-9 pr-4 py-2.5 bg-slate-100 dark:bg-slate-900/50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <ul className="max-h-64 overflow-y-auto py-2 scroll-smooth scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600">
            {filteredCities.length > 0 ? (
              filteredCities.map((city, idx) => (
                <li
                  key={`${city.name}-${idx}`}
                  onClick={() => {
                    onChange(city.name);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className="w-full px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="text-base font-medium text-slate-900 dark:text-white">{city.name}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{city.stateCode}</span>
                  </div>
                  {value === city.name && (
                    <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  )}
                </li>
              ))
            ) : (
              <li className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                No cities found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CitySelect;
