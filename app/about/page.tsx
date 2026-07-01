'use client';

import React from 'react';
import { 
  Users, CheckCircle, DollarSign, TrendingUp,
  Truck, Headphones, ShieldCheck, Zap
} from 'lucide-react';
import {
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF
} from 'react-icons/fa';

export default function AboutPage() {
  return (
    <div className="bg-white text-black font-sans min-h-screen">
      <main className="py-12 space-y-28 overflow-hidden">
        
        {/* Breadcrumb (Scoped inside container padding) */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-xs text-gray-400 flex items-center space-x-2.5">
            <span className="hover:underline cursor-pointer">Home</span>
            <span>/</span>
            <span className="text-black font-medium">About</span>
          </div>
        </div>

        {/* --- HERO: OUR STORY SECTION --- */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text details content */}
          <div className="lg:col-span-6 px-4 md:pl-8 lg:pl-16 xl:pl-24 space-y-6 max-w-xl lg:max-w-none mx-auto lg:mx-0">
            <h1 className="text-4xl lg:text-5xl font-semibold tracking-wider font-sans">Our Story</h1>
            <p className="text-sm leading-relaxed text-black">
              Tigule Limodzi was created from a simple belief: people should not have to pay more simply because they are buying alone. Every day, families, students, businesses, churches, and communities purchase the same products, yet miss out on the savings that come with buying in bulk. By bringing people together around shared needs, Tigule Limodzi unlocks better prices, greater value, and stronger purchasing power for everyone. More than just a shopping platform, it is a community-driven movement built to help people save money, support local suppliers, and make quality products more accessible. At its heart, Tigule Limodzi is about the power of unity—because when we buy together, we all save together.
            </p>
            <p className="text-sm leading-relaxed text-black">
              Tigule Limodzi brings together a wide and growing range of everyday essentials, from groceries and household goods to electronics, school supplies, fashion, and farming inputs, all in one simple place. As more students, families, businesses, and communities join the platform every day, the network continues to grow, making it easier to unlock better deals and shared savings across different needs. <span className="font-bold">Buy more together, save more together with Tigule Limodzi.</span>
            </p>
          </div>

          {/* Visual Hero Block (Bleeds to the right edges as per the mockup layout) */}
          <div className="lg:col-span-6 w-full h-[400px] bg-pink-500 relative flex items-center justify-center lg:rounded-l-md overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-600 to-rose-400 opacity-90"></div>
            {/* Graphic Mockup Element for Shopping bags */}
            <div className="z-10 flex flex-col items-center text-white text-center space-y-4 px-6">
              <div className="text-7xl">🛍️✨</div>
              <div className="text-xs font-semibold uppercase tracking-widest bg-black/20 px-3 py-1.5 rounded-full">Rimel Collections</div>
            </div>
          </div>
        </section>

        {/* --- STATS COUNTERS BAR --- */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatBox icon={<Users className="w-6 h-6" />} number="10.5K+" text="Active Members" />
          <StatBox icon={<CheckCircle className="w-6 h-6" />} number="1,200+" text="Completed Group Deals" active />
          <StatBox icon={<DollarSign className="w-6 h-6" />} number="MWK 25M+" text="Saved Together" />
          <StatBox icon={<TrendingUp className="w-6 h-6" />} number="92%" text="Deal Success Rate" />
        </section>

        {/* --- LEADERSHIP / TEAM CAROUSEL --- */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <TeamCard name="Tom Cruise" role="Founder & Chairman" avatar="👤" />
            <TeamCard name="Emma Watson" role="Managing Director" avatar="👩‍💼" />
            <TeamCard name="Will Smith" role="Product Designer" avatar="👨‍💻" />
          </div>
          
          {/* Slider Dots Indicator */}
          <div className="flex justify-center space-x-2.5 pt-4">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] border border-[#16A34A] scale-110 cursor-pointer"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer"></span>
          </div>
        </section>

        {/* --- VALUE PROPOSITION BANNER --- */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6 text-center max-w-5xl mx-auto">
          <div className="flex flex-col items-center space-y-3">
            <Users className="w-12 h-12 text-black" />
            <h3 className="font-bold text-sm uppercase tracking-wider">BUY TOGETHER, SAVE MORE</h3>
            <p className="text-xs text-gray-500">Join group purchases and unlock lower prices through collective buying power.</p>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <Zap className="w-12 h-12 text-black" />
            <h3 className="font-bold text-sm uppercase tracking-wider">FAST GROUP DEALS</h3>
            <p className="text-xs text-gray-500">Deals are formed and completed quickly once enough members join a purchase group.</p>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <ShieldCheck className="w-12 h-12 text-black" />
            <h3 className="font-bold text-sm uppercase tracking-wider">SECURE & PROTECTED PAYMENTS</h3>
            <p className="text-xs text-gray-500">Your money is safely held and only committed when a group deal is successfully completed.</p>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <DollarSign className="w-12 h-12 text-black" />
            <h3 className="font-bold text-sm uppercase tracking-wider">GUARANTEED VALUE & SAVINGS</h3>
            <p className="text-xs text-gray-500">If a group deal does not reach completion, your contribution remains protected and secure.</p>
          </div>
        </section>

      </main>
    </div>
  );
}

{/* --- CHIPS / CARDS SUBCOMPONENTS --- */}

interface StatBoxProps {
  icon: React.ReactNode;
  number: string;
  text: string;
  active?: boolean;
}

function StatBox({ icon, number, text, active = false }: StatBoxProps) {
  return (
    <div className={`border rounded-sm py-8 px-4 flex flex-col items-center text-center space-y-2.5 cursor-pointer transition-all ${
      active 
        ? "bg-[#16A34A] border-[#16A34A] text-white shadow" 
        : "border-gray-300 hover:border-[#16A34A] hover:bg-gray-50 text-black"
    }`}>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${
        active ? "bg-white/20 border-white/30 text-white" : "bg-black/10 border-black/5 text-black"
      }`}>
        {icon}
      </div>
      <span className="text-2xl font-bold tracking-wide">{number}</span>
      <span className="text-xs font-normal tracking-wide opacity-90 line-clamp-1">{text}</span>
    </div>
  );
}

interface TeamCardProps {
  name: string;
  role: string;
  avatar: string;
}

function TeamCard({ name, role, avatar }: TeamCardProps) {
  return (
    <div className="space-y-4 flex flex-col">
      <div className="bg-gray-100 rounded-sm aspect-[4/5] w-full flex items-center justify-center relative overflow-hidden p-6">
        <span className="text-8xl select-none opacity-40">{avatar}</span>
      </div>
      <div className="space-y-1">
        <h3 className="text-xl font-medium tracking-wide text-black">{name}</h3>
        <p className="text-xs text-gray-500">{role}</p>
        <div className="flex space-x-3 pt-2 text-black opacity-80">
          <FaTwitter className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" />
          <FaInstagram className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" />
          <FaLinkedinIn className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" />
        </div>
      </div>
    </div>
  );
}