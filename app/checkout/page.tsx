'use client';

import React from 'react';
import { 
  Search, Heart, ShoppingCart, User
} from 'lucide-react';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn
} from 'react-icons/fa';

export default function CheckoutPage() {
  return (
    <div className="bg-white text-black font-sans min-h-screen">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-16 flex items-center space-x-2.5">
            <span className="hover:underline cursor-pointer">Account</span>
            <span>/</span>
            <span className="hover:underline cursor-pointer">My Account</span>
            <span>/</span>
            <span className="hover:underline cursor-pointer">Product</span>
            <span>/</span>
            <span className="hover:underline cursor-pointer">View Cart</span>
            <span>/</span>
            <span className="text-black font-medium">CheckOut</span>
          </div>

          <h1 className="text-3xl font-medium tracking-wide mb-10">Billing Details</h1>

          {/* Grid Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-start">
            
            {/* --- LEFT FORM: BILLING DETAILS --- */}
            <form className="lg:col-span-6 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-gray-400 mb-2">First Name<span className="text-red-500">*</span></label>
                <input type="text" required className="w-full bg-gray-100 hover:bg-gray-200/60 focus:bg-white focus:ring-1 focus:ring-gray-300 transition rounded px-4 py-3 text-sm focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Company Name</label>
                <input type="text" className="w-full bg-gray-100 hover:bg-gray-200/60 focus:bg-white focus:ring-1 focus:ring-gray-300 transition rounded px-4 py-3 text-sm focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Street Address<span className="text-red-500">*</span></label>
                <input type="text" required className="w-full bg-gray-100 hover:bg-gray-200/60 focus:bg-white focus:ring-1 focus:ring-gray-300 transition rounded px-4 py-3 text-sm focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Apartment, floor, etc. (optional)</label>
                <input type="text" className="w-full bg-gray-100 hover:bg-gray-200/60 focus:bg-white focus:ring-1 focus:ring-gray-300 transition rounded px-4 py-3 text-sm focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Town/City<span className="text-red-500">*</span></label>
                <input type="text" required className="w-full bg-gray-100 hover:bg-gray-200/60 focus:bg-white focus:ring-1 focus:ring-gray-300 transition rounded px-4 py-3 text-sm focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Phone Number<span className="text-red-500">*</span></label>
                <input type="tel" required className="w-full bg-gray-100 hover:bg-gray-200/60 focus:bg-white focus:ring-1 focus:ring-gray-300 transition rounded px-4 py-3 text-sm focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Email Address<span className="text-red-500">*</span></label>
                <input type="email" required className="w-full bg-gray-100 hover:bg-gray-200/60 focus:bg-white focus:ring-1 focus:ring-gray-300 transition rounded px-4 py-3 text-sm focus:outline-none" />
              </div>

              {/* Checkbox item */}
              <div className="flex items-start space-x-3 pt-4">
                <input 
                  type="checkbox" 
                  id="save-info" 
                  defaultChecked
                  className="w-4 h-4 mt-0.5 rounded text-red-500 border-gray-300 accent-red-500 focus:ring-red-400 cursor-pointer" 
                />
                <label htmlFor="save-info" className="text-xs text-black cursor-pointer select-none leading-relaxed">
                  Save this information for faster check-out next time
                </label>
              </div>
            </form>

            {/* --- RIGHT SUMMARY PANEL --- */}
            <div className="lg:col-span-6 space-y-8 max-w-lg lg:ml-auto w-full">
              
              {/* Product Rows */}
              <div className="space-y-6">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl select-none">🎮</span>
                    <span className="font-medium">LCD Monitor</span>
                  </div>
                  <span className="font-medium">$650</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl select-none">🖥️</span>
                    <span className="font-medium">H1 Gamepad</span>
                  </div>
                  <span className="font-medium">$1100</span>
                </div>
              </div>

              {/* Calculation List */}
              <div className="border-b border-gray-200 pb-4 space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Subtotal:</span>
                  <span className="font-medium">$1750</span>
                </div>
                <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                  <span className="text-gray-700">Shipping:</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between items-center border-t border-gray-200 pt-3 font-medium">
                  <span className="text-black">Total:</span>
                  <span className="text-base font-bold">$1750</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-4">
                {/* Bank Option */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-3 text-sm cursor-pointer">
                    <input type="radio" name="payment-method" className="w-4 h-4 text-black border-gray-300 focus:ring-black accent-black" />
                    <span>Bank</span>
                  </label>
                  {/* Bank Logos */}
                  <div className="flex items-center space-x-1.5 opacity-80 scale-95 origin-right">
                    <div className="px-1 py-0.5 border border-gray-200 text-[8px] rounded bg-white text-pink-600 font-bold tracking-tight">bKash</div>
                    <div className="px-1 py-0.5 border border-gray-200 text-[8px] rounded bg-white text-blue-800 font-black italic">VISA</div>
                    <div className="px-1 py-0.5 border border-gray-200 text-[8px] rounded bg-white text-red-600 font-bold">mastercard</div>
                    <div className="px-1 py-0.5 border border-gray-200 text-[8px] rounded bg-white text-orange-500 font-extrabold italic">UnionPay</div>
                  </div>
                </div>

                {/* Cash on delivery Option */}
                <div className="flex items-center">
                  <label className="flex items-center space-x-3 text-sm cursor-pointer">
                    <input type="radio" name="payment-method" defaultChecked className="w-4 h-4 text-black border-gray-300 focus:ring-black accent-black" />
                    <span>Cash on delivery</span>
                  </label>
                </div>
              </div>

              {/* Coupon Row */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <input 
                  type="text" 
                  placeholder="Coupon Code" 
                  className="border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black flex-1"
                />
                <button className="bg-[#16A34A] hover:bg-[#15803d] text-white px-8 py-3 rounded text-sm font-medium transition whitespace-nowrap">
                  Apply Coupon
                </button>
              </div>

              {/* Place Order CTA Button */}
              <div>
                <button className="bg-[#16A34A] hover:bg-[#15803d] text-white px-12 py-3.5 rounded text-sm font-medium transition tracking-wide">
                  Place Order
                </button>
              </div>

            </div>

          </div>

        </main>
    </div>
  );
}
