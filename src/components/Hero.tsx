/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2600&auto=format&fit=crop"
          alt="Modern Luxury Living Room"
          className="w-full h-full object-cover"
          width="2600"
          height="1600"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-r from-black/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-block text-brand-stone/80 text-sm font-semibold tracking-widest uppercase mb-4"
          >
            ESTABLISHED SINCE 2010
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Crafting Comfort <br /> 
            <span className="text-brand-stone font-light">for Your Home</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-lg leading-relaxed">
            Premium furniture designed to elevate your living space in Khambhat, Anand. Quality that lasts a lifetime.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="tel:9979279098"
              className="flex items-center justify-center gap-3 bg-white text-brand-dark px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-white/20"
            >
              <Phone size={20} />
              Call Now
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/919979279098?text=Hi%20Shreeji%20Furniture,%20I%20want%20to%20enquire%20about%20your%20collection"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-green-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-green-600/40"
            >
              <MessageCircle size={20} />
              WhatsApp Us
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Info */}
      <div className="absolute bottom-10 left-6 right-6 flex flex-wrap gap-8 text-white/60 text-xs tracking-widest font-medium uppercase md:left-auto md:right-10">
        <div className="flex flex-col gap-1">
          <span className="text-white/40">LOCATION</span>
          <span className="text-white">KHAMBHAT, ANAND</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-white/40">EXPERTISE</span>
          <span className="text-white">CUSTOM DESIGN</span>
        </div>
      </div>
    </section>
  );
}
