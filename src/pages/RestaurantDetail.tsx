import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Phone, BookmarkPlus } from 'lucide-react';
import { RESTAURANTS } from '../data/mock';

export default function RestaurantDetail() {
  const { id } = useParams();
  const restaurant = RESTAURANTS.find(r => r.id === id) || RESTAURANTS[0];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Image */}
      <div className="h-[60vh] md:h-[70vh] w-full relative">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-900/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            <div className="flex items-center gap-4 mb-4 text-sm uppercase tracking-widest text-stone-300">
              <span>{restaurant.city}</span>
              <span>•</span>
              <span>{restaurant.cuisine}</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl mb-6">{restaurant.name}</h1>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full">
                <Star className="fill-gold-500 text-gold-500" size={18} />
                <span className="font-medium">{restaurant.rating}</span>
              </div>
              <span className="text-lg">{restaurant.price}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-16">
          <section>
            <h2 className="font-serif text-3xl text-stone-900 mb-6">About</h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              {restaurant.description}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-stone-900 mb-6">Highlights</h2>
            <div className="flex flex-wrap gap-3">
              {restaurant.features.map(feature => (
                <span key={feature} className="px-4 py-2 border border-stone-200 rounded-full text-sm text-stone-600">
                  {feature}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-stone-900 mb-8">Guest Reviews</h2>
            <div className="space-y-8">
              {restaurant.reviews.map(review => (
                <div key={review.id} className="border-b border-stone-200 pb-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-medium text-stone-900">{review.user}</span>
                    <div className="flex text-gold-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-stone-600 italic">"{review.comment}"</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="bg-white p-8 border border-stone-200 shadow-sm">
            <button className="w-full bg-stone-900 text-white py-4 uppercase tracking-widest text-sm hover:bg-stone-800 transition-colors mb-4">
              Request Reservation
            </button>
            <button className="w-full border border-stone-300 text-stone-900 py-4 uppercase tracking-widest text-sm hover:bg-stone-50 transition-colors flex items-center justify-center gap-2">
              <BookmarkPlus size={18} /> Save to Collection
            </button>
          </div>

          <div className="bg-white p-8 border border-stone-200 shadow-sm space-y-6">
            <h3 className="font-serif text-xl text-stone-900">Information</h3>
            
            <div className="flex gap-4 text-stone-600">
              <MapPin className="shrink-0 text-stone-400" />
              <p className="text-sm">{restaurant.address}</p>
            </div>
            
            <div className="flex gap-4 text-stone-600">
              <Clock className="shrink-0 text-stone-400" />
              <div className="text-sm">
                <p>Tue - Sat: 19:00 - 23:00</p>
                <p>Sun - Mon: Closed</p>
              </div>
            </div>

            <div className="flex gap-4 text-stone-600">
              <Phone className="shrink-0 text-stone-400" />
              <p className="text-sm">+1 234 567 8900</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
