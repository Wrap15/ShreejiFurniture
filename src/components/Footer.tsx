/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Armchair } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-brand-stone py-16 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-dark text-white flex items-center justify-center">
                <Armchair size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold tracking-tighter text-brand-dark">
                Shreeji <span className="text-brand-wood italic">Furniture</span>
              </h3>
            </div>
            <p className="text-stone-400 text-sm">Premium furniture in Khambhat, Anand since 2010.</p>
          </div>
          
          <div className="flex flex-wrap gap-8 text-sm font-medium text-stone-500">
            <a href="#" className="hover:text-brand-wood transition-colors">Home</a>
            <a href="#categories" className="hover:text-brand-wood transition-colors">Categories</a>
            <a href="#products" className="hover:text-brand-wood transition-colors">Products</a>
            <a href="#custom" className="hover:text-brand-wood transition-colors">Custom Design</a>
            <a href="#contact" className="hover:text-brand-wood transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-stone-200/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-stone-400">
          <p>© {year} Shreeji Furniture. All rights reserved.</p>
          <p>Hand-crafted with Quality</p>
        </div>
      </div>
    </footer>
  );
}
