/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import CustomDesign from './components/CustomDesign';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { useState, useEffect } from 'react';
import { Review } from './types';

const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Jayesh Patel',
    role: 'Home Owner, Anand',
    text: 'Bought a full bedroom set from Shreeji. The quality of wood and the finishing is top-notch. Highly recommended for custom work!'
  },
  {
    id: '2',
    name: 'Anjali Sharma',
    role: 'Interior Designer',
    text: 'As a designer, I look for precision. Shreeji Furniture delivered exactly what my client wanted with perfect dimensions.'
  },
  {
    id: '3',
    name: 'Rohan Mehta',
    role: 'Business Owner, Khambhat',
    text: 'Decent pricing for premium quality. Their office chairs and desks are very ergonomic and stylish.'
  },
  {
    id: '4',
    name: 'Priya Shah',
    role: 'Villa Owner, Vadodara',
    text: 'The customized dining table they made for us is the centerpiece of our home. Beautiful craftsmanship and delivered on time.'
  },
  {
    id: '5',
    name: 'Dhaval Panchal',
    role: 'Tech Lead, Ahmedabad',
    text: 'The modular kitchen cabinets are outstanding. The installation was seamless and the soft-close hinges feel very premium.'
  }
];

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('shreeji_reviews_v3');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  useEffect(() => {
    localStorage.setItem('shreeji_reviews_v3', JSON.stringify(reviews));
  }, [reviews]);

  const handleAddReview = (newReview: Review) => {
    setReviews(prev => [newReview, ...prev]);
  };

  const handleUpdateReview = (updatedReview: Review) => {
    setReviews(prev => prev.map(r => r.id === updatedReview.id ? updatedReview : r));
  };

  const handleDeleteReview = (id: string) => {
    setReviews(prev => prev.filter(r => r.id !== id));
  };

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <WhyChooseUs />
      <Categories />
      <CustomDesign />
      <FeaturedProducts />
      <Reviews 
        reviews={reviews} 
        isAdmin={isAdmin}
        onAdd={handleAddReview}
        onUpdate={handleUpdateReview}
        onDelete={handleDeleteReview}
      />
      <Contact />
      <Footer onAdminToggle={() => setIsAdmin(!isAdmin)} isAdmin={isAdmin} />
      <WhatsAppButton />
    </main>
  );
}
