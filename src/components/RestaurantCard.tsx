import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  restaurant: {
    id: string;
    name: string;
    city: string;
    cuisine: string;
    rating: number;
    price: string;
    image: string;
  };
}

export default function RestaurantCard({ restaurant }: Props) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <Link to={`/restaurants/${restaurant.id}`}>
        <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-stone-200">
          <img 
            src={restaurant.image} 
            alt={restaurant.name} 
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-serif text-xl text-stone-900 group-hover:text-gold-600 transition-colors">
              {restaurant.name}
            </h3>
            <p className="text-sm text-stone-500 mt-1 flex items-center gap-1">
              <MapPin size={14} /> {restaurant.city}
            </p>
            <p className="text-sm text-stone-500 mt-1">{restaurant.cuisine} • {restaurant.price}</p>
          </div>
          <div className="flex items-center gap-1 bg-stone-100 px-2 py-1 rounded text-sm font-medium">
            <Star size={14} className="fill-gold-500 text-gold-500" />
            {restaurant.rating}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
