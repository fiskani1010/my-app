'use client';

import React from 'react';
import { 
  Phone, Mail
} from 'lucide-react';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn
} from 'react-icons/fa';

export default function ContactPage() {
  return (
    <div className="bg-white text-black font-sans min-h-screen">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          
          {/* Breadcrumb */}
          <div className="text-xs text-gray-400 mb-16 flex items-center space-x-2.5">
            <span className="hover:underline cursor-pointer">Home</span>
            <span>/</span>
            <span className="text-black font-medium">Contact</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* --- LEFT CARD: CONTACT INFO --- */}
            <div className="lg:col-span-4 p-8 rounded shadow-sm border border-gray-100 space-y-8">
              
              {/* Call To Us Section */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#16A34A] rounded-full flex items-center justify-center text-white">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h2 className="font-medium text-sm">Call To Us</h2>
                </div>
                <p className="text-xs text-black leading-relaxed">We are available 24/7, 7 days a week.</p>
                <p className="text-xs text-black font-medium">Phone: +8801611112222</p>
              </div>

              <hr className="border-gray-200" />

              {/* Write To Us Section */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#16A34A] rounded-full flex items-center justify-center text-white">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h2 className="font-medium text-sm">Write To US</h2>
                </div>
                <p className="text-xs text-black leading-relaxed">Fill out our form and we will contact you within 24 hours.</p>
                <p className="text-xs text-black">Emails: customer@tigulelimodzi.com</p>
                <p className="text-xs text-black">Emails: support@tigulelimodzi.com</p>
              </div>

            </div>

            {/* --- RIGHT CARD: CONTACT FORM --- */}
            <form className="lg:col-span-8 p-8 rounded shadow-sm border border-gray-100 space-y-6" onSubmit={(e) => e.preventDefault()}>
              
              {/* Responsive Form Fields Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <input 
                    type="text" 
                    required
                    placeholder="Your Name *" 
                    className="w-full bg-gray-100 rounded px-4 py-3 text-xs focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-300 placeholder-gray-400"
                  />
                </div>
                <div className="relative">
                  <input 
                    type="email" 
                    required
                    placeholder="Your Email *" 
                    className="w-full bg-gray-100 rounded px-4 py-3 text-xs focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-300 placeholder-gray-400"
                  />
                </div>
                <div className="relative">
                  <input 
                    type="tel" 
                    required
                    placeholder="Your Phone *" 
                    className="w-full bg-gray-100 rounded px-4 py-3 text-xs focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-300 placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Message Box */}
              <div>
                <textarea 
                  rows={6}
                  placeholder="Your Massage"
                  className="w-full bg-gray-100 rounded px-4 py-4 text-xs focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-300 placeholder-gray-400 resize-none"
                ></textarea>
              </div>

              {/* Submit CTA Right Aligned */}
              <div className="flex justify-end">
                <button 
                  type="submit"
                  className="bg-[#16A34A] hover:bg-[#15803d] text-white px-8 py-3.5 rounded text-xs font-medium tracking-wide transition-colors"
                >
                  Send Message
                </button>
              </div>

            </form>

          </div>

        </main>
    </div>
  );
}
