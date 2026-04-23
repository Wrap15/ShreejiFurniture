# Shreeji Furniture - Premium E-commerce Experience

A high-performance, visually polished e-commerce landing page for **Shreeji Furniture**, a premium furniture provider based in Khambhat, Anand. Built with a focus on speed, aesthetics, and seamless user interaction.

## 🚀 Performance Optimizations

This project implements advanced performance techniques to ensure a "snappy" user experience:
- **Zero Layout Shift (CLS)**: Images have predefined aspect ratios to prevent content jumping.
- **Precision Image Delivery**: Unsplash images are dynamically sized and compressed using URL parameters.
- **Lazy Loading**: Non-critical images are loaded only when they enter the viewport.
- **Resource Preconnecting**: Early connections established to external asset providers (Unsplash, Google Fonts).
- **Glassmorphism & GPU Acceleration**: UI effects are optimized for smooth 60fps animations.

## 🛠 Tech Stack

- **React 18** (Vite)
- **TypeScript** for type safety
- **Tailwind CSS** for modern utility-first styling
- **Framer Motion** for state-driven animations
- **Lucide React** for consistent iconography

## 📁 Project Structure

```text
/
├── index.html          # Entry HTML with performance meta-tags
├── src/
│   ├── main.tsx        # Application entry point
│   ├── App.tsx         # Main layout and route definitions
│   ├── index.css       # Global styles and Tailwind imports
│   └── components/     # Modular UI components
│       ├── Navigation.tsx      # Interactive glassmorphism header
│       ├── Hero.tsx            # High-impact first impression section
│       ├── Categories.tsx      # Filterable collection tiles
│       ├── FeaturedProducts.tsx # Product grid with advanced modal/filter
│       ├── WhyChooseUs.tsx     # Value proposition grid
│       ├── CustomDesign.tsx    # Bespoke furniture service feature
│       ├── Reviews.tsx         # Customer social proof carousel
│       ├── Contact.tsx         # Location and inquiry details
│       ├── Footer.tsx          # Brand links and site map
│       └── WhatsAppButton.tsx  # Persistent floating core-action
└── metadata.json       # Application metadata
```

## 🧩 Components Detail

### `Navigation.tsx`
An adaptive header that shifts from transparent to a glassmorphism effect (20px blur) upon scroll. Handles mobile menu state and quick contact actions.

### `Hero.tsx`
Features a full-bleed optimized background with clear value propositions and strong CTAs (Call & WhatsApp). Uses staggered entrance animations.

### `FeaturedProducts.tsx`
The core commerce engine. Includes:
- **Dynamic Filtering**: Physics-based pill navigation for category switching.
- **Animated Grid**: Uses Framer Motion's `layout` and `AnimatePresence` for smooth product reordering.
- **Product Details**: Interactive modal for deep-diving into product specs.

### `Categories.tsx`
Visual navigation for different furniture lines. Each tile uses optimized aspect ratios and hover scaling effects to encourage discovery.

### `WhyChooseUs.tsx`
A clean, icon-based grid highlighting competitive advantages like "10+ Years Experience" and "Custom Craftsmanship."

### `CustomDesign.tsx`
A featured section dedicated to bespoke furniture services, linking directly to personalized consultation via WhatsApp.

### `Reviews.tsx`
Displays customer feedback in a clean, legible layout to build trust and social proof.

### `WhatsAppButton.tsx`
A floating action button (FAB) that provides a persistent direct line of communication for customers, crucial for lead generation.

---

*This documentation was generated to provide clarity on the architectural and aesthetic standards of the Shreeji Furniture web application.*
