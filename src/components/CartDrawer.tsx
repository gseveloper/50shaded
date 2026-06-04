/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ShieldCheck, CreditCard, ArrowRight, HelpCircle } from 'lucide-react';
import { CartItem, CustomizerSettings } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  customizer: CustomizerSettings;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  customizer
}: CartDrawerProps) {
  const [agreementChecked, setAgreementChecked] = useState(false);
  const [isCheckoutStep, setIsCheckoutStep] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNum: '',
    cardExpiry: '',
    cardCvc: ''
  });
  const [feedbackMsg, setFeedbackMsg] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreementChecked) {
      setFeedbackMsg("Please review and agree to the custom order & final sale policy first.");
      return;
    }
    
    // Simulate payment loading
    setFeedbackMsg("Processing payment securely via gateway...");
    setTimeout(() => {
      setFeedbackMsg("Order successfully placed! Custom creation workflow initiated.");
      alert(`Thank you for shopping 50ShadesOfBundles! Your simulated luxury hair order has been received and custom production started.`);
      // Clear Cart state could go here
      window.location.reload();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Semi-transparent dark overlay */}
        <div className="absolute inset-0 bg-black/50 transition-opacity" onClick={onClose} />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-md">
            <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-2xl border-l border-pink-50">
              
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-pink-50 flex items-center justify-between bg-zinc-50">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-gray-800" />
                  <h2 className="text-lg font-bold text-gray-900">Your Shopping Bag</h2>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full p-1 text-gray-400 hover:text-black hover:bg-gray-100 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Cart Items Area */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {feedbackMsg && (
                  <div className="mb-4 p-3 bg-pink-50 border border-pink-100 rounded-lg text-xs font-semibold text-pink-700 text-center animate-pulse">
                    {feedbackMsg}
                  </div>
                )}

                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <ShoppingBag className="w-16 h-16 text-pink-100 mb-4 stroke-[1.5]" />
                    <h3 className="text-base font-bold text-gray-800">Your Bag is Empty</h3>
                    <p className="text-xs text-gray-400 mt-1 max-w-[220px]">
                      Explore our premium customized wigs, bundles, closures, and glam accessories.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-6 px-5 py-2 text-xs font-bold text-white uppercase tracking-widest rounded-lg transition-transform hover:scale-105"
                      style={{ backgroundColor: customizer.primaryColor }}
                    >
                      Shop Collection
                    </button>
                  </div>
                ) : !isCheckoutStep ? (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 p-3 rounded-lg border border-pink-50 bg-pink-50/10">
                        {/* Item Image */}
                        <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0 bg-gray-100 border border-gray-100">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Item Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-gray-900 leading-tight line-clamp-1">
                              {item.product.name}
                            </h4>
                            <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[10px] text-gray-500 mt-1">
                              {item.selectedLength && (
                                <span>
                                  Length: <strong className="text-gray-800">{item.selectedLength}</strong>
                                </span>
                              )}
                              {item.selectedQuality && (
                                <span>
                                  • Quality: <strong className="text-gray-800">{item.selectedQuality.split(' ')[0]}</strong>
                                </span>
                              )}
                              {item.selectedLaceType && (
                                <span>
                                  • Lace: <strong className="text-gray-800">{item.selectedLaceType}</strong>
                                </span>
                              )}
                              {item.selectedLaceSize && (
                                <span>
                                  • Size: <strong className="text-gray-800">{item.selectedLaceSize}</strong>
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-gray-200 rounded">
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="px-2 py-0.5 text-xs text-gray-500 hover:bg-gray-100"
                              >
                                -
                              </button>
                              <span className="px-2 text-xs font-bold text-gray-800">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="px-2 py-0.5 text-xs text-gray-500 hover:bg-gray-100"
                              >
                                +
                              </button>
                            </div>

                            {/* Price / Delete */}
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-bold text-gray-900" style={{ color: customizer.primaryColor }}>
                                ${item.unitPrice * item.quantity}
                              </span>
                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* SIMULATED CHECKOUT STEP */
                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider pb-1 border-b border-gray-100">
                      Shipping Details
                    </h3>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Recipient Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Sarah Jenkins"
                        className="mt-1 block w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
                        value={shippingInfo.name}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@example.com"
                        className="mt-1 block w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Shipping Address</label>
                      <input
                        type="text"
                        required
                        placeholder="1428 Luxury Lane, Suite 24"
                        className="mt-1 block w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
                        value={shippingInfo.address}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">City</label>
                        <input
                          type="text"
                          required
                          placeholder="Miami"
                          className="mt-1 block w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
                          value={shippingInfo.city}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Zip Code</label>
                        <input
                          type="text"
                          required
                          placeholder="33101"
                          className="mt-1 block w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
                          value={shippingInfo.zip}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })}
                        />
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider pt-2 pb-1 border-b border-gray-100">
                      Payment Details (Simulated)
                    </h3>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Card Number</label>
                      <input
                        type="text"
                        required
                        maxLength={19}
                        placeholder="4111 2222 3333 4444"
                        className="mt-1 block w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
                        value={shippingInfo.cardNum}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, cardNum: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Expiration</label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          className="mt-1 block w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
                          value={shippingInfo.cardExpiry}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, cardExpiry: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">CVC</label>
                        <input
                          type="text"
                          required
                          maxLength={4}
                          placeholder="123"
                          className="mt-1 block w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
                          value={shippingInfo.cardCvc}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, cardCvc: e.target.value })}
                        />
                      </div>
                    </div>
                  </form>
                )}
              </div>

              {/* Drawer Bottom Action Panel */}
              {cartItems.length > 0 && (
                <div className="border-t border-pink-50 bg-zinc-50 px-6 py-6 space-y-4">
                  <div className="flex justify-between text-base font-bold text-gray-900">
                    <span>Estimated Subtotal</span>
                    <span style={{ color: customizer.primaryColor }}>${subtotal}</span>
                  </div>

                  {/* Policies Agreements Notice */}
                  <div className="p-3 bg-pink-50/50 rounded-lg border border-pink-100 flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="order-policy-checkbox"
                      className="mt-0.5 rounded text-pink-500 focus:ring-pink-300 w-4 h-4 cursor-pointer"
                      checked={agreementChecked}
                      onChange={(e) => setAgreementChecked(e.target.checked)}
                    />
                    <label 
                      htmlFor="order-policy-checkbox" 
                      className="text-[10px] text-gray-600 font-medium leading-relaxed select-none cursor-pointer"
                    >
                      <strong>Checkout Agreement:</strong> By placing this order, I understand that 
                      <span className="text-pink-700 font-bold"> all luxury hair sales are final </span> 
                      and that custom or made-to-order items cannot be canceled, refunded, exchanged, or 
                      returned once processing has started.
                    </label>
                  </div>

                  {/* Simulated Action buttons */}
                  {!isCheckoutStep ? (
                    <button
                      onClick={() => setIsCheckoutStep(true)}
                      disabled={!agreementChecked}
                      id="btn-cart-tocheckout"
                      className={`w-full py-3.5 px-4 text-sm font-bold text-white rounded-lg flex items-center justify-center gap-2 tracking-wider transition-all uppercase ${
                        agreementChecked ? 'bg-black hover:opacity-90 cursor-pointer active:scale-95' : 'bg-gray-300 cursor-not-allowed'
                      }`}
                      style={{ backgroundColor: agreementChecked ? customizer.secondaryColor : undefined }}
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsCheckoutStep(false)}
                        className="flex-1 py-3 px-4 border border-gray-200 text-xs text-gray-600 font-bold bg-white rounded-lg hover:bg-gray-50 uppercase"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleCheckoutSubmit}
                        disabled={!agreementChecked}
                        id="btn-confirm-checkout"
                        className={`flex-[2] py-3 px-4 text-xs font-bold text-white rounded-lg flex items-center justify-center gap-2 uppercase tracking-wider ${
                          agreementChecked ? 'bg-pink-600 hover:bg-pink-700' : 'bg-gray-300'
                        }`}
                        style={{ backgroundColor: agreementChecked ? customizer.primaryColor : undefined }}
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Place Simulated Order</span>
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-2.5 text-gray-400 text-[10px] font-semibold tracking-wider uppercase pt-1">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    <span>Secure SSL Fully-Encrypted Checkout</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
