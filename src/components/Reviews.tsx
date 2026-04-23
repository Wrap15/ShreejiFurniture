/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Jayesh Patel',
    role: 'Home Owner, Anand',
    text: 'Bought a full bedroom set from Shreeji. The quality of wood and the finishing is top-notch. Highly recommended for custom work!'
  },
  {
    name: 'Anjali Sharma',
    role: 'Interior Designer',
    text: 'As a designer, I look for precision. Shreeji Furniture delivered exactly what my client wanted with perfect dimensions.'
  },
  {
    name: 'Rohan Mehta',
    role: 'Business Owner, Khambhat',
    text: 'Decent pricing for premium quality. Their office chairs and desks are very ergonomic and stylish.'
  },
  {
    name: 'Priya Shah',
    role: 'Villa Owner, Vadodara',
    text: 'The customized dining table they made for us is the centerpiece of our home. Beautiful craftsmanship and delivered on time.'
  }
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.9
    })
  };

  return (
    <section className="py-24 bg-brand-stone/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-wood font-semibold tracking-wider uppercase text-sm">TESTIMONIALS</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">What Our Clients Say</h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-[400px] md:h-[350px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="absolute inset-0 bg-white p-8 md:p-16 rounded-[2.5rem] shadow-xl flex flex-col justify-center border border-stone-100"
              >
                <div className="text-brand-wood/10 absolute top-12 right-12">
                  <Quote size={80} />
                </div>
                <div className="flex gap-1 mb-8 text-orange-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-xl">★</span>
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-stone-700 italic leading-relaxed mb-10 relative z-10 font-medium">
                  "{REVIEWS[currentIndex].text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-1 bg-brand-wood rounded-full" />
                  <div>
                    <h4 className="font-bold text-stone-900 text-lg">{REVIEWS[currentIndex].name}</h4>
                    <p className="text-xs text-brand-wood font-bold uppercase tracking-[0.2em] mt-1">{REVIEWS[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={prevSlide}
              className="w-14 h-14 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-brand-dark hover:text-white hover:border-transparent transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'w-8 bg-brand-wood' : 'w-2 bg-stone-300'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="w-14 h-14 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-brand-dark hover:text-white hover:border-transparent transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
