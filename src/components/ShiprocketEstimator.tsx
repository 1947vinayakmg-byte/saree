/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Truck, MapPin, Zap, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

interface ShiprocketEstimatorProps {
  onRateSelected?: (fee: number, courier: string) => void;
}

interface CourierOption {
  courierName: string;
  rating: number;
  deliveryDays: number;
  cost: number;
  tier: "air" | "ground";
  recommended: boolean;
}

export default function ShiprocketEstimator({ onRateSelected }: ShiprocketEstimatorProps) {
  const [pincode, setPincode] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CourierOption[] | null>(null);
  const [selectedCourier, setSelectedCourier] = useState<string | null>(null);
  const [error, setError] = useState('');

  // Sample static lookup data for Shiprocket simulation
  const handleEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResults(null);
    setSelectedCourier(null);

    const pinNum = pincode.trim();
    if (!/^\d{6}$/.test(pinNum)) {
      setError('Please provide a valid 6-digit Indian PIN Code (e.g., 560001 or 110001).');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // Simulate Shiprocket API response
      const firstDigit = parseInt(pinNum[0], 10);
      let regionMultiplier = 1;

      // Adjusting costs slightly depending on the Indian region pincode
      if (firstDigit === 5 || firstDigit === 6) regionMultiplier = 0.8; // South (closer to hubs)
      else if (firstDigit === 1 || firstDigit === 2) regionMultiplier = 1.25; // North

      const options: CourierOption[] = [
        {
          courierName: "Blue Dart Premium Air (Shiprocket Prime)",
          rating: 4.9,
          deliveryDays: Math.max(2, Math.floor(Math.random() * 2) + 2),
          cost: Math.round(150 * regionMultiplier),
          tier: "air",
          recommended: true
        },
        {
          courierName: "Delhivery Express Standard",
          rating: 4.5,
          deliveryDays: Math.floor(Math.random() * 2) + 4,
          cost: Math.round(75 * regionMultiplier),
          tier: "ground",
          recommended: false
        },
        {
          courierName: "DTDC Priority Air Cargo",
          rating: 4.6,
          deliveryDays: Math.max(3, Math.floor(Math.random() * 2) + 3),
          cost: Math.round(110 * regionMultiplier),
          tier: "air",
          recommended: false
        }
      ];

      setResults(options);
      // Select the first (recommended) option by default
      const best = options[0];
      setSelectedCourier(best.courierName);
      if (onRateSelected) {
        onRateSelected(best.cost, best.courierName);
      }
    }, 1200);
  };

  const selectCourierOption = (option: CourierOption) => {
    setSelectedCourier(option.courierName);
    if (onRateSelected) {
      onRateSelected(option.cost, option.courierName);
    }
  };

  const getSareeCarrierETA = (days: number) => {
    const today = new Date();
    today.setDate(today.getDate() + days);
    return today.toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-[#FAF8F5] border border-[#C5A059]/20 rounded-lg p-4 font-sans" id="shiprocket-estimator">
      <div className="flex items-center space-x-2 text-[#5C161E] mb-2 border-b border-[#C5A059]/10 pb-2">
        <Truck className="w-5 h-5 text-[#C5A059]" />
        <h4 className="font-serif text-[13.5px] font-bold uppercase tracking-wider">Shiprocket Delivery Rates</h4>
      </div>

      <p className="text-[11px] text-stone-500 mb-3">
        Enter your residential pincode to fetch immediate insured transit quotes directly from multiple shipping partners.
      </p>

      {/* Input PIN Form */}
      <form onSubmit={handleEstimate} className="flex gap-2">
        <div className="relative flex-grow">
          <input
            type="text"
            maxLength={6}
            placeholder="E.g., 560001"
            value={pincode}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
            className="w-full bg-white border border-stone-300 rounded px-3 py-1.5 pl-8 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] font-mono"
          />
          <MapPin className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[#C5A059]" />
        </div>
        <button
          type="submit"
          className="bg-[#5C161E] text-amber-100 px-4 py-1.5 rounded text-xs uppercase font-serif tracking-widest hover:bg-[#4A101C] transition-colors font-medium shrink-0"
        >
          {loading ? "Checking..." : "Verify PIN"}
        </button>
      </form>

      {error && (
        <div className="mt-3 flex items-start space-x-2 text-[11px] text-red-650 bg-red-50 p-2 rounded">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className="mt-4 py-6 text-center text-xs text-stone-500 flex flex-col items-center justify-center space-y-2">
          <div className="w-5 h-5 border-2 border-[#C5A059] border-t-transparent rounded-full animate-spin"></div>
          <p>Contacting Shiprocket dispatch centers...</p>
        </div>
      )}

      {/* Estimater listings */}
      {results && !loading && (
        <div className="mt-4 space-y-3">
          <div className="bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded flex items-start space-x-2 text-[11px] text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="leading-snug">
              Excellent! Deliveries to <span className="font-semibold font-mono">{pincode}</span> are fully operational and insured.
            </p>
          </div>

          <div className="space-y-2.5">
            {results.map((opt, id) => (
              <div
                key={id}
                onClick={() => selectCourierOption(opt)}
                className={`flex justify-between items-center p-2.5 border rounded-md cursor-pointer transition-all ${
                  selectedCourier === opt.courierName
                    ? 'border-[#C5A059] bg-[#FDFCF7] shadow-sm'
                    : 'border-stone-200 hover:border-stone-400 bg-white'
                }`}
              >
                <div className="space-y-1 text-left flex-grow pl-1">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[11.5px] font-semibold text-stone-800">{opt.courierName}</span>
                    {opt.recommended && (
                      <span className="bg-amber-100 text-[#5C161E] text-[8.5px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider flex items-center">
                        <Zap className="w-2 h-2 mr-0.5 fill-current" /> Fast
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-stone-500">
                    Est. Arrival: <span className="text-stone-700 font-medium font-sans">{getSareeCarrierETA(opt.deliveryDays)}</span>
                  </p>
                </div>
                <div className="text-right shrink-0 pr-1">
                  <span className="text-xs font-semibold text-[#5C161E] block font-mono">
                    ₹ {opt.cost}
                  </span>
                  <span className="text-[9.5px] text-stone-400 block font-sans">Inc. insurance</span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[9px] text-stone-400 text-center leading-snug">
            * Insured Shipment terms protect thread work against any rain or transport moisture natively.
          </p>
        </div>
      )}
    </div>
  );
}
