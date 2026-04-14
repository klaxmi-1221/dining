import React from 'react';
import { motion } from 'framer-motion';
import { CITIES } from '../data/mock';

export default function CityGuide() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16 text-center max-w-2xl mx-auto">
        <h1 className="font-serif text-5xl md:text-6xl text-stone-900 mb-6">Destinations</h1>
        <p className="text-stone-500 text-lg">
          Discover our curated guides to the world's most exciting culinary destinations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {CITIES.map((city, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={city.id} 
            className="group cursor-pointer"
          >
            <div className="relative aspect-[16/9] overflow-hidden mb-6">
              <img 
                src={city.image} 
                alt={city.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
            <h2 className="font-serif text-3xl text-stone-900 mb-2 group-hover:text-gold-600 transition-colors">
              {city.name}, {city.country}
            </h2>
            <p className="text-stone-500 leading-relaxed">
              {city.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
