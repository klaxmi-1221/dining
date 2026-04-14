import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-20 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="font-serif text-3xl text-stone-50 tracking-widest block mb-6">
            LUMIÈRE
          </Link>
          <p className="max-w-sm text-sm leading-relaxed">
            Curating the world's finest culinary experiences. A guide for the discerning palate, celebrating gastronomy, ambiance, and impeccable service.
          </p>
        </div>
        
        <div>
          <h4 className="text-stone-50 font-serif text-lg mb-6">Explore</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/destinations" className="hover:text-stone-50 transition-colors">Destinations</Link></li>
            <li><Link to="/restaurants" className="hover:text-stone-50 transition-colors">Restaurants</Link></li>
            <li><Link to="/journal" className="hover:text-stone-50 transition-colors">Editorial Journal</Link></li>
            <li><Link to="/about" className="hover:text-stone-50 transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-stone-50 font-serif text-lg mb-6">Connect</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-stone-50 transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-stone-50 transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-stone-50 transition-colors">Newsletter</a></li>
            <li><a href="#" className="hover:text-stone-50 transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-stone-800 text-xs flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} Lumière Dining Guide. All rights reserved.</p>
        <div className="space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-stone-50">Privacy Policy</a>
          <a href="#" className="hover:text-stone-50">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
