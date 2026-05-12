import React from 'react';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/h_1.png" 
          alt="Private Chef working" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full mt-20">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
            Exquisite Private Dining, Tailored to You
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-lg">
            Experience the ultimate culinary journey with our curated private chefs.
          </p>
        </div>

        {/* Search Bar Container */}
        <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl flex flex-col md:flex-row items-center gap-4 max-w-5xl">
          
          <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-200">
            <MapPin className="text-gray-400 shrink-0" size={20} />
            <div className="flex flex-col w-full">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</span>
              <input type="text" placeholder="Where to?" className="w-full bg-transparent border-none outline-none text-primary-900 placeholder:text-gray-400 focus:ring-0 p-0 text-sm" />
            </div>
          </div>

          <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-200">
            <Calendar className="text-gray-400 shrink-0" size={20} />
            <div className="flex flex-col w-full">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</span>
              <input type="date" className="w-full bg-transparent border-none outline-none text-primary-900 placeholder:text-gray-400 focus:ring-0 p-0 text-sm cursor-pointer" />
            </div>
          </div>

          <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-200">
            <Users className="text-gray-400 shrink-0" size={20} />
            <div className="flex flex-col w-full">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Guests</span>
              <input type="number" min="1" placeholder="Add guests" className="w-full bg-transparent border-none outline-none text-primary-900 placeholder:text-gray-400 focus:ring-0 p-0 text-sm" />
            </div>
          </div>

          <div className="flex-1 w-full flex items-center gap-3 px-4 py-2">
            <Search className="text-gray-400 shrink-0" size={20} />
            <div className="flex flex-col w-full">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Event Type</span>
              <select className="w-full bg-transparent border-none outline-none text-primary-900 placeholder:text-gray-400 focus:ring-0 p-0 text-sm cursor-pointer appearance-none">
                <option value="" disabled selected>Select event</option>
                <option value="private-dinner">Private Dinner</option>
                <option value="corporate">Corporate Event</option>
                <option value="party">Party / Celebration</option>
                <option value="cooking-class">Cooking Class</option>
              </select>
            </div>
          </div>

          <Button variant="primary" className="w-full md:w-auto h-14 px-8 rounded-xl shrink-0 gap-2 font-semibold">
            <Search size={18} />
            Find a Chef
          </Button>
          
        </div>
      </div>
    </section>
  );
}
