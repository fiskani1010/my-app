
import React from 'react';
import { 
  Search, Heart, ShoppingCart, User, X
} from 'lucide-react';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn
} from 'react-icons/fa';

export default function CartPage() {
  return (
    <div className="bg-white text-black font-sans min-h-screen">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          
          {/* Breadcrumb */}
          <div className="text-xs text-gray-500 mb-16 flex items-center space-x-2">
            <span className="hover:underline cursor-pointer">Home</span>
            <span>/</span>
            <span className="text-black font-medium">Cart</span>
          </div>

          {/* --- CART TABLE / LIST --- */}
          <div className="space-y-6">
            
            {/* Table Header Row */}
            <div className="grid grid-cols-4 px-6 py-4 rounded shadow-sm border border-gray-100 text-sm font-medium text-black text-center sm:text-left">
              <div>Product</div>
              <div className="text-center">Price</div>
              <div className="text-center">Quantity</div>
              <div className="text-right">Subtotal</div>
            </div>

            {/* Cart Item 1: LCD Monitor */}
            <div className="grid grid-cols-4 items-center px-6 py-5 rounded shadow-sm border border-gray-100 text-sm text-black text-center sm:text-left relative group">
              <div className="flex items-center space-x-4">
                <div className="relative w-12 h-12 bg-gray-50 rounded flex items-center justify-center border border-gray-100">
                  <span className="text-2xl select-none">🖥️</span>
                  {/* Remove cross absolute badge */}
                  <button className="absolute -top-1.5 -left-1.5 bg-[#16A34A] text-white rounded-full p-0.5 hover:bg-[#15803d] transition shadow">
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <span className="font-medium hidden sm:inline-block">LCD Monitor</span>
              </div>
              <div className="text-center text-gray-700">$650</div>
              <div className="flex justify-center">
                <div className="flex items-center border border-gray-300 rounded px-2 py-1 w-16 justify-between">
                  <span className="text-xs font-medium">01</span>
                  <div className="flex flex-col text-[8px] text-gray-500 select-none leading-none">
                    <button className="hover:text-black">▲</button>
                    <button className="hover:text-black">▼</button>
                  </div>
                </div>
              </div>
              <div className="text-right font-medium">$650</div>
            </div>

            {/* Cart Item 2: H1 Gamepad */}
            <div className="grid grid-cols-4 items-center px-6 py-5 rounded shadow-sm border border-gray-100 text-sm text-black text-center sm:text-left relative group">
              <div className="flex items-center space-x-4">
                <div className="relative w-12 h-12 bg-gray-50 rounded flex items-center justify-center border border-gray-100">
                  <span className="text-2xl select-none">🎮</span>
                  <button className="absolute -top-1.5 -left-1.5 bg-[#16A34A] text-white rounded-full p-0.5 hover:bg-[#15803d] transition shadow">
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <span className="font-medium hidden sm:inline-block">H1 Gamepad</span>
              </div>
              <div className="text-center text-gray-700">$550</div>
              <div className="flex justify-center">
                <div className="flex items-center border border-gray-300 rounded px-2 py-1 w-16 justify-between">
                  <span className="text-xs font-medium">02</span>
                  <div className="flex flex-col text-[8px] text-gray-500 select-none leading-none">
                    <button className="hover:text-black">▲</button>
                    <button className="hover:text-black">▼</button>
                  </div>
                </div>
              </div>
              <div className="text-right font-medium">$1100</div>
            </div>

            {/* Actions Row */}
            <div className="flex justify-between items-center pt-4">
              <button className="border border-gray-400 hover:bg-gray-50 text-black px-6 py-3 rounded text-sm font-medium transition">
                Return To Shop
              </button>
              <button className="border border-gray-400 hover:bg-gray-50 text-black px-6 py-3 rounded text-sm font-medium transition">
                Update Cart
              </button>
            </div>

          </div>

          {/* --- LOWER SECTION: COUPON & GRAND TOTAL --- */}
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Coupon Code Element */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                placeholder="Coupon Code" 
                className="border border-gray-400 rounded px-4 py-3 text-sm focus:outline-none focus:border-black w-full sm:w-64"
              />
              <button className="bg-[#16A34A] hover:bg-[#15803d] text-white px-8 py-3 rounded text-sm font-medium transition whitespace-nowrap">
                Apply Coupon
              </button>
            </div>

            {/* Cart Summary Card Box */}
            <div className="lg:col-span-5 border-2 border-black rounded p-6 space-y-4 max-w-md ml-auto w-full">
              <h3 className="text-md font-bold tracking-wide">Cart Total</h3>
              
              <div className="flex justify-between items-center text-sm pb-3 border-b border-gray-200">
                <span className="text-gray-700">Subtotal:</span>
                <span className="font-medium">$1750</span>
              </div>
              
              <div className="flex justify-between items-center text-sm pb-3 border-b border-gray-200">
                <span className="text-gray-700">Shipping:</span>
                <span className="font-medium">Free</span>
              </div>

              <div className="flex justify-between items-center text-sm pb-4">
                <span className="text-gray-700">Total:</span>
                <span className="font-bold text-base">$1750</span>
              </div>

              <div className="text-center pt-2">
                <button className="bg-[#16A34A] hover:bg-[#15803d] text-white w-full py-3.5 rounded text-sm font-medium tracking-wide transition">
                  Process to checkout
                </button>
              </div>
            </div>

          </div>

        </main>
    </div>
  );
}

