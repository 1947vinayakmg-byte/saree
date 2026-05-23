/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, Shield, Truck, Sparkles, RefreshCw, Mail } from 'lucide-react';
import { SHOWROOMS } from '../data';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#1A060A] text-[#FAF8F5] border-t-2 border-[#C5A059] pt-16 pb-8" id="swarnam-footer">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Heritage Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 mb-12 border-b border-[#C5A059]/20 text-center">
          <div className="flex flex-col items-center space-y-2 p-2">
            <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
              <Shield className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-sm tracking-wide font-medium text-amber-100">Silk Mark Certified</h4>
            <p className="text-[11px] text-stone-400 max-w-[160px]">100% Pure silk fibers with authentic hallmark verification.</p>
          </div>

          <div className="flex flex-col items-center space-y-2 p-2">
            <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-sm tracking-wide font-medium text-amber-100">Handloom Certified</h4>
            <p className="text-[11px] text-stone-400 max-w-[160px]">Sourced directly from registered weavers across India.</p>
          </div>

          <div className="flex flex-col items-center space-y-2 p-2">
            <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-sm tracking-wide font-medium text-amber-100">Premium Packaging</h4>
            <p className="text-[11px] text-stone-400 max-w-[160px]">Packed in moisture-lock heritage boxes preserving pure Gold threads.</p>
          </div>

          <div className="flex flex-col items-center space-y-2 p-2">
            <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-sm tracking-wide font-medium text-amber-100">7-Day Return Policy</h4>
            <p className="text-[11px] text-stone-400 max-w-[160px]">Simple returns with completely insured reverse logistics support.</p>
          </div>
        </div>

        {/* Main Footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Logo Story */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl tracking-[0.14em] text-[#C5A059] font-semibold">SWARNAM</h3>
            <p className="text-stone-400 text-xs leading-relaxed max-w-sm">
              Established in 1926, Swarnam stands as a custodian of traditional Indian weaver craftsmanship, curating finest silk threads woven into premium heirlooms for generations. Inspired by South India's historic temple architecture.
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <span className="p-1.5 rounded bg-amber-100/10 border border-[#C5A059]/20 text-[#C5A059] font-sans text-[10px] font-bold uppercase tracking-wider">
                SILK MARK IN-03918
              </span>
              <span className="p-1.5 rounded bg-amber-100/10 border border-[#C5A059]/20 text-[#C5A059] font-sans text-[10px] font-bold uppercase tracking-wider">
                ISO 9001:2015
              </span>
            </div>
          </div>

          {/* Column 2: Showroom Directory */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#C5A059]">Our Showcase Hubs</h4>
            <div className="space-y-3">
              {SHOWROOMS.map((showroom, idx) => (
                <div key={idx} className="space-y-0.5 border-l border-stone-700 pl-3">
                  <p className="text-xs font-serif text-stone-200 font-medium">{showroom.city}</p>
                  <p className="text-[10.5px] text-stone-400 leading-tight">{showroom.address}</p>
                  <p className="text-[10.5px] text-[#C5A059]">{showroom.phone}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#C5A059]">Weaver Collections</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><button onClick={() => { setCurrentPage('collections'); window.scrollTo(0,0); }} className="hover:text-amber-200 transition-colors">Kanchipuram Silk Heirlooms</button></li>
              <li><button onClick={() => { setCurrentPage('collections'); window.scrollTo(0,0); }} className="hover:text-amber-200 transition-colors">Varanasi Brocades (Banarasi)</button></li>
              <li><button onClick={() => { setCurrentPage('collections'); window.scrollTo(0,0); }} className="hover:text-amber-200 transition-colors">Mysore Crepe Silk Specials</button></li>
              <li><button onClick={() => { setCurrentPage('collections'); window.scrollTo(0,0); }} className="hover:text-amber-200 transition-colors">Bridal Shalu Muhurtham Collection</button></li>
              <li><button onClick={() => { setCurrentPage('collections'); window.scrollTo(0,0); }} className="hover:text-amber-200 transition-colors">Hand-designed Organic Organzas</button></li>
              <li><button onClick={() => { setCurrentPage('about'); window.scrollTo(0,0); }} className="hover:text-amber-200 transition-colors">Meet Our Veteran Handloom Weavers</button></li>
            </ul>
          </div>

          {/* Column 4: Newsletter Heritage Subscription */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#C5A059]">The Heritage Telegram</h4>
            <p className="text-stone-400 text-xs">
              Subscribe to discover premium new looms, private sales previews, and styling guides for Indian festivities.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  required
                  placeholder="Insert your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-stone-900 border border-[#C5A059]/40 text-stone-100 text-xs rounded-l px-3 py-2 w-full focus:outline-none focus:border-[#C5A059]"
                />
                <button
                  type="submit"
                  className="bg-[#C5A059] text-[#1A060A] hover:bg-[#B8934C] hover:text-[#1A060A] px-4 rounded-r font-medium text-xs transition-colors flex items-center"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="text-emerald-400 text-[11px] animate-fadeIn">
                  ✓ Welcome to the Heritage Guild. We have sent verification details.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Footer Base Details */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] text-stone-500">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p>© 2026 Swarnam Silks Private Limited. Inspired by Nalli Silks. All traditional designs reserved.</p>
            <p className="mt-1 text-stone-600">Pure Gold Thread Certification registered under Handloom Act.</p>
          </div>
          <div className="flex space-x-6">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Swarnam Privacy Policy keeps your customer and address information 100% secure. We do not sell user data."); }} className="hover:text-stone-300">Privacy Policy</a>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert("We promise standard Delivery terms of 3-5 days across major metros, with secure COD option verification."); }} className="hover:text-stone-300">Terms of Service</a>
            <a href="#payment-methods" onClick={(e) => { e.preventDefault(); alert("Supported: Razorpay payment gateway, Credit/Debit cards, Netbanking, UPI, and Cash on Delivery."); }} className="hover:text-stone-300">Payment Modes</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
