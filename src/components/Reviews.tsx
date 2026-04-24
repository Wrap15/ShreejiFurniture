/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Pencil, Trash2, Plus, X, Star } from 'lucide-react';
import { Review } from '../types';

interface ReviewsProps {
  reviews: Review[];
  isAdmin: boolean;
  onAdd: (review: Review) => void;
  onUpdate: (review: Review) => void;
  onDelete: (id: string) => void;
}

export default function Reviews({ reviews, isAdmin, onAdd, onUpdate, onDelete }: ReviewsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const nextSlide = () => {
    if (reviews.length <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    setConfirmDeleteId(null);
  };

  const prevSlide = () => {
    if (reviews.length <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    setConfirmDeleteId(null);
  };

  useEffect(() => {
    if (isEditing || reviews.length <= 1 || confirmDeleteId) return;
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [currentIndex, isEditing, reviews.length, confirmDeleteId]);

  const handleOpenAdd = () => {
    setEditingReview({
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      role: '',
      text: '',
      rating: 5
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (review: Review) => {
    setEditingReview({ ...review });
    setIsEditing(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editingReview) return;

    const isNew = !reviews.find(r => r.id === editingReview.id);
    if (isNew) {
      onAdd(editingReview);
      setCurrentIndex(0); 
    } else {
      onUpdate(editingReview);
    }
    setIsEditing(false);
    setEditingReview(null);
  };

  const handleDelete = (id: string) => {
    if (confirmDeleteId === id) {
      onDelete(id);
      setConfirmDeleteId(null);
      if (currentIndex >= reviews.length - 1) {
        setCurrentIndex(Math.max(0, reviews.length - 2));
      }
    } else {
      setConfirmDeleteId(id);
      // Auto-cancel delete confirmation after 3 seconds
      setTimeout(() => setConfirmDeleteId(null), 3000);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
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
      scale: 0.95
    })
  };

  if (reviews.length === 0 && !isEditing) {
    if (!isAdmin) return null;
    return (
      <div className="py-24 bg-brand-stone/50 text-center">
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-2 mx-auto bg-brand-wood text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-dark transition-colors"
        >
          <Plus size={20} /> Write First Review
        </button>
      </div>
    );
  }

  const currentReview = reviews[currentIndex];

  return (
    <section className="py-24 bg-brand-stone/50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div className="text-left">
            <span className="text-brand-wood font-semibold tracking-wider uppercase text-sm">TESTIMONIALS</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">What Our Clients Say</h2>
          </div>
          {isAdmin && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenAdd}
              className="hidden md:flex items-center gap-2 bg-white text-brand-dark px-6 py-3 rounded-2xl font-bold shadow-sm border border-stone-100 hover:shadow-md transition-all"
            >
              <Plus size={20} /> Write Reference
            </motion.button>
          )}
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative min-h-[400px] md:min-h-[350px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              {currentReview && (
                <motion.div
                  key={currentReview.id}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  className="absolute inset-0 bg-white p-8 md:p-16 rounded-[2.5rem] shadow-xl flex flex-col justify-center border border-stone-100 group"
                >
                  <div className="text-brand-wood/10 absolute top-12 right-12">
                    <Quote size={80} />
                  </div>

                  {/* Management Controls - Admin Only */}
                  {isAdmin && (
                    <div className="absolute top-8 right-8 flex gap-2 z-20">
                      <button 
                        onClick={() => handleOpenEdit(currentReview)}
                        className="p-3 bg-stone-50 rounded-xl text-stone-400 hover:text-blue-600 hover:bg-blue-50 transition-all border border-stone-100"
                        title="Edit Review"
                      >
                        <Pencil size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(currentReview.id)}
                        className={`p-3 rounded-xl transition-all border flex items-center gap-2 ${
                          confirmDeleteId === currentReview.id 
                            ? 'bg-red-600 text-white border-red-600 px-4' 
                            : 'bg-stone-50 text-stone-400 hover:text-red-600 hover:bg-red-50 border-stone-100'
                        }`}
                        title="Delete Review"
                      >
                        <Trash2 size={18} />
                        {confirmDeleteId === currentReview.id && <span className="text-xs font-bold">Confirm?</span>}
                      </button>
                    </div>
                  )}

                  <div className="flex gap-0.5 mb-8 text-orange-400">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={18} 
                        fill={i < (currentReview.rating || 5) ? "currentColor" : "none"} 
                        className={i < (currentReview.rating || 5) ? "" : "text-stone-200"}
                      />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-stone-700 italic leading-relaxed mb-10 relative z-10 font-medium">
                    "{currentReview.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-1 bg-brand-wood rounded-full" />
                    <div>
                      <h4 className="font-bold text-stone-900 text-lg">{currentReview.name}</h4>
                      <p className="text-xs text-brand-wood font-bold uppercase tracking-[0.2em] mt-1">{currentReview.role}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          {reviews.length > 1 && (
            <div className="flex items-center justify-center gap-6 mt-12">
              <button
                onClick={prevSlide}
                className="w-14 h-14 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-brand-dark hover:text-white hover:border-transparent transition-all shadow-sm"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="flex gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > currentIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? 'w-8 bg-brand-wood' : 'w-2 bg-stone-300'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={nextSlide}
                className="w-14 h-14 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-brand-dark hover:text-white hover:border-transparent transition-all shadow-sm"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          )}

          {isAdmin && (
            <div className="md:hidden mt-8 text-center">
              <button
                onClick={handleOpenAdd}
                className="flex items-center gap-2 mx-auto bg-brand-dark text-white px-8 py-4 rounded-xl font-bold"
              >
                <Plus size={20} /> Write Reference
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Edit/Add Modal */}
      <AnimatePresence>
        {isEditing && editingReview && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 sm:p-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditing(false)}
              className="absolute inset-0 bg-brand-dark/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl relative overflow-hidden p-8 md:p-12"
            >
              <button 
                onClick={() => setIsEditing(false)}
                className="absolute top-8 right-8 text-stone-400 hover:text-stone-900 transition-colors"
              >
                <X size={24} />
              </button>

              <h3 className="text-2xl md:text-3xl font-bold mb-8">
                {reviews.find(r => r.id === editingReview.id) ? 'Edit Review' : 'Add New Review'}
              </h3>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="flex flex-col items-center gap-2 mb-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setEditingReview({ ...editingReview, rating: star })}
                        className={`transition-all duration-300 ${star <= (editingReview.rating || 0) ? 'text-orange-400 scale-110' : 'text-stone-200 hover:text-orange-200'}`}
                      >
                        <Star size={32} fill={star <= (editingReview.rating || 0) ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 ml-1">Client Name</label>
                  <input
                    required
                    type="text"
                    value={editingReview.name}
                    onChange={(e) => setEditingReview({ ...editingReview, name: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-wood/20 focus:border-brand-wood outline-none transition-all"
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 ml-1">Role / Location</label>
                  <input
                    required
                    type="text"
                    value={editingReview.role}
                    onChange={(e) => setEditingReview({ ...editingReview, role: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-wood/20 focus:border-brand-wood outline-none transition-all"
                    placeholder="e.g. Home Owner, Anand"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 ml-1">Review Text</label>
                  <textarea
                    required
                    rows={4}
                    value={editingReview.text}
                    onChange={(e) => setEditingReview({ ...editingReview, text: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-wood/20 focus:border-brand-wood outline-none transition-all resize-none"
                    placeholder="Write your experience..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 px-8 py-4 rounded-2xl border border-stone-200 font-bold hover:bg-stone-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-8 py-4 rounded-2xl bg-brand-dark text-white font-bold hover:bg-brand-wood shadow-xl shadow-brand-dark/20 transition-all active:scale-[0.98]"
                  >
                    Save Review
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
