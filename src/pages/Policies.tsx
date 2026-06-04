/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Truck, Clock, RefreshCw, AlertTriangle } from 'lucide-react';
import { CustomizerSettings } from '../types';

interface PoliciesProps {
  customizer: CustomizerSettings;
}

export default function Policies({ customizer }: PoliciesProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      
      {/* Page Header */}
      <div className="text-center space-y-3 pb-8 border-b border-slate-200">
        <h1 
          className="text-3xl font-extrabold text-gray-950 tracking-tight"
          style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
        >
          Shipping, Processing, Returns & Custom Order Policy
        </h1>
        <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">50ShadesOfBundles Store Mandates</p>
      </div>

      {/* Main warning block */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 flex gap-3">
        <AlertTriangle className="w-5 h-5 text-slate-700 flex-shrink-0" />
        <div>
          <strong>CRITICAL ORDER NOTICE:</strong> All sales are final. 50ShadesOfBundles does not offer refunds once an order has been placed. Hair products, wigs, bundles, frontals, closures, lace items, hair care products, and accessories cannot be returned for a refund due to the sanitary nature of beauty and personal care products.
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 pt-4">
        
        {/* Policy Section 1: Custom Orders */}
        <div className="space-y-3 p-5 border border-slate-200 bg-white shadow-xs rounded-xl flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <ShieldCheck className="w-4 h-4 text-slate-700" />
              <span>Made-To-Order & Custom creations</span>
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Many products are custom, made-to-order, or prepared based on the client’s selected options, including wig length, lace type, lace size, cap size, texture, color, bundle length, frontal/closure size, and custom styling/preparation.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              Custom orders cannot be canceled, refunded, exchanged, or returned once manufacturing and custom processing has started.
            </p>
          </div>
        </div>

        {/* Policy Section 2: Processing Timeline */}
        <div className="space-y-3 p-5 border border-slate-200 bg-white shadow-xs rounded-xl flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <Clock className="w-4 h-4 text-slate-700" />
              <span>Processing Timelines</span>
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Processing times vary by product, order volume, customization, vendor timing, color requests, and availability. Processing time is completely separate from mailing/shipping times.
            </p>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded text-xs font-medium text-slate-700 leading-relaxed">
              Please allow approximately 7-14 business days for processing on custom or made-to-order items. Some custom orders may take longer during high-volume seasons, VIP store sales, national holidays, vendor delays, or custom color requests.
            </div>
          </div>
        </div>

        {/* Policy Section 3: Shipping */}
        <div className="space-y-3 p-5 border border-slate-200 bg-white shadow-xs rounded-xl flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <Truck className="w-4 h-4 text-slate-700" />
              <span>Shipping & Transit Policies</span>
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Shipping transit times vary based on shipping carrier selections, location, product availability, and order types. Free ground shipping automatically covers customized hair units!
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              50ShadesOfBundles is not responsible for postal carrier delays after tracking details have been verified and provided. In-stock items may ship faster than custom orders.
            </p>
          </div>
        </div>

        {/* Policy Section 4: Damage Claims */}
        <div className="space-y-3 p-5 border border-slate-200 bg-white shadow-xs rounded-xl flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <RefreshCw className="w-4 h-4 text-slate-700" />
              <span>Discrepancy & Damage Claims</span>
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              In-stock items ship significantly faster than pre-ordered units, but all sales are still final unless there is an error caused entirely by 50ShadesOfBundles.
            </p>
            <div className="p-3 bg-gray-50 rounded text-xs text-gray-600 font-semibold leading-relaxed border border-gray-100">
              Customers must contact 50ShadesOfBundles within 24-48 hours of postal carrier delivery if they believe they received an incorrect or damaged item, providing clear photos and specific order details.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
