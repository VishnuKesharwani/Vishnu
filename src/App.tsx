import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Types
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
}

type Theme = 'editorial' | 'noir';
type LayoutMode = 'classic' | 'asymmetric';
type Category = 'All' | 'Atelier Collection' | 'Pret-A-Porter' | 'Experimental';

// Mock Data
const products: Product[] = [
  {
    id: 1,
    name: 'Silk Evening Gown',
    price: 2850,
    category: 'Atelier Collection',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
    description: 'Hand-stitched silk gown with intricate beadwork',
  },
  {
    id: 2,
    name: 'Cashmere Coat',
    price: 3200,
    category: 'Atelier Collection',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop',
    description: 'Italian cashmere with tailored silhouette',
  },
  {
    id: 3,
    name: 'Structured Blazer',
    price: 1450,
    category: 'Pret-A-Porter',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop',
    description: 'Modern tailoring meets timeless elegance',
  },
  {
    id: 4,
    name: 'Pleated Midi Skirt',
    price: 890,
    category: 'Pret-A-Porter',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=800&fit=crop',
    description: 'Fluid pleats in premium wool blend',
  },
  {
    id: 5,
    name: 'Avant-Garde Dress',
    price: 4100,
    category: 'Experimental',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop',
    description: 'Architectural design pushing fashion boundaries',
  },
  {
    id: 6,
    name: 'Embellished Jacket',
    price: 2650,
    category: 'Experimental',
    image: 'https://images.unsplash.com/photo-1550614000-4b9519e02c48?w=600&h=800&fit=crop',
    description: 'Bold statement piece with hand-applied details',
  },
  {
    id: 7,
    name: 'Wrap Dress',
    price: 1280,
    category: 'Pret-A-Porter',
    image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=600&h=800&fit=crop',
    description: 'Effortless elegance in jersey silk',
  },
  {
    id: 8,
    name: 'Couture Gown',
    price: 5500,
    category: 'Atelier Collection',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop',
    description: 'Bespoke creation for special occasions',
  },
];

// Social Icons as inline SVGs
const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const PinterestIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4" />
    <path d="M12 8v8" />
  </svg>
);

const CartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const EyeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const MinusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const PaletteIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="13.5" cy="6.5" r=".5" />
    <circle cx="17.5" cy="10.5" r=".5" />
    <circle cx="8.5" cy="7.5" r=".5" />
    <circle cx="6.5" cy="12.5" r=".5" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </svg>
);

const GridIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

const LayoutIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </svg>
);

const ShoppingCartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const MonitorIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

// Main App Component
const App: React.FC = () => {
  // State Management
  const [theme, setTheme] = useState<Theme>('editorial');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('classic');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number | null>(null);

  // Scroll handler for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Apply theme to document
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'noir') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme]);

  // Filtered products
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  // Cart functions
  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Force toggle cart for preview
  const forceToggleCart = () => {
    if (cart.length === 0) {
      // Add some items
      addToCart(products[0]);
      addToCart(products[2]);
    }
    setIsCartOpen(prev => !prev);
  };

  // Categories
  const categories: Category[] = ['All', 'Atelier Collection', 'Pret-A-Porter', 'Experimental'];

  // Theme colors
  const bgColor = theme === 'editorial' ? 'bg-editorial-cream' : 'bg-noir-black';
  const textColor = theme === 'editorial' ? 'text-editorial-black' : 'text-noir-cream';
  const accentColor = theme === 'editorial' ? 'text-editorial-gold' : 'text-noir-silver';
  const borderColor = theme === 'editorial' ? 'border-editorial-gold/30' : 'border-noir-silver/30';

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} font-body transition-colors duration-500`}>
      {/* Sticky Morphing Glass Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 px-6 glass shadow-lg'
            : 'py-6 px-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="font-display text-2xl md:text-3xl font-bold tracking-wider"
            whileHover={{ scale: 1.02 }}
          >
            AVANT<span className={accentColor}>ARCHIVE</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {['Collections', 'Lookbook', 'About', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm uppercase tracking-widest hover:opacity-60 transition-opacity"
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <motion.button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:opacity-60 transition-opacity"
              whileTap={{ scale: 0.9 }}
            >
              <CartIcon className="w-6 h-6" />
              <AnimatePresence>
                {cartItemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className={`absolute -top-1 -right-1 w-5 h-5 rounded-full ${
                      theme === 'editorial' ? 'bg-editorial-gold text-editorial-black' : 'bg-noir-silver text-noir-black'
                    } text-xs font-bold flex items-center justify-center`}
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 hover:opacity-60 transition-opacity"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Slide-Out Navigation Drawer (Mobile) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 right-0 h-full w-full max-w-md ${bgColor} z-50 p-8`}
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                  <CloseIcon className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-6">
                {['Collections', 'Lookbook', 'About', 'Contact'].map((item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-display text-3xl font-light border-b pb-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Parallax Text-Splitting Hero Canvas */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1080&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        />
        <div className={`absolute inset-0 ${theme === 'editorial' ? 'bg-editorial-cream/70' : 'bg-noir-black/70'}`} />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-sm md:text-base uppercase tracking-[0.3em] mb-4"
          >
            Haute Couture
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
          >
            REDEFINING
            <br />
            <span className={accentColor}>ELEGANCE</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-8"
          >
            Where craftsmanship meets contemporary vision. Each piece tells a story of 
            meticulous artistry and uncompromising quality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 ${
                theme === 'editorial'
                  ? 'bg-editorial-black text-editorial-cream'
                  : 'bg-noir-cream text-noir-black'
              } uppercase tracking-widest text-sm font-semibold`}
            >
              Explore Collection
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            layout
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                layoutId={`category-${category}`}
                className={`px-6 py-3 text-sm uppercase tracking-widest transition-all ${
                  selectedCategory === category
                    ? `${theme === 'editorial' ? 'bg-editorial-black text-editorial-cream' : 'bg-noir-cream text-noir-black'}`
                    : `border ${borderColor} hover:border-opacity-60`
                }`}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Asymmetric Lookbook Catalog */}
          <motion.div
            layout
            className={`grid gap-8 ${
              layoutMode === 'classic'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`group relative overflow-hidden cursor-pointer ${
                    layoutMode === 'asymmetric' && index % 3 === 0 ? 'md:col-span-2' : ''
                  }`}
                  onClick={() => setQuickViewProduct(product)}
                >
                  {/* Image Wrapper */}
                  <div className="relative overflow-hidden aspect-[3/4]">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      style={{ filter: 'grayscale(20%)' }}
                    />
                    {/* Desaturation to Vibrance on Hover */}
                    <motion.div
                      className="absolute inset-0"
                      initial={{ backgroundColor: 'rgba(0,0,0,0.2)' }}
                      whileHover={{ backgroundColor: 'rgba(0,0,0,0)' }}
                      style={{ mixBlendMode: 'saturation' }}
                    />
                    {/* Clipping Mask Expansion */}
                    <motion.div
                      className="absolute inset-0 border-4 border-transparent"
                      whileHover={{ borderColor: theme === 'editorial' ? '#c5a880' : '#e5e5e5' }}
                      transition={{ duration: 0.3 }}
                    />
                    {/* Sliding Detail Banner Overlay */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-white text-sm mb-2">{product.description}</p>
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full py-3 bg-white text-black uppercase tracking-widest text-xs font-semibold"
                      >
                        Add to Cart
                      </motion.button>
                    </motion.div>
                    {/* Quick View Icon */}
                    <motion.div
                      className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                    >
                      <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                        <EyeIcon className="w-5 h-5" />
                      </div>
                    </motion.div>
                  </div>
                  {/* Product Info */}
                  <div className="pt-4 pb-2">
                    <h3 className="font-display text-lg font-medium mb-1">{product.name}</h3>
                    <p className={`text-sm ${accentColor}`}>${product.price.toLocaleString()}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Micro-Detail Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25 }}
              className={`fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-4xl md:w-full ${bgColor} z-50 overflow-hidden rounded-lg shadow-2xl`}
            >
              <div className="flex flex-col md:flex-row h-full">
                {/* Image */}
                <div className="md:w-1/2 h-64 md:h-auto relative">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Details */}
                <div className="md:w-1/2 p-8 flex flex-col">
                  <button
                    onClick={() => setQuickViewProduct(null)}
                    className="self-end p-2 hover:opacity-60 transition-opacity"
                  >
                    <CloseIcon className="w-6 h-6" />
                  </button>
                  <span className={`text-xs uppercase tracking-widest ${accentColor} mb-2`}>
                    {quickViewProduct.category}
                  </span>
                  <h2 className="font-display text-3xl font-bold mb-4">{quickViewProduct.name}</h2>
                  <p className="text-sm leading-relaxed mb-6 flex-grow">{quickViewProduct.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl">${quickViewProduct.price.toLocaleString()}</span>
                    <motion.button
                      onClick={() => {
                        addToCart(quickViewProduct);
                        setQuickViewProduct(null);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-8 py-3 ${
                        theme === 'editorial'
                          ? 'bg-editorial-black text-editorial-cream'
                          : 'bg-noir-cream text-noir-black'
                      } uppercase tracking-widest text-sm font-semibold`}
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Slide-Out Mini Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 right-0 h-full w-full max-w-md ${bgColor} z-50 flex flex-col`}
            >
              {/* Cart Header */}
              <div className={`p-6 border-b ${borderColor}`}>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-bold">Your Bag</h2>
                  <button onClick={() => setIsCartOpen(false)} className="p-2 hover:opacity-60 transition-opacity">
                    <CloseIcon className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Cart Items */}
              <div className="flex-grow overflow-y-auto p-6">
                <AnimatePresence mode="popLayout">
                  {cart.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-12"
                    >
                      <ShoppingCartIcon className={`w-16 h-16 mx-auto mb-4 opacity-30`} />
                      <p className="text-sm uppercase tracking-widest opacity-60">Your bag is empty</p>
                    </motion.div>
                  ) : (
                    cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="flex gap-4 mb-6 pb-6 border-b last:border-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-32 object-cover"
                        />
                        <div className="flex-grow">
                          <h3 className="font-display text-sm font-medium mb-1">{item.name}</h3>
                          <p className={`text-sm ${accentColor} mb-3`}>${item.price.toLocaleString()}</p>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 hover:opacity-60 transition-opacity"
                            >
                              <MinusIcon className="w-4 h-4" />
                            </button>
                            <span className="text-sm w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 hover:opacity-60 transition-opacity"
                            >
                              <PlusIcon className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="ml-auto p-1 hover:opacity-60 transition-opacity"
                            >
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className={`p-6 border-t ${borderColor}`}>
                  <div className="flex justify-between mb-4">
                    <span className="text-sm uppercase tracking-widest">Subtotal</span>
                    <span className="font-display text-xl">${cartTotal.toLocaleString()}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 ${
                      theme === 'editorial'
                        ? 'bg-editorial-black text-editorial-cream'
                        : 'bg-noir-cream text-noir-black'
                    } uppercase tracking-widest text-sm font-semibold`}
                  >
                    Checkout
                  </motion.button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Studio Live Preview HUD */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className={`fixed bottom-6 right-6 z-40 ${bgColor} shadow-2xl rounded-lg overflow-hidden border ${borderColor}`}
      >
        <div className={`p-4 border-b ${borderColor}`}>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <PaletteIcon className="w-4 h-4" />
            Studio Preview HUD
          </h3>
        </div>
        <div className="p-4 space-y-4 min-w-[280px]">
          {/* Palette Switcher */}
          <div>
            <label className="text-xs uppercase tracking-widest opacity-60 mb-2 block">Theme</label>
            <div className="flex gap-2">
              <motion.button
                onClick={() => setTheme('editorial')}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 py-2 text-xs uppercase tracking-widest ${
                  theme === 'editorial'
                    ? 'bg-editorial-gold text-editorial-black'
                    : 'border border-gray-300'
                }`}
              >
                Cream
              </motion.button>
              <motion.button
                onClick={() => setTheme('noir')}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 py-2 text-xs uppercase tracking-widest ${
                  theme === 'noir'
                    ? 'bg-noir-silver text-noir-black'
                    : 'border border-gray-600'
                }`}
              >
                Noir
              </motion.button>
            </div>
          </div>

          {/* Layout Grid Toggle */}
          <div>
            <label className="text-xs uppercase tracking-widest opacity-60 mb-2 block">Grid Layout</label>
            <div className="flex gap-2">
              <motion.button
                onClick={() => setLayoutMode('classic')}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 py-2 text-xs uppercase tracking-widest flex items-center justify-center gap-2 ${
                  layoutMode === 'classic'
                    ? `${theme === 'editorial' ? 'bg-editorial-black text-editorial-cream' : 'bg-noir-cream text-noir-black'}`
                    : `border ${borderColor}`
                }`}
              >
                <GridIcon className="w-4 h-4" />
                Classic
              </motion.button>
              <motion.button
                onClick={() => setLayoutMode('asymmetric')}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 py-2 text-xs uppercase tracking-widest flex items-center justify-center gap-2 ${
                  layoutMode === 'asymmetric'
                    ? `${theme === 'editorial' ? 'bg-editorial-black text-editorial-cream' : 'bg-noir-cream text-noir-black'}`
                    : `border ${borderColor}`
                }`}
              >
                <LayoutIcon className="w-4 h-4" />
                Staggered
              </motion.button>
            </div>
          </div>

          {/* Cart Simulation Trigger */}
          <div>
            <label className="text-xs uppercase tracking-widest opacity-60 mb-2 block">Cart Preview</label>
            <motion.button
              onClick={forceToggleCart}
              whileTap={{ scale: 0.95 }}
              className={`w-full py-2 text-xs uppercase tracking-widest flex items-center justify-center gap-2 ${
                theme === 'editorial' ? 'bg-editorial-gold/20 text-editorial-black' : 'bg-noir-silver/20 text-noir-cream'
              }`}
            >
              <ShoppingCartIcon className="w-4 h-4" />
              {isCartOpen ? 'Hide Cart' : 'Show Cart'} ({cartItemCount} items)
            </motion.button>
          </div>

          {/* Responsive Breakpoint Previewer */}
          <div>
            <label className="text-xs uppercase tracking-widest opacity-60 mb-2 block">Viewport</label>
            <div className="flex gap-2">
              {[
                { label: 'Mobile', width: 375 },
                { label: 'Tablet', width: 768 },
                { label: 'Desktop', width: null },
              ].map(({ label, width }) => (
                <motion.button
                  key={label}
                  onClick={() => setViewportWidth(width)}
                  whileTap={{ scale: 0.95 }}
                  className={`flex-1 py-2 text-xs uppercase tracking-widest ${
                    viewportWidth === width
                      ? `${theme === 'editorial' ? 'bg-editorial-black text-editorial-cream' : 'bg-noir-cream text-noir-black'}`
                      : `border ${borderColor}`
                  }`}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className={`py-16 px-4 border-t ${borderColor}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="font-display text-2xl font-bold mb-4">
                AVANT<span className={accentColor}>ARCHIVE</span>
              </h3>
              <p className="text-sm leading-relaxed opacity-70">
                Redefining luxury through exceptional craftsmanship and contemporary vision.
              </p>
            </div>
            {/* Links */}
            <div>
              <h4 className="text-xs uppercase tracking-widest mb-4">Explore</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Collections</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Lookbook</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Atelier</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Press</a></li>
              </ul>
            </div>
            {/* Customer Care */}
            <div>
              <h4 className="text-xs uppercase tracking-widest mb-4">Customer Care</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Shipping</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Returns</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Size Guide</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Contact</a></li>
              </ul>
            </div>
            {/* Social */}
            <div>
              <h4 className="text-xs uppercase tracking-widest mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="p-2 border rounded-full hover:opacity-60 transition-opacity">
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 border rounded-full hover:opacity-60 transition-opacity">
                  <FacebookIcon className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 border rounded-full hover:opacity-60 transition-opacity">
                  <TwitterIcon className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 border rounded-full hover:opacity-60 transition-opacity">
                  <PinterestIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className={`pt-8 border-t ${borderColor} text-center text-sm opacity-50`}>
            <p>&copy; 2024 Avant Archive. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Viewport Simulator Overlay */}
      {viewportWidth && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 pointer-events-none z-[60] flex items-start justify-center pt-4"
        >
          <div
            className="bg-black/80 text-white px-4 py-2 rounded-full text-xs uppercase tracking-widest"
            style={{ maxWidth: viewportWidth }}
          >
            Simulating {viewportWidth}px viewport
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default App;
