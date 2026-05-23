/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, Eye, ShoppingCart, Heart } from 'lucide-react';
import { Saree } from '../types';

interface SareeCardProps {
  key?: string;
  saree: Saree;
  onViewDetails: (saree: Saree) => void;
  onAddToCart: (saree: Saree) => void;
  onToggleFavorite: (id: string) => void;
  isFavorite: boolean;
}

export default function SareeCard({
  saree,
  onViewDetails,
  onAddToCart,
  onToggleFavorite,
  isFavorite
}: SareeCardProps) {
  
  // Format price in Indian style (e.g. ₹ 48,500)
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const discountPercentage = Math.round(
    ((saree.originalPrice - saree.price) / saree.originalPrice) * 100
  );

  return (
    <div 
      className="group bg-[#FDFCF9] rounded-lg overflow-hidden border border-[#C5A059]/15 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full relative"
      id={`saree-card-${saree.id}`}
    >
      {/* Absolute Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {saree.handloom && (
          <span className="bg-[#5C161E] text-amber-200 text-[10px] font-sans font-bold px-2.5 py-0.5 rounded-full shadow-sm tracking-wider uppercase border border-amber-200/20">
            Handloom
          </span>
        )}
        {saree.isBestSeller && (
          <span className="bg-[#C5A059] text-[#1A060A] text-[9px] font-sans font-bold px-2 py-0.5 rounded-full shadow-sm uppercase tracking-wide">
            Best Seller
          </span>
        )}
        {saree.isNewArrival && (
          <span className="bg-[#1A060A]/85 backdrop-blur-sm text-[#F9F6EE] text-[9px] font-sans font-medium px-2 py-0.5 rounded-full shadow-sm uppercase tracking-wider border border-[#C5A059]/30">
            New Loom
          </span>
        )}
      </div>

      {/* Favorite Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(saree.id);
        }}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-stone-200 text-stone-500 hover:text-[#5C161E] shadow-sm hover:scale-110 transition-all duration-300"
        aria-label="Add to Wishlist"
      >
        <Heart 
          className={`w-4 h-4 transition-colors duration-300 ${isFavorite ? "fill-[#5C161E] text-[#5C161E]" : "text-stone-600"}`} 
        />
      </button>

      {/* Saree Photo Stage */}
      <div 
        className="relative overflow-hidden aspect-[4/5] bg-stone-100 cursor-pointer"
        onClick={() => onViewDetails(saree)}
      >
        <img
          src={saree.image}
          alt={saree.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Hover Backdrop Actions Overlay for Desktop */}
        <div className="absolute inset-0 bg-[#1A060A]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 pointer-events-none group-hover:pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(saree);
            }}
            className="p-3 bg-white hover:bg-[#FAF8F5] text-[#5C161E] rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 pointer-events-auto"
            title="Inspect Loom Details"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(saree);
            }}
            className="p-3 bg-[#5C161E] hover:bg-[#4A101C] text-amber-100 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 pointer-events-auto"
            title="Add to Heritage Bag"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Description Specs */}
      <div className="p-4 flex flex-col flex-grow">
        <p className="text-[10px] uppercase tracking-widest text-[#C5A059] font-sans font-bold">
          {saree.fabric}
        </p>
        
        <h3 
          onClick={() => onViewDetails(saree)}
          className="font-serif text-[14.5px] text-[#2B1B17] font-semibold tracking-wide leading-snug mt-1 cursor-pointer hover:text-[#5C161E] transition-colors line-clamp-2 min-h-[40px]"
        >
          {saree.name}
        </h3>

        {/* Color and metadata */}
        <p className="text-[11.5px] text-stone-500 font-sans mt-1">
          Color: <span className="text-stone-700 font-medium">{saree.color.split('&')[0]}</span>
        </p>

        {/* Rating stars & review count */}
        <div className="flex items-center space-x-1.5 mt-2">
          <div className="flex text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${i < Math.floor(saree.rating) ? 'fill-current' : 'text-stone-200'}`} 
              />
            ))}
          </div>
          <span className="text-[10.5px] text-stone-500 font-mono">
            {saree.rating} ({saree.reviewsCount})
          </span>
        </div>

        {/* Price Tag */}
        <div className="mt-auto pt-4 flex items-baseline justify-between border-t border-stone-100">
          <div className="flex flex-col">
            <span className="font-serif text-[#5C161E] font-bold text-base">
              {formatINR(saree.price)}
            </span>
            <span className="text-xs text-stone-400 line-through">
              {formatINR(saree.originalPrice)}
            </span>
          </div>
          <span className="text-[10.5px] font-sans font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
            Save {discountPercentage}%
          </span>
        </div>
      </div>

      {/* Buy Button for Mobile Access */}
      <div className="px-4 pb-4 pt-0 lg:hidden grid grid-cols-2 gap-2">
        <button
          onClick={() => onViewDetails(saree)}
          className="w-full text-center text-xs py-2 bg-stone-100 hover:bg-[#F3EFE0] text-stone-700 font-serif tracking-widest rounded uppercase border border-stone-200 transition-colors"
        >
          View Silk
        </button>
        <button
          onClick={() => onAddToCart(saree)}
          className="w-full text-center text-xs py-2 bg-[#5C161E] hover:bg-[#4A101C] text-amber-100 font-serif tracking-widest rounded uppercase transition-colors"
        >
          Add Bag
        </button>
      </div>
    </div>
  );
}
