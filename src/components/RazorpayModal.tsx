/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CreditCard, CreditCard as CardIcon, DollarSign, ShieldCheck, ArrowRight, Smartphone, Landmark, CheckCircle, Loader2 } from 'lucide-react';

interface RazorpayModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  customerDetails: {
    fullName: string;
    email: string;
    phone: string;
  };
  onPaymentSuccess: (paymentId: string) => void;
  onPaymentCancel: () => void;
}

export default function RazorpayModal({
  isOpen,
  onClose,
  amount,
  customerDetails,
  onPaymentSuccess,
  onPaymentCancel
}: RazorpayModalProps) {
  const [tab, setTab] = useState<'card' | 'upi' | 'netbank'>('card');
  const [step, setStep] = useState<'details' | 'processing' | 'otp' | 'success'>('details');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [upiId, setUpiId] = useState('name@okaxis');
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [paymentId, setPaymentId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep('details');
      setOtpCode('');
      setOtpError('');
      // Generate a dynamic Razorpay transaction ID
      setPaymentId('pay_' + Math.random().toString(36).substring(2, 11).toUpperCase());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Format price in Indian style
  const formatINR = (amt: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amt);
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => {
      setStep('otp');
    }, 2000);
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length < 4) {
      setOtpError('Please input a valid 4-digit code.');
      return;
    }
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onPaymentSuccess(paymentId);
      }, 1500);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm font-sans" id="razorpay-overlay">
      
      <div 
        className="bg-[#1A1F36] text-[#F9F6EE] rounded-xl overflow-hidden shadow-2xl w-full max-w-[440px] border border-stone-700 animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Razorpay Brand Header */}
        <div className="bg-[#1F2C5A] p-4 flex items-center justify-between border-b border-sky-900/40">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded bg-sky-500 font-sans font-black flex items-center justify-center text-white text-base shadow">
              R
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">Secured by Razorpay</p>
              <h3 className="text-sm font-semibold tracking-wide text-white">SWARNAM SILKS PVT LTD</h3>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-stone-300 block">Amount to Pay</span>
            <span className="text-base font-bold text-white font-mono">{formatINR(amount)}</span>
          </div>
        </div>

        {/* User context banner */}
        <div className="bg-sky-950/40 px-4 py-2 flex justify-between text-[11px] text-stone-300 border-b border-stone-800">
          <span>{customerDetails.fullName} • {customerDetails.phone}</span>
          <span className="text-stone-400 font-mono text-[10px]">{paymentId}</span>
        </div>

        {/* STEP: PAYMENT DETAILS */}
        {step === 'details' && (
          <div>
            {/* Payment category tabs */}
            <div className="grid grid-cols-3 border-b border-stone-800 bg-stone-900/60 text-center">
              <button
                onClick={() => setTab('card')}
                className={`py-3 text-xs font-semibold flex flex-col items-center justify-center space-y-1 ${tab === 'card' ? 'text-sky-400 border-b-2 border-sky-500 bg-[#1F2544]/30' : 'text-stone-400 hover:bg-[#1A1F36]/50'}`}
              >
                <CardIcon className="w-4 h-4" />
                <span>Card</span>
              </button>
              <button
                onClick={() => setTab('upi')}
                className={`py-3 text-xs font-semibold flex flex-col items-center justify-center space-y-1 ${tab === 'upi' ? 'text-sky-400 border-b-2 border-sky-500 bg-[#1F2544]/30' : 'text-stone-400 hover:bg-[#1A1F36]/50'}`}
              >
                <Smartphone className="w-4 h-4" />
                <span>UPI / QR</span>
              </button>
              <button
                onClick={() => setTab('netbank')}
                className={`py-3 text-xs font-semibold flex flex-col items-center justify-center space-y-1 ${tab === 'netbank' ? 'text-sky-400 border-b-2 border-sky-500 bg-[#1F2544]/30' : 'text-stone-400 hover:bg-[#1A1F36]/50'}`}
              >
                <Landmark className="w-4 h-4" />
                <span>Netbanking</span>
              </button>
            </div>

            {/* TAB: CARD */}
            {tab === 'card' && (
              <form onSubmit={handleDetailsSubmit} className="p-5 space-y-4">
                <div>
                  <label className="block text-[11px] text-stone-400 uppercase tracking-widest font-semibold mb-1">Card Number</label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-[#121626] border border-stone-700 rounded px-3 py-2 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-sky-500 font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-stone-400 uppercase tracking-widest font-semibold mb-1">Expiry</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-[#121626] border border-stone-700 rounded px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-sky-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-400 uppercase tracking-widest font-semibold mb-1">CVV Code</label>
                    <input
                      type="password"
                      required
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-[#121626] border border-stone-700 rounded px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-sky-500 font-mono"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs text-stone-450 mt-1">
                  <input type="checkbox" defaultChecked className="rounded text-sky-500 bg-[#121626]" />
                  <span className="text-stone-400 text-[10px]">Remember my card details securely (Fully PCI Compliant)</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 px-4 rounded text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all mt-4"
                >
                  <span>Pay Securely {formatINR(amount)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* TAB: UPI */}
            {tab === 'upi' && (
              <form onSubmit={handleDetailsSubmit} className="p-5 space-y-4">
                <div>
                  <label className="block text-[11px] text-stone-400 uppercase tracking-widest font-semibold mb-1">Enter your UPI ID (VPA)</label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full bg-[#121626] border border-stone-700 rounded px-3 py-2 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-sky-500 font-mono"
                  />
                  <span className="text-[10px] text-stone-405 mt-1 block leading-tight">Will send a checkout notification request to your UPI smartphone app (GPay, PhonePe, BHIM).</span>
                </div>

                <div className="border border-[#C5A059]/10 bg-amber-500/5 p-3 rounded text-[11px] text-amber-250 leading-tight">
                  💡 QR Code Checkout: When doing checkout, you can also pay directly via scanning. Proceeding below launches sandbox confirmation codes.
                </div>

                <button
                  type="submit"
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 px-4 rounded text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all mt-4"
                >
                  <span>Verify and Pay {formatINR(amount)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* TAB: NETBANKING */}
            {tab === 'netbank' && (
              <div className="p-5 space-y-4">
                <p className="text-xs text-stone-400 uppercase font-semibold">Select Popular Indian Bank</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra", "Canara Bank"].map((bankName, idx) => (
                    <button
                      key={idx}
                      onClick={handleDetailsSubmit}
                      className="bg-[#121626] hover:bg-[#1C223C] border border-stone-750 text-stone-205 text-left px-3 py-2.5 rounded transition-colors"
                    >
                      🏦 {bankName}
                    </button>
                  ))}
                </div>
                <div className="pt-2 text-center">
                  <span className="text-[10px] text-stone-500">Other Netbanking systems verified at redirection</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP: LOADER */}
        {step === 'processing' && (
          <div className="p-12 text-center flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-10 h-10 text-sky-400 animate-spin" />
            <div className="space-y-1">
              <p className="text-sm font-semibold tracking-wider">Securing Transaction...</p>
              <p className="text-xs text-stone-400">Authenticating connection with bank core servers.</p>
              <p className="text-[10px] text-stone-500 font-mono">Do not refresh or click back buttons.</p>
            </div>
          </div>
        )}

        {/* STEP: OTP DIALOG */}
        {step === 'otp' && (
          <form onSubmit={handleOtpVerify} className="p-6 space-y-4">
            <div className="text-center mb-2 pb-2 border-b border-stone-800">
              <span className="bg-amber-100 text-[#5C161E] px-2 py-0.5 rounded text-[10px] font-sans font-black uppercase tracking-wide">
                SANDBOX SIMULATOR
              </span>
              <p className="text-[#F9F6EE] text-sm font-semibold mt-2">Demo Bank Secure 3D-Secure</p>
              <p className="text-stone-400 text-xs mt-1">We have sent a 4-digit code to {customerDetails.phone.slice(0, 3)}****{customerDetails.phone.slice(-3)}</p>
            </div>

            <div className="space-y-1 text-center">
              <label className="block text-xs text-stone-400 uppercase tracking-widest font-semibold mb-1">Enter Verification Code</label>
              <input
                type="text"
                required
                maxLength={4}
                placeholder="0000"
                value={otpCode}
                onChange={(e) => {
                  setOtpCode(e.target.value.replace(/\D/g, ''));
                  setOtpError('');
                }}
                className="w-32 bg-[#121626] border border-stone-700 rounded px-3 py-2 text-lg text-center tracking-[0.4em] text-white focus:outline-none focus:border-sky-500 font-mono font-medium mx-auto block"
              />
              <span className="text-[10px] text-blue-300 block pt-1 font-semibold">Tip: Enter any 4 numbers (e.g. 1234) to confirm purchase</span>
              {otpError && <p className="text-rose-400 text-xs font-semibold animate-pulse">{otpError}</p>}
            </div>

            <div className="pt-4 flex space-x-3">
              <button
                type="button"
                onClick={onPaymentCancel}
                className="w-1/2 p-2.5 bg-stone-800 hover:bg-stone-750 text-stone-300 rounded text-xs uppercase"
              >
                Cancel Demo
              </button>
              <button
                type="submit"
                className="w-1/2 p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs uppercase font-serif tracking-widest font-bold transition-all"
              >
                Validate PIN
              </button>
            </div>
          </form>
        )}

        {/* STEP: SUCCESS */}
        {step === 'success' && (
          <div className="p-12 text-center flex flex-col items-center justify-center space-y-4">
            <CheckCircle className="w-12 h-12 text-emerald-500 animate-bounce" />
            <div className="space-y-1">
              <p className="text-base text-emerald-400 font-semibold tracking-wider">PAYMENT APPROVED</p>
              <p className="text-xs text-stone-300">Swarnam Transaction Auth: #SUCCESS_OK</p>
              <p className="text-[10.5px] text-stone-500 font-mono">Redirecting securely back to Swarnam flagship...</p>
            </div>
          </div>
        )}

        {/* Security Footers */}
        <div className="bg-[#121626] p-3 text-center border-t border-stone-800 flex justify-center items-center space-x-1.5 text-stone-500 text-[10px]">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>Fully compliant 256-Bit SSL protection & PCI-DSS V3.2 encryption protocols.</span>
        </div>

      </div>

    </div>
  );
}
