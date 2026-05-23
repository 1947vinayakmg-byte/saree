/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Search, 
  MapPin, 
  Phone, 
  Clock, 
  Heart, 
  Trash2, 
  Plus, 
  Minus, 
  ChevronRight, 
  BadgePercent, 
  ShieldCheck, 
  Sparkles, 
  Check, 
  ArrowLeft,
  ArrowRight,
  Info,
  Calendar,
  Layers,
  Award
} from 'lucide-react';

import { Saree, CartItem, Order, FilterState } from './types';
import { SAREES, CATEGORIES, TESTIMONIALS, SHOWROOMS, INSTAGRAM_PHOTOS, SAMPLE_REVIEWS } from './data';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SareeCard from './components/SareeCard';
import WhatsAppButton from './components/WhatsAppButton';
import RazorpayModal from './components/RazorpayModal';
import ShiprocketEstimator from './components/ShiprocketEstimator';

export default function App() {
  // Page Routing State
  const [currentPage, setCurrentPage] = useState<string>('home'); // 'home', 'collections', 'about', 'contact', 'cart'
  
  // Selected Saree for details view
  const [selectedSaree, setSelectedSaree] = useState<Saree | null>(null);

  // Search and Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'all',
    color: 'all',
    priceRange: [10000, 80000],
    sort: 'featured',
    handloomOnly: false
  });

  // Shopping Cart & Favorites state, persisted in LocalStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('swarnam_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('swarnam_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Order state & simulated success receipt
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false);
  const [shippingFee, setShippingFee] = useState(0);
  const [shippingCarrier, setShippingCarrier] = useState('Standard Courier service (Shiprocket insured)');

  // Contact Page Form
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Checkout Form Details
  const [deliveryDetails, setDeliveryDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    state: 'Karnataka',
  });
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('online');

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('swarnam_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('swarnam_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (saree: Saree) => {
    setCart(prev => {
      const existing = prev.find(item => item.saree.id === saree.id);
      if (existing) {
        return prev.map(item => 
          item.saree.id === saree.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { saree, quantity: 1 }];
    });
    // Visual Notification
    alert(`Added "${saree.name}" to your luxury heritage bag.`);
  };

  const updateQuantity = (sareeId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.saree.id === sareeId) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    }));
  };

  const removeFromCart = (sareeId: string) => {
    setCart(prev => prev.filter(item => item.saree.id !== sareeId));
  };

  const toggleFavorite = (sareeId: string) => {
    setFavorites(prev => {
      if (prev.includes(sareeId)) {
        return prev.filter(id => id !== sareeId);
      } else {
        return [...prev, sareeId];
      }
    });
  };

  const viewSareeDetails = (saree: Saree) => {
    setSelectedSaree(saree);
    setCurrentPage('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart financial calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.saree.price * item.quantity, 0);
  const cartOriginalSubtotal = cart.reduce((sum, item) => sum + item.saree.originalPrice * item.quantity, 0);
  const totalSavings = cartOriginalSubtotal - cartSubtotal;
  const grandTotal = cartSubtotal + shippingFee;

  // Filtered Sarees Engine
  const getFilteredSarees = () => {
    return SAREES.filter(saree => {
      // Category filter
      if (selectedCategory !== 'all' && saree.category !== selectedCategory) {
        return false;
      }
      // Search filter (name, SKU, color, fabric)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = saree.name.toLowerCase().includes(query);
        const matchesFabric = saree.fabric.toLowerCase().includes(query);
        const matchesColor = saree.color.toLowerCase().includes(query);
        const matchesSku = saree.sku.toLowerCase().includes(query);
        if (!matchesName && !matchesFabric && !matchesColor && !matchesSku) {
          return false;
        }
      }
      // Color Facet Filter
      if (filters.color !== 'all' && !saree.color.toLowerCase().includes(filters.color.toLowerCase())) {
        return false;
      }
      // Handloom Filter
      if (filters.handloomOnly && !saree.handloom) {
        return false;
      }
      // Price slide boundary
      if (saree.price < filters.priceRange[0] || saree.price > filters.priceRange[1]) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (filters.sort === 'price-low') return a.price - b.price;
      if (filters.sort === 'price-high') return b.price - a.price;
      if (filters.sort === 'rating') return b.rating - a.rating;
      return 0; // Default Featured (raw array sorting)
    });
  };

  const handleShiprocketRate = (fee: number, courier: string) => {
    setShippingFee(fee);
    setShippingCarrier(courier);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your shopping bag is empty indeed.");
      return;
    }

    if (paymentMethod === 'online') {
      setIsRazorpayOpen(true);
    } else {
      // Simulate COD processing instantly
      processOrder('COD_HANDSHAKE_MOCK');
    }
  };

  const processOrder = (payId: string) => {
    const confirmationId = `SWN-${Math.floor(Math.random() * 900000 + 100000)}`;
    const newOrder: Order = {
      id: confirmationId,
      items: [...cart],
      customerDetails: { ...deliveryDetails },
      paymentMethod,
      paymentId: payId,
      shippingOption: 'standard',
      shippingFee,
      totalAmount: grandTotal,
      date: new Date().toLocaleDateString('en-IN'),
      status: 'pending'
    };

    setPlacedOrder(newOrder);
    setCart([]); // Reset Cart
    setIsRazorpayOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetOrderSession = () => {
    setPlacedOrder(null);
    setCurrentPage('home');
  };

  // Indian format INR currency converter
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const filteredItems = getFilteredSarees();

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-stone-850 selection:bg-[#C5A059]/40 flex flex-col font-sans">
      
      {/* Header and top navigation */}
      <Navbar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        cart={cart}
        setIsCartOpen={(val) => { if(val) setCurrentPage('cart') }}
        searchQuery={searchQuery}
        setSearchQuery={(query) => {
          setSearchQuery(query);
          setCurrentPage('collections');
        }}
        favoritesCount={favorites.length}
      />

      {/* Primary Layout Engine / Route Views */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: HOME PAGE */}
          {currentPage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-16"
            >
              {/* Grand Elegant Hero Section */}
              <section className="relative h-[80vh] md:h-[85vh] bg-[#1A060A] text-stone-100 overflow-hidden flex items-center justify-center border-b border-[#C5A059]/30">
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1A060A] via-[#1A060A]/70 to-[#1A060A]/20 z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1920&q=80" 
                    alt="Swarnam Silk Showcase Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center scale-102 filter brightness-[0.7] opacity-85"
                  />
                </div>

                <div className="max-w-7xl mx-auto w-full px-4 lg:px-8 relative z-20 text-center md:text-left">
                  <div className="max-w-2xl space-y-6">
                    <div className="flex items-center space-x-2.5 justify-center md:justify-start">
                      <span className="w-8 h-[1px] bg-[#C5A059]" />
                      <span className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-semibold">
                        Pure Traditional Handloom Silks
                      </span>
                      <span className="w-8 h-[1px] bg-[#C5A059]" />
                    </div>

                    <h2 className="font-serif text-4xl sm:text-5xl lg:text-7xl tracking-wide font-normal leading-tight text-white">
                      The Heritage of <span className="font-serif uppercase block mt-1 tracking-wider text-amber-100 font-medium">Gold & Threads</span>
                    </h2>

                    <p className="text-sm md:text-base text-stone-300 font-light leading-relaxed max-w-lg">
                      Enter the corridors of Swarnam, celebrating standard South Indian weavers and registered craft communities since 1926. Draped by royalty, preserved as family heilooms.
                    </p>

                    <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                      <button
                        onClick={() => { setSelectedCategory('all'); setCurrentPage('collections'); }}
                        className="bg-[#C5A059] hover:bg-[#B8934C] text-[#2B0E13] px-8 py-3.5 font-serif text-xs uppercase tracking-widest font-bold rounded shadow-lg hover:shadow-2xl transition-all"
                      >
                        Explore Showroom Loom
                      </button>
                      <button
                        onClick={() => { setSelectedCategory('wedding'); setCurrentPage('collections'); }}
                        className="border-2 border-[#C5A059] hover:bg-[#C5A059]/10 text-amber-100 px-8 py-3 font-serif text-xs uppercase tracking-widest font-medium rounded transition-all"
                      >
                        Bridal Muhurtham
                      </button>
                    </div>
                  </div>
                </div>

                {/* Ambient Downward link */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center animate-bounce hidden sm:block z-20">
                  <p className="text-[10px] tracking-widest uppercase text-[#C5A059] mb-1">Scroll to inspect</p>
                  <div className="w-[1.5px] h-10 bg-[#C5A059]/50 mx-auto" />
                </div>
              </section>

              {/* Saree Categories Circles Row */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
                <div className="space-y-2 mb-10">
                  <h3 className="font-serif text-2xl lg:text-3xl text-[#5C161E] font-medium tracking-wide">
                    Weave Categories
                  </h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#C5A56C] font-semibold -mt-1 block">
                    Choose from authentic Indian provinces
                  </p>
                  <div className="w-16 h-[1.5px] bg-[#C5A059] mx-auto mt-2" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 justify-center">
                  {[
                    { id: 'kanchipuram', name: 'Kanchipuram Silk', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80' },
                    { id: 'banarasi', name: 'Banarasi Brocade', img: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=300&q=80' },
                    { id: 'mysore', name: 'Mysore Crepe', img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=300&q=80' },
                    { id: 'ilkal', name: 'Ilkal Checks', img: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=300&q=80' },
                    { id: 'wedding', name: 'Bridal Heavies', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=300&q=80' },
                    { id: 'organza', name: 'Loom Organzas', img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=300&q=80' }
                  ].map((cat) => (
                    <div 
                      key={cat.id}
                      onClick={() => { setSelectedCategory(cat.id); setCurrentPage('collections'); }}
                      className="group cursor-pointer flex flex-col items-center space-y-3"
                    >
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-[#C5A059]/25 group-hover:border-[#C5A059] p-1 shadow-sm group-hover:shadow-lg transition-all duration-350 bg-[#FDFCF7]">
                        <img 
                          src={cat.img} 
                          alt={cat.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded-full filter saturate-[0.85] group-hover:saturate-[1.05]"
                        />
                      </div>
                      <h4 className="font-serif text-sm text-[#2B1B17] group-hover:text-[#5C161E] tracking-wider transition-colors">
                        {cat.name}
                      </h4>
                    </div>
                  ))}
                </div>
              </section>

              {/* Spotlight Banner Split: Wedding Muhurtham Collection */}
              <section className="bg-[#FAF4EB] border-y border-[#C5A059]/20 py-16">
                <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Left: Beautiful detailed catalog collage */}
                  <div className="relative group overflow-hidden rounded-xl border border-[#C5A059]/20 shadow-xl max-h-[500px]">
                    <img 
                      src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80" 
                      alt="Wedding Muhurtham Red Saree"
                      referrerPolicy="no-referrer"
                      className="w-full object-cover aspect-[4/5] object-center group-hover:scale-103 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-[#5C161E]/15" />
                    <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded border border-[#C5A059]/30 text-center">
                      <p className="font-mono text-[9.5px] text-[#C5A059] font-black uppercase tracking-widest mb-1">Authentic 32 Days Weaving Craft</p>
                      <h4 className="font-serif text-base text-[#5C161E] font-medium tracking-wide">Featured Saree: Mangalya Red Muhurtham Handloom</h4>
                    </div>
                  </div>

                  {/* Right: Pure Brand Story & CTA */}
                  <div className="space-y-6 text-left">
                    <span className="text-[#C5A059] text-xs uppercase tracking-[0.25em] font-sans font-black block">The Sovereign Choice</span>
                    <h3 className="font-serif text-3xl md:text-4xl text-[#5C161E] font-semibold leading-tight">
                      Muhurtham Bridal Collection
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Sourced direct from our weavers guild of Kanchipuram, our wedding silk sarees boast unmatched fabric thickness and original zari compositions. Hand-stitched with blessings, portraying traditional motifs like peacocks, doli palanquins, and pure mango borders.
                    </p>
                    <div className="p-4 bg-white/80 border border-[#C5A059]/15 rounded-md text-xs leading-relaxed text-stone-700">
                      📜 <span className="font-semibold text-stone-800">Swarnam Guarantee:</span> Every wedding collection piece undergoes meticulous thread validation and arrives in our cedar moisture-proof keepsake safety chest with our signed master weaver guarantee certificate.
                    </div>
                    <button
                      onClick={() => { setSelectedCategory('wedding'); setCurrentPage('collections'); }}
                      className="inline-flex items-center space-x-2 bg-[#5C161E] hover:bg-[#4A101C] text-amber-100 px-6 py-3 rounded text-xs font-serif uppercase tracking-widest font-bold transition-all"
                    >
                      <span>Explore Bridal Heritage looms</span>
                      <ChevronRight className="w-4 h-4 text-[#C5A059]" />
                    </button>
                  </div>

                </div>
              </section>

              {/* Featured items (Best Sellers & New Arrivals Showcase Tab) */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
                <div className="space-y-2 mb-12">
                  <h3 className="font-serif text-2xl lg:text-3xl text-[#5C161E] font-medium tracking-wide">
                    Our Curated Masterpieces
                  </h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#C5A56C] font-semibold -mt-1 block">
                    Finest thread creations in high demand
                  </p>
                  <div className="w-16 h-[1.5px] bg-[#C5A059] mx-auto mt-2" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {SAREES.slice(0, 4).map((saree) => (
                    <SareeCard 
                      key={saree.id}
                      saree={saree}
                      onViewDetails={viewSareeDetails}
                      onAddToCart={addToCart}
                      onToggleFavorite={toggleFavorite}
                      isFavorite={favorites.includes(saree.id)}
                    />
                  ))}
                </div>

                <div className="pt-10">
                  <button
                    onClick={() => { setSelectedCategory('all'); setCurrentPage('collections'); }}
                    className="border-2 border-[#5C161E] hover:bg-[#5C161E] hover:text-amber-100 text-[#5C161E] px-8 py-3.5 font-serif text-xs uppercase tracking-widest font-bold rounded transition-all"
                  >
                    View Entire Traditional Showcase
                  </button>
                </div>
              </section>

              {/* Spotlights: The Ilkal Checks & Heritage Kasuti */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#1A060A]/95 text-stone-100 p-8 md:p-12 rounded-xl border-y border-[#C5A059]/40 relative overflow-hidden shadow-2xl">
                  {/* Subtle golden grid backdrop effect */}
                  <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
                  
                  <div className="lg:col-span-7 space-y-5 text-left relative z-10">
                    <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-semibold tracking-widest uppercase">
                      <Layers className="w-4 h-4" /> <span>Heritage Revival Project</span>
                    </div>
                    <h3 className="font-serif text-2xl md:text-3.5xl tracking-wide leading-tight">
                      Classic Ilkal & Handloomed Kasuti
                    </h3>
                    <p className="text-sm text-stone-300 leading-relaxed font-light">
                      We highlight the rural weavers of Ilkal. Known for their intricate checks and standard temple 'Tope Teni' red silk borders, our Ilkal sarees undergo traditional dual-thread Kasuti embroidery by rural women, keeping centuries-old craft guild guilds empowered.
                    </p>
                    <div className="flex items-center space-x-6 text-[#C5A059] text-xs font-mono">
                      <span>✓ 100% Breathable Silk-Cotton</span>
                      <span>✓ Traditional Kasuti Stitching</span>
                    </div>
                    <button
                      onClick={() => { setSelectedCategory('ilkal'); setCurrentPage('collections'); }}
                      className="bg-[#C5A059] text-[#1A060A] text-xs font-serif uppercase tracking-widest font-bold px-6 py-3 rounded hover:bg-[#B8934C] transition"
                    >
                      Shop Ilkal Collections
                    </button>
                  </div>

                  <div className="lg:col-span-5 relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80" 
                      alt="Earthy Ilkal Saree Close"
                      referrerPolicy="no-referrer"
                      className="w-full h-64 object-cover object-center rounded border border-[#C5A059]/30 filter saturate-[0.8] hover:saturate-[1.1] transition-all"
                    />
                  </div>
                </div>
              </section>

              {/* Customer Testimonials Section */}
              <section className="bg-stone-50 border-y border-[#C5A059]/10 py-16 text-center">
                <div className="max-w-5xl mx-auto px-4 lg:px-8 space-y-12">
                  <div className="space-y-2">
                    <span className="text-[#C5A059] text-xs uppercase tracking-[0.25em] font-sans font-black block">True Patrons</span>
                    <h3 className="font-serif text-2xl lg:text-3xl text-[#5C161E] font-medium tracking-wide">
                      Review Echoes of Dignity
                    </h3>
                    <div className="w-16 h-[1px] bg-[#C5A059] mx-auto mt-2" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    {TESTIMONIALS.map((test) => (
                      <div 
                        key={test.id}
                        className="bg-white p-6 rounded-lg border border-[#C5A059]/10 shadow-sm flex flex-col justify-between"
                      >
                        <p className="text-stone-600 text-xs leading-relaxed italic mb-4">
                          "{test.comment}"
                        </p>
                        <div>
                          <div className="flex text-amber-500 mb-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span key={i} className="text-sm">★</span>
                            ))}
                          </div>
                          <h4 className="font-serif text-[13px] text-stone-900 font-bold">{test.name}</h4>
                          <span className="text-[10.5px] uppercase tracking-wider text-stone-400 block mt-0.5">{test.location} • Verified Draper</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Modern Instagram Gallery Section */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8 text-center pb-8">
                <div className="space-y-2 mb-8">
                  <h3 className="font-serif text-xl tracking-wide text-stone-850">
                    Draped on Instagram
                  </h3>
                  <p className="text-[11px] text-[#C5A059] font-mono uppercase tracking-widest font-semibold">
                    Tag us @SwarnamSilksHeritage to get featured in our silk hall of fame
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                  {INSTAGRAM_PHOTOS.map((photo) => (
                    <div 
                      key={photo.id}
                      className="group relative overflow-hidden aspect-square self-center bg-stone-100 rounded-md border border-[#C5A059]/10"
                    >
                      <img 
                        src={photo.url} 
                        alt="Instagram style saree drape closeup"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter saturate-[0.8] hover:saturate-[1.1] transition-all duration-350"
                      />
                      <div className="absolute inset-0 bg-[#5C161E]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-stone-50 text-xs font-medium font-sans">
                        <span>❤️ {photo.likes} Likes</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

            </motion.div>
          )}

          {/* VIEW 2: COLLECTIONS PAGE */}
          {currentPage === 'collections' && (
            <motion.div
              key="page-collections"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 lg:px-8 py-8"
            >
              
              {/* Category Header banner info */}
              <div className="bg-[#FAF8F5] border border-[#C5A059]/20 rounded-xl p-6 mb-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-[#FAF8F5] to-[#FAF8F5]/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500 via-stone-300 to-transparent pointer-events-none" />
                <div className="space-y-2 relative z-10 max-w-2xl">
                  <h2 className="font-serif text-3xl text-[#5C161E] font-medium uppercase tracking-wide">
                    {selectedCategory === 'all' 
                      ? "The Swarnam Heirloom Directory" 
                      : `${CATEGORIES.find(c => c.id === selectedCategory)?.name || ""} Weaves`
                    }
                  </h2>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Check standard weaving dimensions, pure gold zari composition guarantees, and organic loom patterns. Apply standard filters below to select your heirloom.
                  </p>
                </div>
                
                {/* Reset button if filter is active */}
                {(selectedCategory !== 'all' || searchQuery || filters.handloomOnly) && (
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                      setFilters(prev => ({ ...prev, handloomOnly: false, color: 'all' }));
                    }}
                    className="mt-4 md:mt-0 bg-[#5C161E]/5 text-[#5C161E] hover:bg-[#5C161E]/15 border border-[#5C161E]/20 px-4 py-2 rounded text-xs uppercase tracking-wider font-semibold"
                  >
                    Clear Filter Filters
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* Desktop Left Faceted Sidebar Filters */}
                <aside className="space-y-6 lg:col-span-1 border border-[#C5A059]/15 rounded-xl p-5 bg-[#FDFCF9] text-left">
                  <div className="border-b border-[#C5A059]/15 pb-3">
                    <h4 className="font-serif text-sm uppercase tracking-wider text-[#5C161E] font-bold">Refine Sanctuary</h4>
                  </div>

                  {/* Categories Facet */}
                  <div className="space-y-2.5">
                    <span className="block text-xs font-bold text-stone-600 uppercase tracking-widest">Heritage Origin</span>
                    <div className="flex flex-col space-y-1.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setSelectedCategory(cat.id);
                            window.scrollTo(0,0);
                          }}
                          className={`text-left text-xs py-1.5 px-2 rounded font-serif tracking-wider ${
                            selectedCategory === cat.id 
                              ? 'bg-[#5C161E] text-stone-105 font-bold shadow-sm' 
                              : 'text-stone-700 hover:bg-stone-100 hover:text-[#5C161E]'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color Facet Filter */}
                  <div className="space-y-2 border-t border-[#C5A059]/10 pt-4">
                    <span className="block text-xs font-bold text-stone-600 uppercase tracking-widest">Shade Hue</span>
                    <select
                      value={filters.color}
                      onChange={(e) => setFilters(p => ({ ...p, color: e.target.value }))}
                      className="w-full text-xs p-2.5 rounded bg-white border border-stone-300 focus:outline-[#C5A059] text-stone-850"
                    >
                      <option value="all">All Traditional Shades (Multi)</option>
                      <option value="red">Red / Crimson / Maroon</option>
                      <option value="blue">Royal Imperial Blue</option>
                      <option value="green">Deep Emerald Green</option>
                      <option value="gold">Mustard Gold / Yellow</option>
                      <option value="pink">Blush Pink</option>
                      <option value="white">Ivory / Natural White</option>
                    </select>
                  </div>

                  {/* Handloom Only Checklist */}
                  <div className="flex items-center space-x-2 pt-2 border-t border-[#C5A059]/10 pt-4">
                    <input
                      type="checkbox"
                      id="handloom-only-cb"
                      checked={filters.handloomOnly}
                      onChange={(e) => setFilters(p => ({ ...p, handloomOnly: e.target.checked }))}
                      className="rounded text-[#5C161E] focus:ring-[#C5A059] bg-white border-stone-300 h-4 w-4"
                    />
                    <label htmlFor="handloom-only-cb" className="text-xs text-stone-700 font-medium cursor-pointer">
                      ⭐ Restrict to Handloom-only
                    </label>
                  </div>

                  {/* Pricing boundary explanation */}
                  <div className="space-y-2 border-t border-[#C5A059]/10 pt-4 text-xs text-stone-500 bg-[#FDFCF7]/50 p-2.5 rounded border border-dotted border-stone-200">
                    <span className="font-semibold block text-stone-605">Price Assurance Statement</span>
                    Our silk threads are priced in synchronization with silver commodity rates and true hand-weaving effort metrics. Standard COD verification ensures perfect safety.
                  </div>

                </aside>

                {/* Right Side Showcase Grid */}
                <div className="lg:col-span-3 space-y-6">
                  
                  {/* Sorting & Result Counts bar */}
                  <div className="flex justify-between items-center bg-white p-3 border border-[#C5A059]/10 rounded-lg shadow-sm">
                    <span className="text-xs text-stone-500 font-sans">
                      Displaying <span className="text-[#5C161E] font-bold font-mono">{filteredItems.length}</span> luxury sarees in curated directory
                    </span>

                    <div className="flex items-center space-x-2">
                      <span className="text-stone-400 text-xs hidden sm:inline">Sort:</span>
                      <select
                        value={filters.sort}
                        onChange={(e: any) => setFilters(p => ({ ...p, sort: e.target.value }))}
                        className="text-xs p-1.5 bg-stone-50 border border-stone-200 rounded focus:outline-[#C5A059] text-stone-800"
                      >
                        <option value="featured">Featured Weaves</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Rating Stat</option>
                      </select>
                    </div>
                  </div>

                  {/* Empty state if nothing matches */}
                  {filteredItems.length === 0 && (
                    <div className="text-center py-16 bg-[#FAF8F5] rounded-xl border border-stone-200">
                      <span className="text-3xl text-stone-300">🔍</span>
                      <h4 className="font-serif text-lg text-stone-700 font-medium mt-3">Weave Selection Unmatched</h4>
                      <p className="text-stone-500 text-xs max-w-sm mx-auto mt-1 leading-relaxed">
                        We currently do not have matching configurations for standard queries. Clear filters or ask our concierge directly on WhatsApp.
                      </p>
                      <button
                        onClick={() => {
                          setSelectedCategory('all');
                          setSearchQuery('');
                          setFilters(p => ({ ...p, color: 'all', handloomOnly: false }));
                        }}
                        className="mt-4 bg-[#5C161E] text-amber-100 text-xs font-serif uppercase tracking-widest font-bold px-6 py-2.5 rounded hover:bg-[#4A101C]"
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}

                  {/* Active Products Listing Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredItems.map((saree) => (
                      <SareeCard 
                        key={saree.id}
                        saree={saree}
                        onViewDetails={viewSareeDetails}
                        onAddToCart={addToCart}
                        onToggleFavorite={toggleFavorite}
                        isFavorite={favorites.includes(saree.id)}
                      />
                    ))}
                  </div>

                </div>

              </div>

            </motion.div>
          )}

          {/* VIEW 3: PRODUCT DETAILS PAGE */}
          {currentPage === 'details' && selectedSaree && (
            <motion.div
              key="page-details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 lg:px-8 py-8"
            >
              
              {/* Back to navigation link */}
              <button
                onClick={() => {
                  setCurrentPage('collections');
                  window.scrollTo(0,0);
                }}
                className="inline-flex items-center space-x-1.5 text-xs text-stone-500 hover:text-[#5C161E] font-medium uppercase tracking-wider mb-6 group transition-colors"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span>Return to Curated Directory</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                {/* Left side: Images display */}
                <div className="lg:col-span-5 space-y-4">
                  
                  {/* Master View Image Stage */}
                  <div className="aspect-[4/5] bg-stone-100 rounded-lg overflow-hidden border border-[#C5A059]/20 shadow">
                    <img 
                      src={selectedSaree.image} 
                      alt={selectedSaree.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Thumbnails fallback row */}
                  {selectedSaree.images && selectedSaree.images.length > 1 && (
                    <div className="grid grid-cols-3 gap-2">
                      {selectedSaree.images.map((thumbUrl, idx) => (
                        <div 
                          key={idx}
                          className="aspect-[4/5] rounded bg-stone-50 overflow-hidden border border-stone-200 hover:border-[#C5A059] transition-all cursor-pointer p-0.5"
                          onClick={() => {
                            // Update display swap image
                            setSelectedSaree(prev => prev ? { ...prev, image: thumbUrl } : null)
                          }}
                        >
                          <img 
                            src={thumbUrl} 
                            alt={`Loom focus closeup thumbnail ${idx + 1}`} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Weaver Guarantee Certificate note */}
                  <div className="bg-[#FAF8F5] border border-dotted border-[#C5A059]/30 rounded-lg p-3 text-center">
                    <p className="text-[10.5px] text-[#5C161E] font-serif font-black uppercase tracking-widest">
                      🌿 100% Guaranteed Silk-Weaver Traceability
                    </p>
                    <p className="text-[10px] text-stone-500 mt-1 leading-snug">
                      Authorized by development authorities. Arrives wrapped with dry cedar insect repellent leaves.
                    </p>
                  </div>
                </div>

                {/* Right side: Product Spec pricing detail */}
                <div className="lg:col-span-7 space-y-6 text-left">
                  
                  <div className="space-y-2 pb-4 border-b border-stone-200">
                    <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-semibold uppercase tracking-widest product-category-badge">
                      <Award className="w-3.5 h-3.5" /> <span>{selectedSaree.fabric}</span>
                    </div>

                    <h2 className="font-serif text-2xl lg:text-3.5xl tracking-wide text-[#2B1B17] font-semibold leading-snug">
                      {selectedSaree.name}
                    </h2>

                    {/* Saree Ratings */}
                    <div className="flex items-center space-x-2">
                      <div className="flex text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className="text-sm">★</span>
                        ))}
                      </div>
                      <span className="text-xs text-stone-500 font-mono">
                        {selectedSaree.rating} stars ({selectedSaree.reviewsCount} customer drapes verified)
                      </span>
                    </div>
                  </div>

                  {/* Pricing Information */}
                  <div className="bg-[#FDFCF9] border border-[#C5A059]/20 p-4.5 rounded-lg flex items-center justify-between">
                    <div>
                      <span className="text-[10.5px] uppercase tracking-widest text-[#C5A059] font-black block mb-0.5">Sanctuary pricing</span>
                      <div className="flex items-baseline space-x-3">
                        <span className="font-serif text-[#5C161E] text-2xl font-black">
                          {formatINR(selectedSaree.price)}
                        </span>
                        <span className="text-stone-400 text-sm line-through">
                          {formatINR(selectedSaree.originalPrice)}
                        </span>
                      </div>
                      <span className="text-stone-505 text-[10.5px] block mt-0.5">Inclusive of standard custom duties and Indian GST</span>
                    </div>

                    <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-1 rounded max-w-max">
                      Save {Math.round(((selectedSaree.originalPrice - selectedSaree.price) / selectedSaree.originalPrice)*100)}% off
                    </span>
                  </div>

                  {/* Brief description story */}
                  <div className="space-y-2">
                    <h4 className="font-serif text-sm tracking-wide text-stone-800 font-semibold uppercase">The Weaver Story</h4>
                    <p className="text-xs leading-relaxed text-stone-655 font-light leading-relaxed">
                      {selectedSaree.description}
                    </p>
                  </div>

                  {/* Key Specifications checklist */}
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="space-y-2 bg-[#FAF8F5]/85 p-3 rounded border border-[#C5A059]/10">
                      <span className="block text-stone-400 font-medium">Saree Tint</span>
                      <span className="block font-semibold text-stone-800">{selectedSaree.color}</span>
                    </div>
                    <div className="space-y-2 bg-[#FAF8F5]/85 p-3 rounded border border-[#C5A059]/10">
                      <span className="block text-stone-400 font-medium font-sans">Zari Composition</span>
                      <span className="block font-semibold text-[#5C161E]">{selectedSaree.zariType}</span>
                    </div>
                    <div className="space-y-2 bg-[#FAF8F5]/85 p-3 rounded border border-[#C5A059]/10">
                      <span className="block text-stone-400 font-medium font-sans">Border Style Detail</span>
                      <span className="block font-semibold text-stone-800">{selectedSaree.borderType}</span>
                    </div>
                    <div className="space-y-2 bg-[#FAF8F5]/85 p-3 rounded border border-[#C5A059]/10">
                      <span className="block text-stone-405 font-medium font-sans">Weaving Period</span>
                      <span className="block font-semibold text-emerald-700">{selectedSaree.weavingTime}</span>
                    </div>
                  </div>

                  {/* Core CTA Actions */}
                  <div className="pt-3 flex flex-col sm:flex-row gap-4 border-t border-stone-200">
                    <button
                      onClick={() => addToCart(selectedSaree)}
                      className="w-full sm:w-1/2 bg-[#5C161E] hover:bg-[#4A101C] text-amber-100 py-3.5 rounded text-xs font-serif uppercase tracking-widest font-black transition-all flex items-center justify-center space-x-2"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
                      <span>Add to Heritage Bag</span>
                    </button>
                    
                    <button
                      onClick={() => toggleFavorite(selectedSaree.id)}
                      className="w-full sm:w-1/2 bg-white hover:bg-[#FAF8F5] text-stone-700 font-semibold tracking-wider border border-stone-300 rounded text-xs py-3.5 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Heart className={`w-4 h-4 ${favorites.includes(selectedSaree.id) ? 'fill-[#5C161E] text-[#5C161E]' : 'text-stone-550'}`} />
                      <span>{favorites.includes(selectedSaree.id) ? "Wishlisted Premium" : "Pin to Wishlist"}</span>
                    </button>
                  </div>

                  {/* Shiprocket rates lookup drawer */}
                  <div className="pt-2">
                    <ShiprocketEstimator />
                  </div>

                  {/* Core specifications detail details list */}
                  <div className="border-t border-stone-200 pt-6">
                    <h4 className="font-serif text-sm uppercase tracking-wide text-stone-850 font-bold mb-3">Loom Specifications</h4>
                    <div className="border border-stone-200 rounded divide-y divide-stone-200 text-xs">
                      <div className="flex p-2.5 bg-stone-50"><span className="w-1/3 text-stone-405">SKU Standard Code</span><span className="w-2/3 font-mono font-semibold text-stone-705">{selectedSaree.sku}</span></div>
                      <div className="flex p-2.5"><span className="w-1/3 text-stone-405">Insured Sizing Width</span><span className="w-2/3 text-stone-705">{selectedSaree.length}</span></div>
                      <div className="flex p-2.5 bg-stone-50"><span className="w-1/3 text-stone-405">Blouse Included</span><span className="w-2/3 text-stone-705">Yes, running matching contrasted brocade cloth block</span></div>
                      <div className="flex p-2.5"><span className="w-1/3 text-stone-405">Weaving Core Origin</span><span className="w-2/3 text-stone-750">Registered handloom cooperative hubs</span></div>
                      <div className="flex p-2.5 bg-stone-50"><span className="w-1/3 text-stone-405">Care Preserves</span><span className="w-2/3 text-stone-750">{selectedSaree.care}</span></div>
                    </div>
                  </div>

                  {/* Real-feeling user reviews block */}
                  <div className="border-t border-stone-200 pt-6">
                    <h4 className="font-serif text-sm uppercase tracking-wide text-stone-850 font-bold mb-4">Verified Customer Reviews</h4>
                    <div className="space-y-4">
                      {SAMPLE_REVIEWS.map((rev) => (
                        <div key={rev.id} className="border-b border-stone-105 pb-3">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-serif text-[12.5px] text-stone-800 font-bold">{rev.userName}</span>
                            <span className="text-[10px] text-stone-400 font-mono">{rev.date}</span>
                          </div>
                          <div className="flex text-amber-500 mb-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span key={i} className="text-xs">★</span>
                            ))}
                          </div>
                          <p className="text-xs text-stone-600 leading-snug">{rev.comment}</p>
                          <span className="text-[9.5px] uppercase tracking-wider text-emerald-600 block mt-1">✓ Verified draper purchase</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          )}

          {/* VIEW 4: OUR WEAVER STORY PAGE */}
          {currentPage === 'about' && (
            <motion.div
              key="page-about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-16 py-10 text-left"
            >
              
              {/* Story Intro */}
              <section className="max-w-4xl mx-auto px-4 text-center">
                <span className="text-[#C5A059] text-xs uppercase tracking-[0.25em] font-sans font-black block mb-1">Custodian of Millennial Craft</span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#5C161E] font-medium tracking-wide">
                  The Swarnam Narrative since 1926
                </h2>
                <div className="w-16 h-[1.5px] bg-[#C5A059] mx-auto mt-3 mb-6" />
                <p className="text-sm text-stone-600 leading-relaxed font-light">
                  Our saga began over nine decades ago in South India, with one fundamental resolution: protecting authentic Indian raw weavers' families while offering the finest Mulberry threads to selective bridal homes.
                </p>
              </section>

              {/* Story Details split banner */}
              <section className="bg-[#FAF8F5] border-y border-[#C5A059]/15 py-12">
                <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl text-[#5C161E] font-medium">South Indian Temple Corridors</h3>
                    <p className="text-xs text-stone-605 leading-relaxed font-light">
                      Kanchipuram weavers draw heavy inspiration from traditional temple borders. This design technique dates back centuries, where contrasting borders are linked to the body using the classic 'Korvai' lock-shuttle weave, a technique requiring two craftsmen synchronized simultaneously on the left and right looms.
                    </p>
                    <p className="text-xs text-stone-605 leading-relaxed font-light">
                      Swarnam Silks runs special pensions and development benefits. Today, we partner with 480 registered weaver houses in Tamil Nadu, Varanasi, Karnataka, and Bengal, guaranteeing 100% direct salary payments without intermediary exploiters.
                    </p>
                  </div>
                  <div>
                    <img 
                      src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=650&q=80" 
                      alt="Intricate Golden Thread details"
                      referrerPolicy="no-referrer"
                      className="w-full rounded-lg border border-[#C5A059]/20 shadow-md"
                    />
                  </div>
                </div>
              </section>

              {/* Certifications assurances highlights */}
              <section className="max-w-5xl mx-auto px-4">
                <h4 className="font-serif text-center text-lg text-stone-850 uppercase tracking-widest mb-10">Our Assurance Certifications</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  
                  <div className="bg-white p-5 rounded border border-[#C5A059]/15 text-center">
                    <span className="text-3xl block mb-2">🌿</span>
                    <h5 className="font-serif text-sm font-semibold text-stone-850">Silk Mark India Assured</h5>
                    <p className="text-[11px] text-stone-500 leading-relaxed mt-1">Guarantees that 100% of warp and weft fibers are standard organic mulberry silk cocoon fabrics, thoroughly checked for chemical-free coloring.</p>
                  </div>

                  <div className="bg-white p-5 rounded border border-[#C5A059]/15 text-center">
                    <span className="text-3xl block mb-2">🖐️</span>
                    <h5 className="font-serif text-sm font-semibold text-stone-850">Handloom Mark Authentic</h5>
                    <p className="text-[11px] text-stone-500 leading-relaxed mt-1">Validates that the creation was drafted manually on registered shuttle-looms. Safeguarding historic Indian weaver family economies.</p>
                  </div>

                  <div className="bg-white p-5 rounded border border-[#C5A059]/15 text-center">
                    <span className="text-3xl block mb-2">✨</span>
                    <h5 className="font-serif text-sm font-semibold text-stone-850">Zari Thread Hallmarked</h5>
                    <p className="text-[11px] text-stone-500 leading-relaxed mt-1">Authenticates silver density plating wrapped with fine yellow gold layers. Resilient gold thread composition stays shining across generations.</p>
                  </div>

                </div>
              </section>

            </motion.div>
          )}

          {/* VIEW 5: SHOWROOM LOCATOR & CONTACT PAGE */}
          {currentPage === 'contact' && (
            <motion.div
              key="page-contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 lg:px-8 py-10 text-left"
            >
              
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-[#C5A059] text-xs uppercase tracking-[0.25em] font-sans font-black block mb-1">Authentic Showrooms</span>
                <h2 className="font-serif text-3xl text-[#5C161E] font-medium tracking-wide">Meet Our Drape Consultants</h2>
                <div className="w-16 h-[1px] bg-[#C5A059]/80 mx-auto mt-2" />
                <p className="text-xs text-stone-550 leading-relaxed mt-2.5">
                  Walk into our ambient stores to experience the texture weight in raw lighting or book priority virtual drapes.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Visual Locator Directory */}
                <div className="space-y-6">
                  {SHOWROOMS.map((showroom, idx) => (
                    <div 
                      key={idx}
                      className="bg-[#FAF8F5] border border-[#C5A059]/20 rounded-lg p-5 hover:border-[#5C161E] transition-all relative"
                    >
                      <h4 className="font-serif text-base text-[#5C161E] font-bold tracking-wide flex items-center">
                        📍 {showroom.city}
                      </h4>
                      <p className="text-xs text-stone-600 mt-2 leading-relaxed">{showroom.address}</p>
                      
                      <div className="mt-4 pt-4 border-t border-stone-200 text-xs space-y-1 text-stone-500">
                        <p><span className="font-medium text-stone-705">Phone:</span> {showroom.phone}</p>
                        <p><span className="font-medium text-stone-705">Timings:</span> {showroom.hours}</p>
                        <p><span className="font-medium text-stone-705">Zone reference:</span> <span className="text-stone-700 font-medium">{showroom.mapsSnippet}</span></p>
                      </div>

                      <button
                        onClick={() => {
                          alert(`Showroom slot requested for ${showroom.city}. Our staff will reach out to schedule an VIP draper session!`);
                        }}
                        className="absolute bottom-4 right-4 bg-white hover:bg-stone-50 border border-stone-300 text-[11px] uppercase tracking-wide px-3 py-1.5 rounded font-mono font-semibold"
                      >
                        Book slot
                      </button>
                    </div>
                  ))}
                </div>

                {/* Contact Inquiries panel */}
                <div className="bg-[#FAF8F5] border-2 border-[#C5A059]/15 rounded-xl p-6 relative">
                  
                  {contactSubmitted ? (
                    <div className="py-12 text-center text-stone-700 space-y-4">
                      <span className="text-4xl text-emerald-600 block">✓</span>
                      <h4 className="font-serif text-lg font-bold">Namaste! Message Received Safely</h4>
                      <p className="text-xs text-stone-500 max-w-xs mx-auto">
                        Our designated drape consultant will call your contact number within 2 business hours.
                      </p>
                      <button
                        onClick={() => setContactSubmitted(false)}
                        className="bg-[#5C161E] text-amber-100 text-xs font-serif uppercase tracking-widest px-6 py-2 rounded"
                      >
                        Send another query
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }} className="space-y-4">
                      <h3 className="font-serif text-lg text-[#5C161E] font-bold">Inquire About Pre-Booking looms</h3>
                      <p className="text-xs text-stone-500 leading-relaxed">
                        Are you a NRI customer planning school festivals or heavy wedding seasons? Discuss custom patterns or bulk loom booking with us.
                      </p>

                      <div>
                        <label className="block text-xs text-stone-605 mb-1 font-semibold">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="w-full text-xs p-2.5 rounded bg-white border border-stone-300 text-stone-850 focus:outline-[#C5A059]"
                          placeholder="Example: Sreemathy Ravichandran"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-stone-605 mb-1 font-semibold">Contact Number *</label>
                        <input
                          type="tel"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          className="w-full text-xs p-2.5 rounded bg-white border border-stone-300 text-stone-850 focus:outline-[#C5A059]"
                          placeholder="Example: +91 94440 12345"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-stone-605 mb-1 font-semibold">Message *</label>
                        <textarea
                          rows={4}
                          required
                          value={contactMsg}
                          onChange={(e) => setContactMsg(e.target.value)}
                          className="w-full text-xs p-2.5 rounded bg-white border border-stone-300 text-stone-850 focus:outline-[#C5A059]"
                          placeholder="What would you like to discuss today?"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#5C161E] text-amber-100 font-serif uppercase tracking-widest font-black text-xs py-3 rounded transition-colors hover:bg-[#4A101C]"
                      >
                        Submit Heritage Inquiry
                      </button>

                    </form>
                  )}

                </div>

              </div>

            </motion.div>
          )}

          {/* VIEW 6: CART & CHECKOUT PAGE */}
          {currentPage === 'cart' && (
            <motion.div
              key="page-cart"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 lg:px-8 py-8 text-left"
            >
              
              {/* If order was just checked out success */}
              {placedOrder ? (
                <div className="max-w-2xl mx-auto bg-white border-2 border-[#C5A059]/30 rounded-xl p-8 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 mx-auto flex items-center justify-center text-emerald-600 text-3xl">
                    ✓
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-[#C5A059] uppercase tracking-[0.2em] text-xs font-black">Namaste, Swarnam Weavers Salute you</p>
                    <h3 className="font-serif text-2xl text-[#5C161E] font-medium tracking-wide">Order Locked and Insured</h3>
                    <p className="text-xs text-stone-500 font-mono">Receipt confirmation ID: {placedOrder.id}</p>
                  </div>

                  <div className="bg-stone-50 border border-stone-200 rounded-lg p-4 text-left space-y-3">
                    <p className="text-xs text-stone-605 leading-snug">
                      Dear <span className="font-semibold text-stone-850">{placedOrder.customerDetails.fullName}</span>, we are preparing your silk heirloom parcel.
                    </p>
                    
                    <div className="grid grid-cols-2 text-xs divide-y divide-stone-105 border-t border-stone-105 pt-2">
                      <div className="py-1 text-stone-405">Selected payment mode</div>
                      <div className="py-1 text-stone-755 font-bold uppercase">{placedOrder.paymentMethod}</div>
                      
                      <div className="py-1 text-stone-450">Pincode destination</div>
                      <div className="py-1 text-stone-755 font-mono">{placedOrder.customerDetails.pincode}</div>
                      
                      <div className="py-1 text-stone-450">Carrier</div>
                      <div className="py-1 text-stone-755 text-[10.5px] leading-tight font-medium">{shippingCarrier}</div>
                      
                      <div className="py-1 text-stone-450">Transaction value</div>
                      <div className="py-1 text-[#5C161E] font-black">{formatINR(placedOrder.totalAmount)}</div>
                    </div>
                  </div>

                  <p className="text-[11px] text-stone-455 max-w-md mx-auto">
                    We will send custom weaving video updates and Shiprocket tracking links over WhatsApp to <span className="font-semibold">{placedOrder.customerDetails.phone}</span> once the fabric undergoes QC tests.
                  </p>

                  <button
                    onClick={resetOrderSession}
                    className="bg-[#5C161E] text-amber-100 font-serif uppercase tracking-widest font-black text-xs px-8 py-3 rounded"
                  >
                    Return to Heritage Home
                  </button>
                </div>
              ) : (
                
                /* Standard Cart layout with summaries */
                <div>
                  
                  <div className="space-y-1 mb-8 border-b border-stone-200 pb-4">
                    <h2 className="font-serif text-2xl lg:text-3.5xl text-[#5C161E] font-bold">Your Heritage Bag</h2>
                    <p className="text-xs text-stone-400">Review selected handloom sarees before securing logistics.</p>
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-16 bg-white border border-[#C5A059]/15 rounded-xl">
                      <span className="text-3xl block mb-2">🛍️</span>
                      <h4 className="font-serif text-lg font-medium text-stone-700">Heritage Bag is Empty</h4>
                      <p className="text-stone-500 text-xs max-w-xs mx-auto mt-1 leading-relaxed">
                        Add fine traditional sarees from Kanchipuram or Banaras to configure checkout details.
                      </p>
                      <button
                        onClick={() => { setSelectedCategory('all'); setCurrentPage('collections'); }}
                        className="mt-4 bg-[#5C161E] text-amber-100 py-2.5 px-6 rounded font-serif text-xs uppercase tracking-widest font-bold"
                      >
                        Browse Showrooms
                      </button>
                    </div>
                  ) : (
                    
                    /* Cart and checkout process grid split */
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                      
                      {/* Left: Cart Items lists */}
                      <div className="lg:col-span-7 space-y-4">
                        {cart.map((item) => (
                          <div 
                            key={item.saree.id}
                            className="bg-white border border-[#C5A059]/15 p-4 rounded-lg flex space-x-4 items-center shadow-sm"
                          >
                            <img 
                              src={item.saree.image} 
                              alt={item.saree.name} 
                              referrerPolicy="no-referrer"
                              className="w-16 h-20 object-cover rounded border border-stone-200 shadow-sm shrink-0"
                            />
                            
                            <div className="flex-grow text-left space-y-1">
                              <span className="text-[10px] uppercase tracking-wide text-amber-600 block">{item.saree.fabric}</span>
                              <h4 className="font-serif text-[13.5px] font-bold leading-snug text-stone-850 line-clamp-1">{item.saree.name}</h4>
                              <p className="text-xs text-stone-500">Color tint: {item.saree.color.split('&')[0]}</p>
                              <span className="font-serif font-black text-[#5C161E] block text-xs">
                                {formatINR(item.saree.price)}
                              </span>
                            </div>

                            {/* Quantity selection controls */}
                            <div className="flex items-center space-x-2 border border-stone-200 rounded p-1">
                              <button 
                                onClick={() => updateQuantity(item.saree.id, -1)}
                                className="p-1 hover:bg-stone-105 text-stone-600 rounded"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-xs font-bold w-4 text-center text-stone-800">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.saree.id, 1)}
                                className="p-1 hover:bg-stone-105 text-stone-600 rounded"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Trash Delete */}
                            <button
                              onClick={() => removeFromCart(item.saree.id)}
                              className="p-2 text-stone-400 hover:text-rose-600 transition-colors"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>

                          </div>
                        ))}

                        {/* Shiprocket Delivery Checking block in Cart */}
                        <div>
                          <ShiprocketEstimator onRateSelected={handleShiprocketRate} />
                        </div>
                      </div>

                      {/* Right: Checkout and Delivery detail form */}
                      <div className="lg:col-span-5 bg-[#FAF8F5] border-2 border-[#C5A059]/20 rounded-xl p-6 space-y-6">
                        
                        <div className="border-b border-[#C5A059]/10 pb-3">
                          <h3 className="font-serif text-lg text-[#5C161E] font-black">Insured Dispatch Address</h3>
                          <p className="text-[11px] text-stone-400">Complete details for certified silk deliveries</p>
                        </div>

                        {/* Order Summary figures */}
                        <div className="space-y-2 text-xs border-b border-[#C5A059]/10 pb-4">
                          <div className="flex justify-between text-stone-400">
                            <span>Loom Subtotal</span>
                            <span className="font-mono">{formatINR(cartSubtotal)}</span>
                          </div>
                          
                          <div className="flex justify-between text-stone-400">
                            <span>Standard original value</span>
                            <span className="font-mono">{formatINR(cartOriginalSubtotal)}</span>
                          </div>

                          <div className="flex justify-between text-emerald-600 bg-emerald-50 px-2 py-1.5 rounded font-medium">
                            <span className="flex items-center"><BadgePercent className="w-4 h-4 mr-1" /> Handloom Discount Savings</span>
                            <span className="font-mono font-bold">- {formatINR(totalSavings)}</span>
                          </div>

                          <div className="flex justify-between text-stone-405">
                            <span>Shiprocket Insured Cargo</span>
                            <span className="font-mono">{shippingFee === 0 ? "FREE" : formatINR(shippingFee)}</span>
                          </div>

                          <div className="flex justify-between text-stone-750 border-t border-stone-200 pt-2 font-bold text-sm">
                            <span className="text-[#5C161E] font-serif uppercase tracking-wider font-extrabold">Grand Total Payable</span>
                            <span className="font-mono text-[#5C161E]">{formatINR(grandTotal)}</span>
                          </div>
                        </div>

                        {/* Secure Checkout Form fields */}
                        <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] text-stone-605 mb-1 font-bold uppercase tracking-wider">Your Full Name *</label>
                              <input
                                type="text"
                                required
                                value={deliveryDetails.fullName}
                                onChange={(e) => setDeliveryDetails(prev => ({ ...prev, fullName: e.target.value }))}
                                className="w-full bg-white border border-stone-300 rounded p-2 text-xs text-stone-850"
                                placeholder="E.g., Neethirajan Sundaram"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] text-stone-605 mb-1 font-bold uppercase tracking-wider">Contact Phone *</label>
                              <input
                                type="tel"
                                required
                                value={deliveryDetails.phone}
                                onChange={(e) => setDeliveryDetails(prev => ({ ...prev, phone: e.target.value }))}
                                className="w-full bg-white border border-stone-300 rounded p-2 text-xs text-stone-850 font-mono"
                                placeholder="E.g., +91 94440 98765"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[11px] text-stone-605 mb-1 font-bold uppercase tracking-wider">Postal Email *</label>
                            <input
                              type="email"
                              required
                              value={deliveryDetails.email}
                              onChange={(e) => setDeliveryDetails(prev => ({ ...prev, email: e.target.value }))}
                              className="w-full bg-white border border-stone-300 rounded p-2 text-xs text-stone-850"
                              placeholder="E.g., customer@domain.com"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-stone-605 mb-1 font-bold uppercase tracking-wider">Full Address (Street / Flat) *</label>
                            <textarea
                              required
                              rows={2}
                              value={deliveryDetails.address}
                              onChange={(e) => setDeliveryDetails(prev => ({ ...prev, address: e.target.value }))}
                              className="w-full bg-white border border-stone-300 rounded p-2 text-xs text-stone-850 leading-snug"
                              placeholder="House/Apartment Number, Street details, Area"
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-1">
                              <label className="block text-[11px] text-stone-605 mb-1 font-bold uppercase tracking-wider">City *</label>
                              <input
                                type="text"
                                required
                                value={deliveryDetails.city}
                                onChange={(e) => setDeliveryDetails(prev => ({ ...prev, city: e.target.value }))}
                                className="w-full bg-white border border-stone-300 rounded p-2 text-xs text-stone-850"
                                placeholder="E.g., Chennai"
                              />
                            </div>
                            <div className="col-span-1">
                              <label className="block text-[11px] text-stone-605 mb-1 font-bold uppercase tracking-wider">PIN Code *</label>
                              <input
                                type="text"
                                required
                                maxLength={6}
                                value={deliveryDetails.pincode}
                                onChange={(e) => setDeliveryDetails(prev => ({ ...prev, pincode: e.target.value.replace(/\D/g, '') }))}
                                className="w-full bg-white border border-stone-300 rounded p-2 text-xs text-stone-850 font-mono"
                                placeholder="6 Digits"
                              />
                            </div>
                            <div className="col-span-1">
                              <label className="block text-[11px] text-stone-605 mb-1 font-bold uppercase tracking-wider">State *</label>
                              <select
                                value={deliveryDetails.state}
                                onChange={(e) => setDeliveryDetails(prev => ({ ...prev, state: e.target.value }))}
                                className="w-full bg-white border border-stone-300 rounded p-2 text-xs text-stone-850"
                              >
                                {["Tamil Nadu", "Karnataka", "Delhi", "Maharashtra", "West Bengal", "Andhra Pradesh", "Telangana", "Kerala", "Uttar Pradesh"].map((st) => (
                                  <option key={st} value={st}>{st}</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* Payment Method Selector */}
                          <div className="space-y-2 border-t border-[#C5A059]/10 pt-4">
                            <label className="block text-xs text-stone-705 font-bold uppercase tracking-wider">Payment Protocol Method</label>
                            
                            <div className="grid grid-cols-2 gap-3 text-xs">
                              
                              <div
                                onClick={() => setPaymentMethod('online')}
                                className={`flex items-center space-x-2 p-3 rounded border cursor-pointer ${
                                  paymentMethod === 'online'
                                    ? 'border-[#C5A059] bg-[#FAF8F5] text-[#5C161E] font-medium shadow-sm'
                                    : 'border-stone-350 bg-white text-stone-500 hover:border-stone-400'
                                }`}
                              >
                                <input 
                                  type="radio" 
                                  checked={paymentMethod === 'online'} 
                                  onChange={() => setPaymentMethod('online')}
                                  className="text-[#5C161E] focus:ring-[#C5A059]"
                                />
                                <div className="text-left leading-tight">
                                  <span className="block font-bold">Razorpay Online</span>
                                  <span className="text-[10px] text-stone-400 block pt-0.5">UPI, Cards, 0% EMI</span>
                                </div>
                              </div>

                              <div
                                onClick={() => setPaymentMethod('cod')}
                                className={`flex items-center space-x-2 p-3 rounded border cursor-pointer ${
                                  paymentMethod === 'cod'
                                    ? 'border-[#C5A059] bg-[#FAF8F5] text-[#5C161E] font-medium shadow-sm'
                                    : 'border-stone-350 bg-white text-stone-500 hover:border-stone-400'
                                }`}
                              >
                                <input 
                                  type="radio" 
                                  checked={paymentMethod === 'cod'} 
                                  onChange={() => setPaymentMethod('cod')}
                                  className="text-[#5C161E] focus:ring-[#C5A059]"
                                />
                                <div className="text-left leading-tight">
                                  <span className="block font-bold">Standard COD</span>
                                  <span className="text-[10px] text-stone-400 block pt-0.5">Cash On Delivery</span>
                                </div>
                              </div>

                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full bg-[#5C161E] hover:bg-[#4A101C] text-amber-100 font-serif uppercase tracking-widest font-black text-xs py-3.5 rounded transition-all mt-6 shadow"
                          >
                            {paymentMethod === 'online' ? "Initiate Secure Razorpay Gateway" : "Secure Cash on Delivery Order"}
                          </button>

                          <div className="flex justify-center items-center space-x-1 text-[10px] text-stone-400 text-center pt-2">
                            <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                            <span>Insured standard courier transits locked with strict verification.</span>
                          </div>

                        </form>

                      </div>

                    </div>
                  )}

                </div>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating global WhatsApp Concierge button */}
      <WhatsAppButton cart={cart} selectedSaree={currentPage === 'details' ? selectedSaree : null} />

      {/* Razorpay Simulated overlay popup window */}
      <RazorpayModal 
        isOpen={isRazorpayOpen}
        onClose={() => setIsRazorpayOpen(false)}
        amount={grandTotal}
        customerDetails={{
          fullName: deliveryDetails.fullName || "Valued Draper",
          email: deliveryDetails.email,
          phone: deliveryDetails.phone || "+91 90000 00000"
        }}
        onPaymentSuccess={processOrder}
        onPaymentCancel={() => {
          setIsRazorpayOpen(false);
          alert("Razorpay payment demo cancelled safely. You can try checkout again or select Cash On Delivery (COD).");
        }}
      />

      {/* Footers of heritage pages */}
      <Footer setCurrentPage={setCurrentPage} />

    </div>
  );
}
