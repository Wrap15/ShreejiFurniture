/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Check, Award, Ruler, Share2 } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: 'Modern Velvet Sectional',
    images: [
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=2670&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1470&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1470&auto=format&fit=crop'
    ],
    tag: 'Best Seller',
    description: 'A luxurious velvet sectional sofa designed for ultimate comfort and modern style. Perfectly fits deep living rooms and provides a regal atmosphere.',
    features: ['High-density foam seating', 'Solid Teak frame', 'Stain-resistant velvet fabric']
  },
  {
    id: 2,
    name: 'Premium Teak Dining',
    images: [
      'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1374&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1469&auto=format&fit=crop'
    ],
    tag: 'New Arrival',
    description: 'Six-seater dining arrangement crafted from grade-A teak wood. Features a minimalist glass-top option and ergonomic chairs.',
    features: ['Natural Teak finish', 'Tempered glass top', 'Hand-carved chair backs']
  },
  {
    id: 3,
    name: 'Ergonomic Wing Chair',
    images: [
      'https://images.unsplash.com/photo-1579656592043-a20e25a4aa4b?w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop'
    ],
    tag: 'Custom Choice',
    description: 'The perfect reading nook companion. This wingback chair combines traditional silhouette with modern upholstery patterns.',
    features: ['Reinforced lumbar support', 'Custom fabric options', 'Non-scuff floor glides']
  },
  {
    id: 4,
    name: 'Floating Platform Bed',
    images: [
      'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVkfGVufDB8fDB8fHww',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop'
    ],
    tag: 'Premium',
    description: 'Give your bedroom a futuristic feel with this floating platform bed. Minimalist lines and built-in LED ambient lighting.',
    features: ['Concealed metal support', 'Integrated side tables', 'King & Queen sizes available']
  }
];

function SkeletonProduct() {
  return (
    <div className="flex flex-col relative animate-pulse">
      <div className="aspect-[3/4] rounded-3xl bg-stone-100 mb-5 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] animate-[shimmer_2s_infinite]" />
      </div>
      <div className="px-2 space-y-3">
        <div className="h-6 w-3/4 bg-stone-100 rounded-lg" />
        <div className="h-3 w-1/4 bg-stone-50 rounded-lg" />
        <div className="h-[1px] w-full bg-stone-50 mt-4" />
        <div className="flex justify-between items-center">
          <div className="h-3 w-12 bg-stone-50 rounded-lg" />
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-stone-50" />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Show loading state when filter changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  const filters = ['All', ...new Set(PRODUCTS.map(p => p.tag))];
  const filteredProducts = activeFilter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.tag === activeFilter);

  const handleOpenDetail = (product: typeof PRODUCTS[0]) => {
    setSelectedProduct(product);
    setActiveImageIdx(0);
  };

  const handleShare = (product: typeof PRODUCTS[0]) => {
    const shareData = {
      title: `Shreeji Furniture - ${product.name}`,
      text: `Check out this ${product.name} from Shreeji Furniture!`,
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch((err) => console.log('Error sharing', err));
    } else {
      navigator.clipboard.writeText(window.location.href);
      // We could use a toast here if one exists, but alert is safe for now
      alert('Link copied to clipboard!');
    }
  };

  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-brand-wood font-semibold tracking-wider uppercase text-sm">HAND-PICKED</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">Featured Products</h2>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-7 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 relative overflow-hidden group/btn ${
                activeFilter === filter 
                ? 'bg-brand-dark text-white shadow-2xl shadow-brand-dark/20' 
                : 'bg-stone-50 text-stone-400 hover:text-brand-dark border border-stone-100'
              }`}
            >
              <span className="relative z-10">{filter}</span>
              {activeFilter === filter && (
                <motion.div 
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-brand-dark"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <motion.div
                  key={`skeleton-${i}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <SkeletonProduct />
                </motion.div>
              ))
            ) : (
              filteredProducts.map((product, idx) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex flex-col group cursor-pointer relative"
                  onClick={() => handleOpenDetail(product)}
                >
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-5 bg-stone-100 shadow-sm transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] group-hover:-translate-y-2">
                    <img
                      src={`${product.images[0]}&w=800&auto=format&fit=crop&q=80`}
                      alt={product.name}
                      loading="lazy"
                      width="400"
                      height="533"
                      className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      <span className="bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-brand-dark shadow-sm">
                        {product.tag}
                      </span>
                    </div>

                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <span className="bg-white text-brand-dark px-4 py-2 rounded-full text-xs font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        Quick View
                      </span>
                    </div>
                  </div>
                  <div className="px-2">
                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-brand-wood transition-colors leading-tight mb-1">
                      {product.name}
                    </h3>
                    <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mb-4">Craftsmanship</p>
                    <div className="w-full h-[1px] bg-stone-100 mb-4 group-hover:bg-brand-wood/20 transition-colors" />
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] text-brand-wood font-bold uppercase tracking-widest">
                        Details
                      </p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-stone-200" />)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-5xl h-auto max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/90 backdrop-blur shadow-lg flex items-center justify-center text-brand-dark hover:bg-brand-dark hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              {/* Image Gallery Section */}
              <div className="md:w-1/2 h-[400px] md:h-auto relative bg-stone-100 flex flex-col">
                <div className="flex-1 relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeImageIdx}
                      src={selectedProduct.images[activeImageIdx]}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      alt={`${selectedProduct.name} - view ${activeImageIdx + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>

                  <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2 px-6">
                    {selectedProduct.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImageIdx(i)}
                        className={`h-1 rounded-full transition-all duration-300 ${i === activeImageIdx ? 'w-8 bg-white' : 'w-2 bg-white/40'}`}
                      />
                    ))}
                  </div>

                  <div className="absolute top-8 left-8">
                    <span className="bg-brand-dark text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full">
                      {selectedProduct.tag}
                    </span>
                  </div>
                </div>

                {/* Thumbnails */}
                {selectedProduct.images.length > 1 && (
                  <div className="p-4 bg-white/50 backdrop-blur flex justify-center gap-3 border-t border-stone-200">
                    {selectedProduct.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImageIdx(i)}
                        className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === activeImageIdx ? 'border-brand-wood scale-110 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
                      >
                        <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
                <div className="mb-8">
                  <span className="text-brand-wood font-bold text-xs uppercase tracking-widest mb-2 block">
                    Product Details
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4 leading-tight">
                    {selectedProduct.name}
                  </h3>
                  <div className="h-1 w-20 bg-brand-wood rounded-full mb-6" />
                  <p className="text-stone-600 text-lg leading-relaxed">
                    {selectedProduct.description}
                  </p>
                </div>

                <div className="space-y-6 mb-10">
                  <h4 className="font-bold text-brand-dark uppercase tracking-widest text-sm flex items-center gap-2">
                    <Check size={18} className="text-brand-wood" />
                    Key Specifications
                  </h4>
                  <ul className="grid grid-cols-1 gap-3">
                    {selectedProduct.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-stone-500 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-stone-300" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-10">
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-100">
                    <Award className="text-brand-wood" size={24} />
                    <span className="text-[10px] font-bold text-stone-500 uppercase leading-tight">Lifetime<br/>Guarantee</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-100">
                    <Ruler className="text-brand-wood" size={24} />
                    <span className="text-[10px] font-bold text-stone-500 uppercase leading-tight">Bespoke<br/>Fitting</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <a
                    href={`https://wa.me/919979279098?text=Hi%20Shreeji%20Furniture,%20I't%20like%20to%20enquire%20about%20the%20${encodeURIComponent(selectedProduct.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-3 bg-brand-wood text-white py-5 rounded-2xl font-bold shadow-xl shadow-brand-wood/20 hover:scale-[1.02] transition-transform active:scale-[0.98]"
                  >
                    <MessageCircle size={24} />
                    WhatsApp
                  </a>
                  <button
                    onClick={() => handleShare(selectedProduct)}
                    className="flex-1 flex items-center justify-center gap-3 bg-stone-100 text-stone-600 py-5 rounded-2xl font-bold border border-stone-200 hover:bg-stone-200 transition-colors active:scale-[0.98]"
                  >
                    <Share2 size={24} />
                    Share Product
                  </button>
                </div>

                {/* Related Products */}
                <div className="pt-8 border-t border-stone-100">
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-widest mb-6">More from this collection</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {PRODUCTS.filter(p => p.tag === selectedProduct.tag && p.id !== selectedProduct.id).map(related => (
                      <button
                        key={related.id}
                        onClick={() => handleOpenDetail(related)}
                        className="flex flex-col text-left group/rel"
                      >
                        <div className="aspect-square rounded-xl overflow-hidden mb-2 bg-stone-50">
                          <img 
                            src={related.images[0]} 
                            alt={related.name}
                            className="w-full h-full object-cover grayscale-[0.2] group-hover/rel:grayscale-0 transition-all"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <p className="text-[10px] font-bold text-brand-dark truncate">{related.name}</p>
                        <p className="text-[8px] text-stone-400 uppercase font-bold tracking-tighter">View Item</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
