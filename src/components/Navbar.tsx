import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navClasses = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
  }`;

  const textClasses = isScrolled || location.pathname !== '/' ? 'text-stone-900' : 'text-white';

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className={`font-serif text-2xl tracking-widest ${textClasses}`}>
          LUMIÈRE
        </Link>

        {/* Desktop Nav */}
        <div className={`hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest ${textClasses}`}>
          <Link to="/destinations" className="hover:text-gold-500 transition-colors">Destinations</Link>
          <Link to="/restaurants" className="hover:text-gold-500 transition-colors">Restaurants</Link>
          <Link to="/journal" className="hover:text-gold-500 transition-colors">Journal</Link>
        </div>

        <div className={`hidden md:flex items-center space-x-6 ${textClasses}`}>
          <button className="hover:text-gold-500 transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <Link to="/dashboard" className="hover:text-gold-500 transition-colors">
            <User size={20} strokeWidth={1.5} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 relative"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X size={24} className="text-stone-900" strokeWidth={1.5} />
          ) : (
            <Menu size={24} className={textClasses} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-stone-50 flex flex-col items-center justify-center space-y-8 text-xl font-serif text-stone-900"
          >
            <Link to="/destinations" className="hover:text-gold-600">Destinations</Link>
            <Link to="/restaurants" className="hover:text-gold-600">Restaurants</Link>
            <Link to="/journal" className="hover:text-gold-600">Journal</Link>
            <Link to="/dashboard" className="hover:text-gold-600">My Profile</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
