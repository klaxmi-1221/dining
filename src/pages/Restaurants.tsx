import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { RESTAURANTS } from '../data/mock';
import RestaurantCard from '../components/RestaurantCard';

export default function Restaurants() {
  const [activeCity, setActiveCity] = useState('All');
  
  const cities = ['All', 'Paris', 'Tokyo', 'Rome', 'New York'];
  
  const filteredRestaurants = activeCity === 'All' 
    ? RESTAURANTS 
    : RESTAURANTS.filter(r => r.city === activeCity);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-stone-200 pb-8">
        <div>
          <h1 className="font-serif text-5xl text-stone-900 mb-4">The Collection</h1>
          <p className="text-stone-500">Showing {filteredRestaurants.length} exceptional dining experiences.</p>
        </div>
        
        <div className="flex items-center gap-4 mt-6 md:mt-0">
          <button className="flex items-center gap-2 text-sm uppercase tracking-widest border border-stone-300 px-4 py-2 hover:bg-stone-100 transition-colors">
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="sticky top-32">
            <h3 className="font-serif text-xl mb-6">Destinations</h3>
            <ul className="space-y-3">
              {cities.map(city => (
                <li key={city}>
                  <button 
                    onClick={() => setActiveCity(city)}
                    className={`text-sm transition-colors ${activeCity === city ? 'text-gold-600 font-medium' : 'text-stone-500 hover:text-stone-900'}`}
                  >
                    {city}
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="font-serif text-xl mt-10 mb-6">Cuisine</h3>
            <ul className="space-y-3 text-sm text-stone-500">
              <li><button className="hover:text-stone-900">French</button></li>
              <li><button className="hover:text-stone-900">Italian</button></li>
              <li><button className="hover:text-stone-900">Japanese</button></li>
              <li><button className="hover:text-stone-900">Seafood</button></li>
            </ul>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredRestaurants.map((restaurant, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={restaurant.id}
            >
              <RestaurantCard restaurant={restaurant} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
