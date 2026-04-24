/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Armchair } from 'lucide-react';

interface FooterProps {
  onAdminToggle: () => void;
  isAdmin: boolean;
}

export default function Footer({ onAdminToggle, isAdmin }: FooterProps) {
  const year = new Date().getFullYear();

  const [showPasscodeField, setShowPasscodeField] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');

  const handleAdminToggle = () => {
    if (isAdmin) {
      onAdminToggle();
    } else {
      setShowPasscodeField(!showPasscodeField);
    }
  };

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    if (passcodeInput === 'SHREEJI1775') {
      onAdminToggle();
      setShowPasscodeField(false);
      setPasscodeInput('');
    } else {
      alert('Invalid passcode');
      setPasscodeInput('');
    }
  };
  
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
          
          <div className="flex flex-wrap gap-8 text-sm font-medium text-stone-500 relative">
            <a href="#" className="hover:text-brand-wood transition-colors">Home</a>
            <a href="#categories" className="hover:text-brand-wood transition-colors">Categories</a>
            <a href="#products" className="hover:text-brand-wood transition-colors">Products</a>
            <a href="#custom" className="hover:text-brand-wood transition-colors">Custom Design</a>
            <a href="#contact" className="hover:text-brand-wood transition-colors">Contact</a>
            
            <div className="relative inline-flex items-center">
              {showPasscodeField && !isAdmin && (
                <form 
                  onSubmit={handleVerify} 
                  className="flex gap-2 absolute bottom-full mb-4 right-0 bg-white p-4 rounded-2xl shadow-2xl border border-stone-100 min-w-[200px] z-[100]"
                >
                  <input 
                    autoFocus
                    type="password"
                    placeholder="Enter Passcode"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-100 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-brand-wood/20 outline-none"
                  />
                  <button type="submit" className="bg-brand-dark text-white px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap">Verify</button>
                  <button type="button" onClick={() => setShowPasscodeField(false)} className="text-stone-400 p-2">✕</button>
                </form>
              )}
              <button 
                onClick={handleAdminToggle}
                className={`transition-colors flex items-center gap-2 ${isAdmin ? 'text-brand-wood font-bold underline' : 'hover:text-brand-wood'}`}
              >
                {isAdmin ? 'Admin View (Logout)' : 'Admin'}
              </button>
            </div>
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
