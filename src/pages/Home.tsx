import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CITIES, RESTAURANTS } from '../data/mock';
import RestaurantCard from '../components/RestaurantCard';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Dining" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-950/40" />
        </div>
        
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto mt-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="block text-sm uppercase tracking-[0.3em] mb-6 text-stone-200"
          >
            The Art of Gastronomy
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-8"
          >
            Discover Extraordinary Dining
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link 
              to="/restaurants" 
              className="inline-flex items-center gap-2 border border-white/50 px-8 py-4 hover:bg-white hover:text-stone-900 transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Explore Collection <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Cities */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-serif text-4xl text-stone-900 mb-4">Culinary Capitals</h2>
            <p className="text-stone-500 max-w-md">Explore the world's most vibrant food scenes, from historic European streets to bustling Asian metropolises.</p>
          </div>
          <Link to="/destinations" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest hover:text-gold-600 transition-colors">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CITIES.slice(0, 4).map((city, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={city.id} 
              className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
            >
              <img src={city.image} alt={city.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-serif text-2xl text-white mb-1">{city.name}</h3>
                <p className="text-stone-300 text-sm">{city.country}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Restaurants */}
      <section className="py-32 px-6 md:px-12 bg-stone-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-sm uppercase tracking-widest text-stone-500 mb-4 block">Curated Selection</span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-900">Trending Now</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {RESTAURANTS.slice(0, 3).map((restaurant, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={restaurant.id}
              >
                <RestaurantCard restaurant={restaurant} />
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link 
              to="/restaurants" 
              className="inline-block border border-stone-900 text-stone-900 px-8 py-4 hover:bg-stone-900 hover:text-white transition-all duration-300 uppercase tracking-widest text-sm"
            >
              View All Restaurants
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
