import React from 'react';
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Trash2,
  Eye
} from 'lucide-react';

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn
} from 'react-icons/fa';

/* --- CARD COMPONENTS --- */

interface WishlistProductCardProps {
  tag?: string;
  title: string;
  price: string;
  originalPrice?: string;
  icon: string;
}

function WishlistProductCard({ tag, title, price, originalPrice, icon }: WishlistProductCardProps) {
  return (
    <div className="group relative space-y-2 flex flex-col">
      <div className="bg-gray-100 rounded-sm aspect-square w-full flex items-center justify-center relative p-6">
        {tag && (
          <span className="absolute top-3 left-3 text-white text-[10px] font-semibold px-2 py-1 rounded-sm bg-[#16A34A]">
            {tag}
          </span>
        )}
        <button className="absolute top-3 right-3 bg-white p-1.5 rounded-full shadow-sm text-black hover:bg-gray-100">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
        <div className="text-6xl select-none">{icon}</div>
        
        {/* Persistent/Hover Add-To-Cart bar */}
        <button className="absolute bottom-0 left-0 w-full bg-black text-white text-xs py-2.5 font-medium text-center rounded-b-sm flex items-center justify-center space-x-2">
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Add To Cart</span>
        </button>
      </div>

      <div className="pt-1 space-y-1">
        <h4 className="font-medium text-sm tracking-wide line-clamp-1">{title}</h4>
        <div className="flex items-center space-x-2 text-sm">
          <span className="text-[#16A34A] font-medium">{price}</span>
          {originalPrice && <span className="text-gray-400 line-through text-xs">{originalPrice}</span>}
        </div>
      </div>
    </div>
  );
}

interface RecommendationProductCardProps {
  tag?: string;
  tagColor?: string;
  title: string;
  price: string;
  originalPrice?: string;
  rating: string;
  icon: string;
}

function RecommendationProductCard({ tag, tagColor = "bg-[#16A34A]", title, price, originalPrice, rating, icon }: RecommendationProductCardProps) {
  return (
    <div className="group relative space-y-2 flex flex-col">
      <div className="bg-gray-100 rounded-sm aspect-square w-full flex items-center justify-center relative p-6">
        {tag && (
          <span className={`absolute top-3 left-3 text-white text-[10px] font-semibold px-2 py-1 rounded-sm ${tagColor}`}>
            {tag}
          </span>
        )}
        <button className="absolute top-3 right-3 bg-white p-1.5 rounded-full shadow-sm text-black hover:bg-gray-100">
          <Eye className="w-3.5 h-3.5" />
        </button>
        <div className="text-6xl select-none">{icon}</div>
        
        {/* Hover Add-To-Cart bar */}
        <button className="absolute bottom-0 left-0 w-full bg-black text-white text-xs py-2.5 font-medium text-center opacity-0 group-hover:opacity-100 transition-opacity rounded-b-sm flex items-center justify-center space-x-2">
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Add To Cart</span>
        </button>
      </div>

      <div className="pt-1 space-y-1">
        <h4 className="font-medium text-sm tracking-wide line-clamp-1">{title}</h4>
        <div className="flex items-center space-x-2 text-sm">
          <span className="text-[#16A34A] font-medium">{price}</span>
          {originalPrice && <span className="text-gray-400 line-through text-xs">{originalPrice}</span>}
        </div>
        <div className="flex items-center space-x-1 text-xs text-yellow-500">
          <span>★★★★★</span>
          <span className="text-gray-400 ml-1">({rating})</span>
        </div>
      </div>
    </div>
  );
}

export default function WishlistPage() {
  return (
    <div className="bg-white text-black font-sans min-h-screen">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-20">
          
          {/* --- SECTION 1: WISHLIST --- */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-lg md:text-xl font-medium">Wishlist (4)</h1>
              <button className="border border-gray-300 hover:bg-gray-50 text-black px-6 py-3 rounded text-sm font-medium transition">
                Move All To Bag
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <WishlistProductCard tag="-35%" title="Gucci duffle bag" price="$960" originalPrice="$1160" icon="👜" />
              <WishlistProductCard title="RGB Liquid CPU Cooler" price="$1960" icon="📟" />
              <WishlistProductCard title="GP11 Shooter USB Gamepad" price="$550" icon="🎮" />
              <WishlistProductCard title="Quilted Satin Jacket" price="$750" icon="🧥" />
            </div>
          </section>

          {/* --- SECTION 2: JUST FOR YOU --- */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-9 bg-red-500 rounded-sm"></div>
                <h2 className="text-lg md:text-xl font-medium tracking-wide">Just For You</h2>
              </div>
              <button className="border border-gray-300 hover:bg-gray-50 text-black px-8 py-3 rounded text-sm font-medium transition">
                See All
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <RecommendationProductCard tag="-35%" title="ASUS FHD Gaming Laptop" price="$960" originalPrice="$1160" rating="65" icon="💻" />
              <RecommendationProductCard title="IPS LCD Gaming Monitor" price="$1160" rating="65" icon="🖥️" />
              <RecommendationProductCard tag="NEW" tagColor="bg-green-500" title="HAVIT HV-G92 Gamepad" price="$560" rating="65" icon="🎮" />
              <RecommendationProductCard title="AK-900 Wired Keyboard" price="$200" rating="65" icon="⌨️" />
            </div>
          </section>

        </main>
    </div>
  );
}

