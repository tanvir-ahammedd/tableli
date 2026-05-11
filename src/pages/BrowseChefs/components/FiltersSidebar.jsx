import React, { useState } from 'react';

export default function FiltersSidebar() {
  const [activeExperiences, setActiveExperiences] = useState(['10+ Years']);

  const toggleExperience = (exp) => {
    if (activeExperiences.includes(exp)) {
      setActiveExperiences(activeExperiences.filter(e => e !== exp));
    } else {
      setActiveExperiences([...activeExperiences, exp]);
    }
  };

  return (
    <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-8">
      {/* Location */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Location</h4>
        <input 
          type="text" 
          list="location-options"
          placeholder="Enter location..."
          defaultValue="New York City, NY"
          className="w-full bg-transparent border-b border-gray-300 outline-none text-primary-900 focus:border-primary-900 py-2 text-sm" 
        />
        <datalist id="location-options">
          <option value="New York City, NY" />
          <option value="Los Angeles, CA" />
          <option value="Miami, FL" />
          <option value="London, UK" />
          <option value="Paris, France" />
          <option value="Dubai, UAE" />
        </datalist>
      </div>

      {/* Cuisine */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Cuisine</h4>
        <div className="flex flex-col gap-3">
          {['French Contemporary', 'Modern Japanese', 'Italian Heritage', 'Molecular Gastronomy'].map((cuisine, idx) => (
            <label key={cuisine} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                defaultChecked={idx === 0}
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
          defaultValue="450" 
          className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-900 mb-2" 
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>$100</span>
          <span className="text-primary-900 font-medium">$450+ per guest</span>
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
            const isActive = activeExperiences.includes(exp);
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
