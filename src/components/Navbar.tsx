/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Heart, MapPin, Phone } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  favoritesCount: number;
}

export default function Navbar({
  currentPage,
  setCurrentPage,
  cart,
  setIsCartOpen,
  searchQuery,
  setSearchQuery,
  favoritesCount
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Heritage Home' },
    { id: 'collections', label: 'The Collections' },
    { id: 'about', label: 'Our Weaver Story' },
    { id: 'contact', label: 'Showrooms' },
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage('collections');
  };

  return (
    <header className="sticky top-0 z-50 w-full" id="swarnam-header">
      {/* Top bar with quick news & support */}
      <div className="bg-[#4A101C] text-[#F9F6EE] px-4 py-1.5 text-xs flex justify-between items-center border-b border-[#C5A059]/20">
        <div className="flex items-center space-x-4">
          <span className="hidden sm:inline-flex items-center text-[11px] font-sans text-stone-300">
            <MapPin className="w-3.5 h-3.5 mr-1 text-[#C5A059]" /> Free Insured Delivery Across India & Worldwide Shipping
          </span>
          <span className="sm:hidden text-[10px] uppercase tracking-wide text-amber-200">
            ★ Crafting Royalty Since 1926 ★
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <a href="tel:+914424348895" className="flex items-center space-x-1 text-[11px] text-stone-200 hover:text-[#C5A059] transition-colors">
            <Phone className="w-3 h-3 text-[#C5A059]" /> <span>Support: +91 44 2434 8899</span>
          </a>
        </div>
      </div>

      {/* Main Premium Navbar */}
      <nav className="bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#C5A059]/15 shadow-sm px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 text-[#5C161E] focus:outline-none"
            aria-label="Open menu"
            id="mobile-menu-btn"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Elegant Luxury Typography Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="cursor-pointer text-center md:text-left flex-1 md:flex-none"
          >
            <h1 className="font-serif text-2xl lg:text-3xl tracking-[0.12em] text-[#5C161E] font-medium transition-all hover:opacity-90">
              SWARNAM
            </h1>
            <p className="text-[9px] uppercase tracking-[0.35em] text-[#C5A059] font-sans -mt-1 font-semibold text-center md:text-left">
              Silks & Sarees
            </p>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`font-serif text-sm tracking-widest uppercase transition-all duration-300 relative py-1 hover:text-[#5C161E] ${
                  currentPage === link.id 
                    ? 'text-[#5C161E] font-medium' 
                    : 'text-stone-600'
                }`}
              >
                {link.label}
                {currentPage === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C5A059]" />
                )}
              </button>
            ))}
          </div>

          {/* Search, Favorites & Floating Cart badge */}
          <div className="flex items-center space-x-3 md:space-x-5">
            {/* Search Input inline for desktop */}
            <form onSubmit={handleSearchSubmit} className="relative hidden lg:block">
              <input
                type="text"
                placeholder="Search Kanchipuram, Banarasi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 xl:w-64 pl-9 pr-4 py-1.5 rounded-full text-xs bg-stone-100 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-transparent transition-all placeholder:text-stone-400 text-stone-800"
              />
              <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-stone-400" />
            </form>

            <button 
              onClick={() => handleNavClick('collections')}
              className="lg:hidden p-1.5 text-stone-600 hover:text-[#5C161E]"
              aria-label="Search items"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Simulated Favorites Count */}
            <button 
              onClick={() => {
                alert("Thank you! You have " + favoritesCount + " sarees pinned to your heritage wishlist.");
              }}
              className="p-1.5 text-stone-600 hover:text-[#5C161E] transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 text-stone-600 hover:text-[#5C161E]" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C5A059] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setCurrentPage('cart')}
              className="p-2 border border-[#C5A059]/30 rounded-full text-[#5C161E] bg-[#FAF8F5] hover:bg-[#F3EFE0] transition-all relative flex items-center justify-center shadow-sm hover:shadow"
              aria-label="Toggle cart"
              id="cart-trigger-btn"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#5C161E] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse border border-[#C5A059]">
                  {totalCartItems}
                </span>
              )}
            </button>

          </div>
        </div>

        {/* Mobile menu expanded */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-3 border-t border-stone-200 animate-fadeIn">
            {/* Mobile Search Bar */}
            <div className="px-1 mb-4">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search our catalog of sarees..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg text-sm bg-stone-100 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-stone-800"
                />
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-stone-400" />
              </form>
            </div>

            <div className="flex flex-col space-y-3 pb-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left px-3 py-2 font-serif text-sm tracking-widest uppercase rounded-md transition-colors ${
                    currentPage === link.id 
                      ? 'bg-[#F3EFE0] text-[#5C161E] font-medium' 
                      : 'text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
