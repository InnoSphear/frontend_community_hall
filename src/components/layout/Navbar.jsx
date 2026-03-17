import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/services/all' },
  { label: 'Contact', to: '/contact' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#020202]/80 backdrop-blur-3xl shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:py-6 text-white">
        <Link to="/" className="flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-3 z-50 relative">
          <span className="text-xl md:text-2xl font-serif text-tarunai-gold tracking-widest drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">Tarunai</span>
          <span className="text-[8px] md:text-[10px] font-light tracking-[0.5em] uppercase text-white/80">Plaza & Resorts</span>
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-8 text-[11px] tracking-[0.4em] uppercase md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition-colors duration-500 relative group ${isActive ? 'text-tarunai-gold' : 'text-white hover:text-tarunai-gold'}`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.div layoutId="navbar-indicator" className="absolute -bottom-2 left-0 right-0 h-[1px] bg-tarunai-gold shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:block">
          <Link to="/contact">
            <Button variant="outline" className="px-8 py-3 text-[10px] tracking-[0.4em] hover:bg-tarunai-gold hover:text-black transition-all duration-500">
              Contact Concierge
            </Button>
          </Link>
        </div>
        
        {/* Mobile Hamburger Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 z-50 relative focus:outline-none"
          aria-label="Toggle Menu"
        >
          <span className={`bg-tarunai-gold block transition-all duration-300 ease-out h-[1px] w-6 rounded-sm ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
          <span className={`bg-tarunai-gold block transition-all duration-300 ease-out h-[1px] w-6 rounded-sm my-0.5 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`bg-tarunai-gold block transition-all duration-300 ease-out h-[1px] w-6 rounded-sm ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 w-full bg-[#050505]/95 backdrop-blur-[20px] border-b border-tarunai-gold/20 md:hidden shadow-2xl py-8 px-6 flex flex-col gap-6"
          >
            {navLinks.map((link, i) => (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                key={link.to}
              >
                <NavLink
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block text-lg font-light tracking-[0.3em] uppercase transition-all duration-300 ${isActive ? 'text-tarunai-gold translate-x-2' : 'text-white hover:text-tarunai-gold hover:translate-x-2'}`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5 }}
               className="mt-6 pt-6 border-t border-white/10"
            >
              <Link to="/contact" onClick={() => setIsOpen(false)}>
                <Button variant="primary" className="w-full py-4 text-xs tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                  VIP Booking
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
