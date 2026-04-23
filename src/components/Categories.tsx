/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const CATEGORIES = [
  {
    name: 'Luxury Sofas',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHNvZmF8ZW58MHx8MHx8fDA%3D',
    count: 'Modern & Classic'
  },
  {
    name: 'Bed Collections',
    image: 'https://images.unsplash.com/photo-1618220924273-338d82d6b886?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgyfHxiZWR8ZW58MHx8MHx8fDA%3D',
    count: 'Premium Comfort'
  },
  {
    name: 'Dining Sets',
    image: 'https://images.unsplash.com/photo-1758977246049-8442a8a9527c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fGZ1cm5pdHVyZSUyMGRpbmluZyUyMHNldHN8ZW58MHx8MHx8fDA%3D',
    count: 'Family Gatherings'
  },
  {
    name: 'Wardrobes',
    image: 'https://images.unsplash.com/photo-1721742736286-a5eaeb4e5263?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTk5fHxmdXJuaXR1cmUlMjBXYXJkcm9iZXN8ZW58MHx8MHx8fDA%3D',
    count: 'Efficient Storage'
  },
  {
    name: 'Office Space',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1200',
    count: 'Work Smart'
  },
  {
    name: 'Custom Units',
    image: 'https://images.unsplash.com/photo-1603602515983-a90e4d2c5e6d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODF8fGZ1cm5pdHVyZSUyMGN1c3RvbSUyMHVuaXR8ZW58MHx8MHx8fDA%3D',
    count: 'Tailored for You'
  }
];

export default function Categories() {
  return (
    <section id="categories" className="py-24 bg-brand-stone">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-brand-wood font-semibold tracking-wider uppercase text-sm">EXPLORE COLLECTIONS</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">Design Categories</h2>
          </div>
          <p className="text-stone-500 max-w-sm mb-1 leading-relaxed">
            Discover our curated range of furniture pieces, each crafted with precision and premium materials.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.a
              key={cat.name}
              href={`https://wa.me/919979279098?text=Hi%20Shreeji%20Furniture,%20I'm%20interested%20in%20seeing%20designs%20for%20${encodeURIComponent(cat.name)}.`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer block shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={`${cat.image}&w=600&auto=format&fit=crop&q=80`}
                alt={cat.name}
                loading="lazy"
                width="600"
                height="400"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:bg-black/20" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/70 mb-1">{cat.count}</p>
                  <h3 className="text-2xl font-bold">{cat.name}</h3>
                </div>
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center -mb-2 transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                  <ArrowUpRight strokeWidth={2.5} size={20} className="text-brand-dark" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
