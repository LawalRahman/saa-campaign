import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Biography', href: '/biography' },
    { name: '7-Point Agenda', href: '/#agenda' },
    { name: 'Blog', href: '/blog' },
    { name: 'Media', href: '/#media' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-apc-green rounded-lg flex items-center justify-center text-white font-bold text-xl">
            SA
          </div>
          <div className="flex flex-col">
            <span className={`font-display font-bold leading-none ${isScrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>
              Senator Alli
            </span>
            <span className={`text-[10px] font-semibold tracking-widest uppercase opacity-80 ${isScrolled ? 'text-apc-green' : 'text-apc-green md:text-white/80'}`}>
              For Governor 2027
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-medium transition-colors hover:text-apc-green ${
                isScrolled ? 'text-slate-600' : 'text-white/90'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button className="bg-apc-green text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-apc-green-light transition-all">
            Join Movement
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="flex items-center justify-between text-lg font-medium text-slate-700 hover:text-apc-green py-2 border-b border-slate-50 last:border-0"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ))}
              <button className="mt-4 w-full bg-apc-green text-white py-4 rounded-xl font-bold shadow-lg shadow-apc-green/20">
                Join Movement
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
