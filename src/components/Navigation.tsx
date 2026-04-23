/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Armchair } from 'lucide-react';

const MENU_ITEMS = [
  { name: 'Home', href: '#' },
  { name: 'Categories', href: '#categories' },
  { name: 'Products', href: '#products' },
  { name: 'Custom', href: '#custom' },
  { name: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={false}
      animate={{
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0)',
        paddingTop: scrolled ? '12px' : '28px',
        paddingBottom: scrolled ? '12px' : '28px',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'blur(0px)',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.125)' : '1px solid rgba(255, 255, 255, 0)',
        boxShadow: scrolled ? '0 10px 30px -10px rgba(0,0,0,0.05)' : '0 0px 0px 0px rgb(0 0 0 / 0)',
      }}
      className="fixed top-0 left-0 right-0 z-50 transform-gpu"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <motion.div 
            animate={{ 
              scale: scrolled ? 0.9 : 1,
              backgroundColor: scrolled ? '#1C1917' : '#FFFFFF',
              color: scrolled ? '#FFFFFF' : '#1C1917'
            }}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300"
          >
            <Armchair size={24} />
          </motion.div>
          <span className={`text-xl font-display font-bold tracking-tighter transition-colors duration-300 ${scrolled ? 'text-brand-dark' : 'text-white'}`}>
            Shreeji <span className="text-brand-wood italic">Furniture</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {MENU_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-brand-wood ${
                scrolled ? 'text-stone-600' : 'text-white'
              }`}
            >
              {item.name}
            </a>
          ))}
          <a
            href="tel:9979279098"
            className="flex items-center gap-2 bg-brand-dark text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-brand-wood transition-colors"
          >
            <Phone size={16} />
            99792 79098
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <a
            href="tel:9979279098"
            className={`p-2 rounded-full ${scrolled ? 'bg-stone-100 text-brand-dark' : 'bg-white/20 text-white'}`}
          >
            <Phone size={20} />
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-md ${scrolled ? 'text-brand-dark' : 'text-white'}`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-stone-100 shadow-xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {MENU_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-stone-900 py-2 border-b border-stone-50"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="tel:9979279098"
                  className="flex items-center justify-center gap-2 bg-brand-dark text-white w-full py-4 rounded-xl font-bold"
                >
                  <Phone size={20} />
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
