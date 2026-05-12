import React from 'react';

export default function FiltersSidebar({ filters, setFilters }) {
  
  const toggleExperience = (exp) => {
    if (filters.experiences.includes(exp)) {
      setFilters({ ...filters, experiences: filters.experiences.filter(e => e !== exp) });
    } else {
      setFilters({ ...filters, experiences: [...filters.experiences, exp] });
    }
  };

  const toggleCuisine = (cuisine) => {
    if (filters.cuisines.includes(cuisine)) {
      setFilters({ ...filters, cuisines: filters.cuisines.filter(c => c !== cuisine) });
    } else {
      setFilters({ ...filters, cuisines: [...filters.cuisines, cuisine] });
    }
  };

  const LOCATIONS = [
    "New York City, NY",
    "Los Angeles, CA",
    "Miami, FL",
    "London, UK",
    "Paris, France",
    "Dubai, UAE"
  ];

  const handleLocationKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent form submission if any
      const currentVal = filters.location.toLowerCase();
      const matches = LOCATIONS.filter(loc => loc.toLowerCase().includes(currentVal));
      
      if (matches.length === 1) {
        setFilters({ ...filters, location: matches[0] });
      }
      
      // Blur the input to hide the native datalist dropdown
      e.target.blur();
    }
  };

  return (
    <aside className="w-full lg:w-72 shrink-0 flex flex-col gap-10 lg:border-r lg:border-gray-200 lg:pr-10 lg:pb-10">
      {/* Location */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Location</h4>
        <input 
          type="text" 
          list="location-options"
          placeholder="Enter location..."
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          onKeyDown={handleLocationKeyDown}
          className="w-full bg-transparent border-b border-gray-300 outline-none text-primary-900 focus:border-primary-900 py-2 text-sm" 
        />
        <datalist id="location-options">
          {LOCATIONS.map(loc => (
            <option key={loc} value={loc} />
          ))}
        </datalist>
      </div>

      {/* Cuisine */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Cuisine</h4>
        <div className="flex flex-col gap-3">
          {['French', 'Japanese', 'Italian', 'Spanish'].map((cuisine) => (
            <label key={cuisine} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={filters.cuisines.includes(cuisine)}
                onChange={() => toggleCuisine(cuisine)}
                className="w-4 h-4 rounded-sm border-gray-300 text-primary-900 focus:ring-primary-900 cursor-pointer" 
              />
              <span className="text-sm text-primary-900">{cuisine}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Price Range</h4>
        <input 
          type="range" 
          min="100" 
          max="1000" 
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
          className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-900 mb-2" 
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>$100</span>
          <span className="text-primary-900 font-medium">Up to ${filters.maxPrice} per guest</span>
          <span>$1000</span>
        </div>
      </div>

      {/* Availability */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Availability</h4>
        <input 
          type="date" 
          className="w-full bg-transparent border-b border-gray-300 outline-none text-primary-900 focus:border-primary-900 py-2 text-sm cursor-pointer" 
        />
      </div>

      {/* Experience */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Experience</h4>
        <div className="flex flex-wrap gap-2">
          {['5-10 Years', '10+ Years', '15+ Years', 'Michelin Star'].map((exp) => {
            const isActive = filters.experiences.includes(exp);
            return (
              <button 
                key={exp} 
                onClick={() => toggleExperience(exp)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  isActive 
                    ? 'bg-primary-900 text-white border-primary-900' 
                    : 'bg-transparent text-primary-900 border-gray-300 hover:border-primary-900'
                }`}
              >
                {exp}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
