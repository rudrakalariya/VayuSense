import React from 'react';
import { Search, MapPin } from 'lucide-react';
import CitySelect from './CitySelect';

const SearchBar = ({ onSearch, onLocate, isLoading }) => {
  const [query, setQuery] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 group">
          <CitySelect value={query} onChange={setQuery} />
        </div>
        <button
          type="submit"
          disabled={!query.trim() || isLoading}
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 flex items-center justify-center cursor-pointer"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            'Check AQI'
          )}
        </button>
      </form>
      
      <div className="flex items-center justify-center">
        <button
          onClick={onLocate}
          type="button"
          className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors py-2 px-4 rounded-full hover:bg-blue-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <MapPin size={16} />
          Use my current location
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
