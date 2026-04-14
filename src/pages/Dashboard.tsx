import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Bookmark, Star, LogOut } from 'lucide-react';
import { RESTAURANTS } from '../data/mock';
import RestaurantCard from '../components/RestaurantCard';

export default function Dashboard() {
  const savedRestaurants = RESTAURANTS.slice(0, 2); // Mock saved data

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
      
      {/* Sidebar */}
      <div className="w-full md:w-64 shrink-0">
        <div className="mb-10">
          <div className="w-20 h-20 bg-stone-200 rounded-full mb-4 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <h2 className="font-serif text-2xl text-stone-900">Elena Rossi</h2>
          <p className="text-stone-500 text-sm">Member since 2024</p>
        </div>

        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-stone-100 text-stone-900 font-medium rounded-md">
            <Bookmark size={18} /> Saved Collection
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-stone-500 hover:bg-stone-50 hover:text-stone-900 rounded-md transition-colors">
            <Star size={18} /> My Reviews
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-stone-500 hover:bg-stone-50 hover:text-stone-900 rounded-md transition-colors">
            <Settings size={18} /> Settings
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-md transition-colors mt-8">
            <LogOut size={18} /> Sign Out
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <h1 className="font-serif text-4xl text-stone-900 mb-8">Saved Collection</h1>
        
        {savedRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {savedRestaurants.map((restaurant, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={restaurant.id}
              >
                <RestaurantCard restaurant={restaurant} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-stone-300 rounded-lg">
            <Bookmark className="mx-auto text-stone-300 mb-4" size={48} />
            <h3 className="font-serif text-xl text-stone-900 mb-2">No saved restaurants yet</h3>
            <p className="text-stone-500">Start exploring to build your culinary wishlist.</p>
          </div>
        )}
      </div>

    </div>
  );
}
