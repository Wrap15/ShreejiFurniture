/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageCircle, Settings2, PenTool, CheckCircle2 } from 'lucide-react';

export default function CustomDesign() {
  return (
    <section id="custom" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-wood/10 -skew-x-12 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <span className="text-brand-wood font-semibold tracking-wider uppercase text-sm">BESPOKE FURNITURE</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-8">
              Your Vision, <br /> Our Craftsmanship
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-10">
              We design furniture as per your needs and room dimensions. From space-saving wardrobes to luxurious custom sofas, our craftsmen bring your dreams to life.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-wood/20 flex items-center justify-center text-brand-wood shrink-0">
                  <PenTool size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1 text-sm uppercase tracking-wide">Design Consultation</h4>
                  <p className="text-stone-500 text-sm">Expert guidance on styles and materials.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-wood/20 flex items-center justify-center text-brand-wood shrink-0">
                  <Settings2 size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1 text-sm uppercase tracking-wide">Precise Engineering</h4>
                  <p className="text-stone-500 text-sm">Built to fit your exact dimensions.</p>
                </div>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/919979279098?text=Hi%20Shreeji%20Furniture,%20I't%20like%20to%20get%20a%20quote%20for%20custom%20furniture."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-brand-wood text-white px-10 py-5 rounded-2xl font-bold shadow-2xl shadow-brand-wood/20 transition-all"
            >
              <MessageCircle size={24} />
              Get Custom Quote
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-1 md:order-2"
          >
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
              <img
                src="https://plus.unsplash.com/premium_photo-1668245539958-3e6e6259c00b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fGZ1cm5pdHVyZXxlbnwwfHwwfHx8MA%3D%3D"
                alt="Expert Carpentry"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center">
              <span className="text-brand-wood text-5xl font-bold leading-none mb-1">14+</span>
              <span className="text-stone-500 text-[10px] font-bold uppercase tracking-[0.2em]">Years Of Mastery</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
