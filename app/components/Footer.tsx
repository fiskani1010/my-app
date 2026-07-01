'use client';

import React from 'react';
import Image from 'next/image';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn
} from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-6 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-12 text-sm text-gray-400">
        <div className="flex flex-col items-center gap-2">
          <Image src="/footer1.png" alt="Tigule Limodzi" width={150} height={100} className="w-full max-w-[150px] h-auto" />
          <span className="text-white font-bold text-lg tracking-wider">TiguleLimodzi</span>
          <span className="text-xs text-gray-400 italic whitespace-nowrap">-Buy More for Less, Save More Together-</span>
        </div>
        <div className="space-y-3">
          <h3 className="text-white font-semibold">Tigule Limodzi Support Center</h3>
          <p className="text-xs leading-relaxed">Blantyre, Malawi</p>
          <p className="text-xs">support@tigulelimodzi.com</p>
          <p className="text-xs">+265 88 000 0000</p>
        </div>
        <div className="space-y-2">
          <h3 className="text-white font-semibold">Account</h3>
          <p className="text-xs hover:text-white cursor-pointer">My Account</p>
          <p className="text-xs hover:text-white cursor-pointer">Login / Register</p>
          <p className="text-xs hover:text-white cursor-pointer">Cart</p>
          <p className="text-xs hover:text-white cursor-pointer">Wishlist</p>
          <p className="text-xs hover:text-white cursor-pointer">Shop</p>
        </div>
        <div className="space-y-2">
          <h3 className="text-white font-semibold">Quick Link</h3>
          <p className="text-xs hover:text-white cursor-pointer">Privacy Policy</p>
          <p className="text-xs hover:text-white cursor-pointer">Terms Of Use</p>
          <p className="text-xs hover:text-white cursor-pointer">FAQ</p>
          <p className="text-xs hover:text-white cursor-pointer">Contact</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-white font-semibold">Download the App</h3>
          <p className="text-[10px] text-gray-500">Buy Together, Save More</p>
          <div className="flex items-center space-x-2">
            <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center p-1">
              <div className="w-full h-full bg-white flex items-center justify-center text-[8px] text-black font-mono font-bold leading-none text-center">QR CODE</div>
            </div>
            <div className="space-y-1 flex-1 max-w-[110px]">
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" className="block">
                <Image src="/google-play-badge.svg" alt="Get it on Google Play" width={100} height={35} className="w-full h-auto" />
              </a>
              <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer" className="block">
                <Image src="/app-store-badge.svg" alt="Download on the App Store" width={100} height={35} className="w-full h-auto" />
              </a>
            </div>
          </div>
          <div className="flex space-x-4 pt-2 text-white">
            <FaFacebookF className="w-4 h-4 cursor-pointer hover:text-gray-400" />
            <FaTwitter className="w-4 h-4 cursor-pointer hover:text-gray-400" />
            <FaInstagram className="w-4 h-4 cursor-pointer hover:text-gray-400" />
            <FaLinkedinIn className="w-4 h-4 cursor-pointer hover:text-gray-400" />
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-zinc-600 border-t border-zinc-900 pt-4 mt-8">
        © {new Date().getFullYear()} Tigule Limodzi. All rights reserved
      </div>
    </footer>
  );
}