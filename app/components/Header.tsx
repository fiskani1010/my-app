'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Search, Heart, ShoppingCart, User, Users, Zap, DollarSign
} from 'lucide-react';

const phrases = [
  { text: "Buy More for Less. Save More Together.", icon: <DollarSign className="w-4 h-4 inline" /> },
  { text: "The More We Buy, The More We Save.", icon: <Zap className="w-4 h-4 inline" /> },
  { text: "Join Forces, Unlock Better Prices.", icon: <Users className="w-4 h-4 inline" /> }
];

export default function Header() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % phrases.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Top Black Banner */}
      <div className="bg-black text-white text-center py-2.5 text-xs md:text-sm px-4">
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          {phrases[currentIndex].icon}
          {phrases[currentIndex].text}
          <a href="#" className="font-semibold bg-[#16A34A] text-white px-4 py-1.5 ml-2 rounded-full hover:bg-[#15803d] transition shadow-sm">Start Saving</a>
        </span>
      </div>

      {/* Navigation Header */}
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image src="/logo.png" alt="tigulelimodziLogo" width={320} height={100} className="h-18 w-auto" />
          </Link>
          
          <ul className="hidden md:flex space-x-8 text-sm font-medium text-black">
            <li><Link href="/" className="underline underline-offset-4 decoration-2">Home</Link></li>
            <li><Link href="/Details" className="hover:underline underline-offset-4">Deals</Link></li>
            <li><Link href="/orders" className="hover:underline underline-offset-4">My orders</Link></li>
            <li><Link href="/history" className="hover:underline underline-offset-4">History</Link></li>
            <li><Link href="/about" className="hover:underline underline-offset-4">About</Link></li>
            <li><Link href="/contact" className="hover:underline underline-offset-4">Contact</Link></li>
          </ul>

          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <input 
                type="text" 
                placeholder="What are you looking for?" 
                className="bg-gray-100 text-black text-xs rounded px-3 py-2 pr-8 w-60 focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
              <Search className="w-4 h-4 absolute right-2.5 top-2 text-black" />
            </div>
            <Link href="/wishlist" className="p-1 hover:bg-gray-100 rounded-full">
              <Heart className="w-5 h-5 text-black" />
            </Link>
            <Link href="/cart" className="p-1 hover:bg-gray-100 rounded-full">
              <ShoppingCart className="w-5 h-5 text-black" />
            </Link>
            <button className="p-1 hover:bg-gray-100 rounded-full"><User className="w-5 h-5 text-black" /></button>
          </div>
        </div>
      </nav>
    </>
  );
}
