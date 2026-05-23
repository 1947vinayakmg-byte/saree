/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MessageSquare, Send, X, ShieldAlert, Sparkles } from 'lucide-react';
import { CartItem, Saree } from '../types';

interface WhatsAppButtonProps {
  cart: CartItem[];
  selectedSaree: Saree | null;
}

export default function WhatsAppButton({ cart, selectedSaree }: WhatsAppButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'general' | 'cart' | 'product'>('general');

  // Business Phone Number (Mock Indian Business)
  const WHATSAPP_NUMBER = "914424348899"; 

  const generateWhatsAppLink = (messageText: string) => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    let finalMsg = customMessage;

    if (activeTab === 'cart' && cart.length > 0) {
      const itemsList = cart.map(
        (item) => `- ${item.saree.name} (QTY: ${item.quantity}) [Price: Rs. ${item.saree.price}]`
      ).join('\n');
      const total = cart.reduce((sum, item) => sum + item.saree.price * item.quantity, 0);
      finalMsg = `Namaste Swarnam Silks. I would like to order the following sarees from my cart:\n\n${itemsList}\n\n*Total Order Value:* Rs. ${total}\n\n*My Query:* ${customMessage || "Please assist with order verification and dispatch."}`;
    } else if (activeTab === 'product' && selectedSaree) {
      finalMsg = `Namaste Swarnam Silks. I am highly interested in purchasing this product:\n\n*Saree:* ${selectedSaree.name}\n*SKU:* ${selectedSaree.sku}\n*Price:* Rs. ${selectedSaree.price}\n*Fabric details:* ${selectedSaree.fabric}\n\n*My Query:* ${customMessage || "Is this weave currently ready with silk mark certificate?"}`;
    } else {
      finalMsg = customMessage || "Namaste Swarnam Silks. I would like to enquire about your luxury handloom silk saree collections.";
    }

    window.open(generateWhatsAppLink(finalMsg), '_blank', 'noopener,noreferrer');
    setCustomMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans" id="whatsapp-concierge">
      
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-stone-50 p-3 lg:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group animate-bounce"
          aria-label="WhatsApp Heritage Concierge"
          id="whatsapp-trigger-btn"
        >
          <MessageSquare className="w-6 h-6 animate-pulse" />
          <span className="hidden group-hover:inline-block text-xs uppercase tracking-widest font-semibold pr-2 select-none">
            Heritage Concierge
          </span>
        </button>
      )}

      {/* Expanded Traditional Support Window */}
      {isOpen && (
        <div className="bg-[#FAF8F5] border-2 border-[#C5A059] rounded-xl shadow-2xl w-[320px] md:w-[360px] overflow-hidden animate-slideUp">
          
          {/* Header */}
          <div className="bg-[#4A101C] text-stone-50 p-4 relative flex items-center justify-between border-b border-[#C5A059]">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-[#5C161E] font-serif border border-[#C5A059] font-bold">
                  SW
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#4A101C]"></span>
              </div>
              <div className="text-left">
                <h4 className="font-serif text-sm tracking-wide text-amber-100 font-semibold flex items-center">
                  Swarnam Concierge <Sparkles className="w-3 h-3 ml-1 text-[#C5A059]" />
                </h4>
                <p className="text-[10px] text-emerald-300">✓ Authentic Weavers Online</p>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="text-stone-300 hover:text-white p-1"
              aria-label="Close concierge"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Notice */}
          <div className="bg-[#F4EFE0] px-3.5 py-2.5 text-[11px] text-stone-700 flex items-start space-x-2 border-b border-[#C5A059]/20">
            <ShieldAlert className="w-4 h-4 text-[#5C161E] shrink-0 mt-0.5" />
            <p className="leading-snug">
              Greetings! Our senior sarees designers are ready on WhatsApp to share video reviews of zari borders and confirm custom length blouse stitch options.
            </p>
          </div>

          {/* Inquiry Context Tabs */}
          <div className="grid grid-cols-3 text-center border-b border-stone-200 bg-stone-50">
            <button
              onClick={() => setActiveTab('general')}
              className={`py-2 text-[11px] font-medium tracking-wide border-b-2 uppercase ${activeTab === 'general' ? 'border-[#5C161E] text-[#5C161E] bg-white font-semibold' : 'border-transparent text-stone-500 hover:bg-stone-100'}`}
            >
              General
            </button>
            <button
              onClick={() => {
                if (cart.length === 0) {
                  alert("Your shopping bag is currently empty. Please select an item to discuss.");
                  return;
                }
                setActiveTab('cart');
              }}
              className={`py-2 text-[11px] font-medium tracking-wide border-b-2 uppercase ${activeTab === 'cart' ? 'border-[#5C161E] text-[#5C161E] bg-white font-semibold' : 'border-transparent text-stone-500 hover:bg-stone-100'}`}
            >
              My Bag ({cart.reduce((s,c) => s+c.quantity, 0)})
            </button>
            <button
              onClick={() => {
                if (!selectedSaree) {
                  alert("Please click any saree card below to open direct item chat.");
                  return;
                }
                setActiveTab('product');
              }}
              className={`py-2 text-[11px] font-medium tracking-wide border-b-2 uppercase ${activeTab === 'product' ? 'border-[#5C161E] text-[#5C161E] bg-white font-semibold' : 'border-transparent text-stone-500 hover:bg-stone-100'}`}
            >
              Active Silk
            </button>
          </div>

          {/* Message Form Body */}
          <form onSubmit={handleSendMessage} className="p-4 space-y-4 text-left">
            
            {/* Context Details preview */}
            {activeTab === 'cart' && cart.length > 0 && (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-2.5 text-[11.5px] text-emerald-800">
                <span className="font-semibold block mb-0.5">🛒 WhatsApp Checkout Mode:</span>
                Will send list of {cart.length} unique items. Total value: Rs. {cart.reduce((s, i) => s + i.saree.price * i.quantity, 0)}
              </div>
            )}

            {activeTab === 'product' && selectedSaree && (
              <div className="bg-[#FAF8F5] border border-[#C5A059]/20 rounded p-2.5 flex items-center space-x-2">
                <img 
                  src={selectedSaree.image} 
                  alt={selectedSaree.name} 
                  className="w-10 h-12 object-cover rounded border border-stone-200 shrink-0" 
                  referrerPolicy="no-referrer"
                />
                <div className="text-[11px]">
                  <span className="font-serif font-bold text-[#5C161E] block line-clamp-1">{selectedSaree.name}</span>
                  <span className="text-stone-500">Price: Rs. {selectedSaree.price}</span>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="concierge-query" className="block text-xs text-stone-600 font-medium mb-1">
                Your message / special instruction:
              </label>
              <textarea
                id="concierge-query"
                rows={3}
                required={activeTab === 'general'}
                placeholder={
                  activeTab === 'general' 
                    ? "Example: I want to know if you can customized-stitch blouse with Banarasi zari borders."
                    : "Add any specific questions (sizing, delivery period) to send alongside..."
                }
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full text-xs p-2 bg-white border border-stone-300 rounded focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] text-stone-800"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#5C161E] text-amber-100 py-2.5 rounded text-xs font-serif uppercase tracking-widest hover:bg-[#4A101C] transition-colors flex items-center justify-center space-x-2"
            >
              <span>Connect on WhatsApp</span>
              <Send className="w-3.5 h-3.5" />
            </button>

            <span className="block text-center text-[10px] text-stone-400">
              Note: This redirects to your mobile or web WhatsApp app securely.
            </span>
          </form>

        </div>
      )}

    </div>
  );
}
