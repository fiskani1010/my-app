
import React from 'react';
import { 
  Heart, ArrowLeft, ArrowRight, 
  Smartphone, Monitor, Watch, Camera, Headphones, Gamepad,
  Truck, ShieldCheck, HeadphonesIcon
} from 'lucide-react';

export default function ECommercePage() {
  return (
    <div className="bg-white text-black font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* --- HERO SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8 pb-16">
          {/* Sidebar Categories */}
          <aside className="hidden lg:block border-r border-gray-200 pr-8 space-y-3 text-sm font-medium text-gray-700">
            <div className="flex justify-between items-center cursor-pointer hover:text-black">Woman's Fashion <span className="text-xs">❯</span></div>
            <div className="flex justify-between items-center cursor-pointer hover:text-black">Men's Fashion <span className="text-xs">❯</span></div>
            <div className="cursor-pointer hover:text-black">Electronics</div>
            <div className="cursor-pointer hover:text-black">Home & Lifestyle</div>
            <div className="cursor-pointer hover:text-black">Medicine</div>
            <div className="cursor-pointer hover:text-black">Sports & Outdoor</div>
            <div className="cursor-pointer hover:text-black">Baby's & Toys</div>
            <div className="cursor-pointer hover:text-black">Groceries & Pets</div>
            <div className="cursor-pointer hover:text-black">Health & Beauty</div>
          </aside>

          {/* Hero Banner */}
          <div className="lg:col-span-3 bg-black text-white p-8 md:p-12 flex flex-col md:flex-row justify-between items-center relative overflow-hidden rounded-sm">
            <div className="space-y-4 max-w-sm z-10">
              <div className="flex items-center space-x-3 text-sm">
                <span className="text-2xl">🍏</span>
                <span>iPhone 14 Series</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight tracking-wide">
                Up to 10% <br /> off Voucher
              </h1>
              <a href="#" className="inline-block font-semibold border-b border-white pb-1 pt-2 hover:text-gray-300">
                Shop Now ➔
              </a>
            </div>
            {/* Mockup Glowing Phone Visual */}
            <div className="mt-8 md:mt-0 relative w-64 h-64 flex items-center justify-center">
              <div className="absolute w-48 h-48 bg-purple-500 rounded-full blur-3xl opacity-40 animate-pulse"></div>
              <div className="w-40 h-56 bg-gradient-to-b from-zinc-800 to-zinc-950 rounded-2xl border border-zinc-700 p-2 shadow-2xl flex flex-col justify-between">
                <div className="w-12 h-1 bg-black mx-auto rounded-full"></div>
                <div className="w-full h-full bg-gradient-to-tr from-purple-900 to-indigo-950 rounded-lg mt-2 flex items-center justify-center text-[10px] text-purple-300 font-mono">
                  iPhone 14 Pro
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTION: FLASH SALES --- */}
        <section className="mb-16">
          <div className="flex items-center space-x-2 text-[#16A34A] font-bold text-sm mb-4">
            <div className="w-4 h-8 bg-[#16A34A] rounded-sm"></div>
            <span>Today's</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              <h2 className="text-2xl font-bold tracking-wider">Flash Sales</h2>
              {/* Countdown */}
              <div className="flex items-center space-x-4 font-bold text-center">
                <div><p className="text-2xl">03</p><span className="text-[10px] text-gray-500 font-normal">Days</span></div>
                <span className="text-red-500 text-xl -mt-4">:</span>
                <div><p className="text-2xl">23</p><span className="text-[10px] text-gray-500 font-normal">Hours</span></div>
                <span className="text-red-500 text-xl -mt-4">:</span>
                <div><p className="text-2xl">19</p><span className="text-[10px] text-gray-500 font-normal">Mins</span></div>
                <span className="text-red-500 text-xl -mt-4">:</span>
                <div><p className="text-2xl">56</p><span className="text-[10px] text-gray-500 font-normal">Secs</span></div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><ArrowLeft className="w-4 h-4" /></button>
              <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><ArrowRight className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <ProductCard tag="-40%" title="HAVIT HV-G92 Gamepad" price="$120" originalPrice="$160" rating="88" icon="🎮" />
            <ProductCard tag="-35%" title="AK-900 Wired Keyboard" price="$960" originalPrice="$1160" rating="75" icon="⌨️" />
            <ProductCard tag="-30%" title="IPS LCD Gaming Monitor" price="$370" originalPrice="$400" rating="99" icon="🖥️" />
            <ProductCard tag="-25%" title="S-Series Comfort Chair" price="$375" originalPrice="$400" rating="99" icon="🪑" />
          </div>
          <div className="text-center mt-10">
            <button className="bg-[#16A34A] hover:bg-[#15803d] text-white px-8 py-3 rounded text-sm font-medium transition">View All Products</button>
          </div>
        </section>

        <hr className="border-gray-200 mb-16" />

        {/* --- SECTION: BROWSE BY CATEGORY --- */}
        <section className="mb-16">
          <div className="flex items-center space-x-2 text-[#16A34A] font-bold text-sm mb-4">
            <div className="w-4 h-8 bg-[#16A34A] rounded-sm"></div>
            <span>Categories</span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-wider">Browse By Category</h2>
            <div className="flex space-x-2">
              <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><ArrowLeft className="w-4 h-4" /></button>
              <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><ArrowRight className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            <CategoryBox icon={<Smartphone className="w-8 h-8" />} label="Phones" />
            <CategoryBox icon={<Monitor className="w-8 h-8" />} label="Computers" />
            <CategoryBox icon={<Watch className="w-8 h-8" />} label="SmartWatch" />
            <CategoryBox icon={<Camera className="w-8 h-8" />} label="Camera" active />
            <CategoryBox icon={<Headphones className="w-8 h-8" />} label="Headphones" />
            <CategoryBox icon={<Gamepad className="w-8 h-8" />} label="Gaming" />
          </div>
        </section>

        <hr className="border-gray-200 mb-16" />

        {/* --- SECTION: BEST SELLING --- */}
        <section className="mb-16">
          <div className="flex items-center space-x-2 text-[#16A34A] font-bold text-sm mb-4">
            <div className="w-4 h-8 bg-[#16A34A] rounded-sm"></div>
            <span>This Month</span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-wider">Best Selling Products</h2>
            <button className="bg-[#16A34A] hover:bg-[#15803d] text-white px-6 py-2.5 rounded text-sm font-medium transition">View All</button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <ProductCard title="The North Coat" price="$260" originalPrice="$360" rating="65" icon="🧥" />
            <ProductCard title="Gucci Savoy Duffel Bag" price="$960" originalPrice="$1160" rating="65" icon="👜" />
            <ProductCard title="RGB Liquid CPU Cooler" price="$160" originalPrice="$170" rating="65" icon="📟" />
            <ProductCard title="Small Bookshelf" price="$360" rating="65" icon="🗄️" />
          </div>
        </section>

        {/* --- PROMO BANNER: MUSIC EXPERIENCE --- */}
        <section className="bg-black text-white p-8 md:p-12 rounded-sm mb-16 flex flex-col md:flex-row justify-between items-center">
          <div className="space-y-6 max-w-md">
            <span className="text-green-400 font-bold text-sm">Categories</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-wide leading-tight">
              Enhance Your <br /> Music Experience
            </h2>
            {/* Promo Circles */}
            <div className="flex space-x-4">
              <div className="w-12 h-12 bg-white text-black rounded-full flex flex-col items-center justify-center font-bold text-xs"><span>23</span><span className="text-[8px] text-gray-500 -mt-1">Hours</span></div>
              <div className="w-12 h-12 bg-white text-black rounded-full flex flex-col items-center justify-center font-bold text-xs"><span>05</span><span className="text-[8px] text-gray-500 -mt-1">Days</span></div>
              <div className="w-12 h-12 bg-white text-black rounded-full flex flex-col items-center justify-center font-bold text-xs"><span>59</span><span className="text-[8px] text-gray-500 -mt-1">Mins</span></div>
              <div className="w-12 h-12 bg-white text-black rounded-full flex flex-col items-center justify-center font-bold text-xs"><span>35</span><span className="text-[8px] text-gray-500 -mt-1">Secs</span></div>
            </div>
            <button className="bg-[#16A34A] hover:bg-[#15803d] text-white px-8 py-3 rounded text-sm font-semibold tracking-wide transition">
              Buy Now!
            </button>
          </div>
          {/* Audio Boombox Visual */}
          <div className="mt-8 md:mt-0 relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            <div className="absolute w-60 h-60 bg-gray-600 rounded-full blur-3xl opacity-20"></div>
            <div className="w-full h-44 bg-zinc-800 rounded-3xl border-4 border-zinc-700 shadow-2xl relative flex items-center justify-around px-4">
              <div className="w-16 h-16 rounded-full border-4 border-zinc-600 bg-black flex items-center justify-center"><div className="w-6 h-6 bg-zinc-700 rounded-full"></div></div>
              <div className="w-10 h-4 bg-zinc-900 rounded-sm absolute top-4"></div>
              <div className="w-16 h-16 rounded-full border-4 border-zinc-600 bg-black flex items-center justify-center"><div className="w-6 h-6 bg-zinc-700 rounded-full"></div></div>
            </div>
          </div>
        </section>

        {/* --- SECTION: EXPLORE OUR PRODUCTS --- */}
        <section className="mb-16">
          <div className="flex items-center space-x-2 text-[#16A34A] font-bold text-sm mb-4">
            <div className="w-4 h-8 bg-[#16A34A] rounded-sm"></div>
            <span>Our Products</span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-wider">Explore Our Products</h2>
            <div className="flex space-x-2">
              <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><ArrowLeft className="w-4 h-4" /></button>
              <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><ArrowRight className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 row-gap-8">
            <ProductCard title="Breed Dry Dog Food" price="$100" rating="35" icon="🐶" />
            <ProductCard title="CANON EOS DSLR Camera" price="$360" rating="95" icon="📷" />
            <ProductCard title="ASUS FHD Gaming Laptop" price="$700" rating="325" icon="💻" />
            <ProductCard title="Curology Product Set" price="$500" rating="145" icon="🧴" />
            
            <ProductCard tag="NEW" tagColor="bg-green-500" title="Kids Electric Car" price="$960" rating="65" icon="🚗" />
            <ProductCard title="Jr. Zoom Soccer Cleats" price="$1160" rating="35" icon="👟" />
            <ProductCard tag="NEW" tagColor="bg-green-500" title="GP11 Trendy Gamepad" price="$660" rating="55" icon="🎮" />
            <ProductCard title="Quilted Satin Jacket" price="$660" rating="55" icon="🧥" />
          </div>

          <div className="text-center mt-10">
            <button className="bg-[#16A34A] hover:bg-[#15803d] text-white px-8 py-3 rounded text-sm font-medium transition">View All Products</button>
          </div>
        </section>

        {/* --- SECTION: NEW ARRIVAL --- */}
        <section className="mb-16">
          <div className="flex items-center space-x-2 text-[#16A34A] font-bold text-sm mb-4">
            <div className="w-4 h-8 bg-[#16A34A] rounded-sm"></div>
            <span>Featured</span>
          </div>
          <h2 className="text-2xl font-bold tracking-wider mb-6">New Arrival</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* PlayStation 5 Panel */}
            <div className="md:col-span-2 bg-black text-white p-8 rounded-sm relative min-h-[400px] flex flex-col justify-end overflow-hidden">
              <div className="absolute top-12 right-12 text-8xl opacity-20">🎮</div>
              <div className="z-10 space-y-2 max-w-xs">
                <h3 className="text-xl font-bold">PlayStation 5</h3>
                <p className="text-xs text-gray-300">Black and White version of the PS5 coming out on sale.</p>
                <a href="#" className="inline-block text-sm font-medium border-b border-gray-400 pb-0.5 hover:text-white">Shop Now</a>
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col gap-6">
              {/* Women's Collections Panel */}
              <div className="bg-neutral-900 text-white p-6 rounded-sm relative min-h-[190px] flex flex-col justify-end overflow-hidden">
                <div className="absolute top-4 right-8 text-7xl opacity-20">👗</div>
                <div className="z-10 space-y-1 max-w-xs">
                  <h3 className="text-lg font-bold">Women's Collections</h3>
                  <p className="text-xs text-gray-300">Featured woman collections that give you another vibe.</p>
                  <a href="#" className="inline-block text-xs font-medium border-b border-gray-400 pb-0.5 hover:text-white">Shop Now</a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Speakers Panel */}
                <div className="bg-neutral-900 text-white p-4 rounded-sm relative min-h-[185px] flex flex-col justify-end overflow-hidden">
                  <div className="absolute top-4 right-4 text-5xl opacity-20">🔊</div>
                  <div className="z-10 space-y-1">
                    <h3 className="text-sm font-bold">Speakers</h3>
                    <p className="text-[10px] text-gray-400">Amazon wireless speakers</p>
                    <a href="#" className="inline-block text-[11px] font-medium border-b border-gray-400 pb-0.5">Shop Now</a>
                  </div>
                </div>
                {/* Perfume Panel */}
                <div className="bg-neutral-900 text-white p-4 rounded-sm relative min-h-[185px] flex flex-col justify-end overflow-hidden">
                  <div className="absolute top-4 right-4 text-5xl opacity-20">🧪</div>
                  <div className="z-10 space-y-1">
                    <h3 className="text-sm font-bold">Perfume</h3>
                    <p className="text-[10px] text-gray-400">GUCCI INTENSE OUD EDP</p>
                    <a href="#" className="inline-block text-[11px] font-medium border-b border-gray-400 pb-0.5">Shop Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- SERVICE VALUES BAR --- */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 text-center max-w-5xl mx-auto mb-16">
          <div className="flex flex-col items-center space-y-3">
            <div className="w-14 h-14 bg-gray-200 border-4 border-gray-400 rounded-full flex items-center justify-center">
              <Truck className="w-6 h-6 text-black" />
            </div>
            <h3 className="font-bold text-sm uppercase tracking-wider">Free and Fast Delivery</h3>
            <p className="text-xs text-gray-500">Free delivery when you buy multiple products</p>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <div className="w-14 h-14 bg-gray-200 border-4 border-gray-400 rounded-full flex items-center justify-center">
              <HeadphonesIcon className="w-6 h-6 text-black" />
            </div>
            <h3 className="font-bold text-sm uppercase tracking-wider">24/7 Customer Service</h3>
            <p className="text-xs text-gray-500">Friendly 24/7 customer support</p>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <div className="w-14 h-14 bg-gray-200 border-4 border-gray-400 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-black" />
            </div>
            <h3 className="font-bold text-sm uppercase tracking-wider">Money Back Guarantee</h3>
            <p className="text-xs text-gray-500">when a deal fails</p>
          </div>
        </section>

      </div>
    </div>
  );
}

{/* --- INNER REUSABLE UI COMPONENTS --- */}

interface ProductCardProps {
  tag?: string;
  tagColor?: string;
  title: string;
  price: string;
  originalPrice?: string;
  rating: string;
  icon: string;
}

function ProductCard({ tag, tagColor = "bg-[#16A34A]", title, price, originalPrice, rating, icon }: ProductCardProps) {
  return (
    <div className="group relative space-y-2 cursor-pointer">
      {/* Product Image Window */}
      <div className="bg-gray-100 rounded-sm aspect-square w-full flex items-center justify-center relative p-6 transition-all group-hover:bg-gray-200">
        {tag && (
          <span className={`absolute top-3 left-3 text-white text-[10px] font-semibold px-2 py-1 rounded-sm ${tagColor}`}>
            {tag}
          </span>
        )}
        <div className="absolute top-3 right-3 flex flex-col space-y-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="bg-white p-1.5 rounded-full shadow-sm hover:scale-105"><Heart className="w-3.5 h-3.5" /></button>
        </div>
        <div className="text-6xl select-none transform transition-transform group-hover:scale-110">{icon}</div>
        
        {/* Hover Add-To-Cart bar */}
        <button className="absolute bottom-0 left-0 w-full bg-black text-white text-xs py-2 font-medium text-center opacity-0 group-hover:opacity-100 transition-opacity rounded-b-sm">
          Add To Cart
        </button>
      </div>

      {/* Product Metas */}
        <h4 className="font-bold text-sm tracking-wide line-clamp-1 group-hover:text-[#16A34A]">{title}</h4>
      <div className="flex items-center space-x-2 text-xs">
        <span className="text-[#16A34A] font-semibold">{price}</span>
        {originalPrice && <span className="text-gray-400 line-through">{originalPrice}</span>}
      </div>
      <div className="flex items-center space-x-1 text-xs text-yellow-500">
        <span>★★★★★</span>
        <span className="text-gray-400 ml-1">({rating})</span>
      </div>
    </div>
  );
}

interface CategoryBoxProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

function CategoryBox({ icon, label, active = false }: CategoryBoxProps) {
  return (
    <div className={`border rounded-sm py-6 flex flex-col items-center justify-center space-y-3 cursor-pointer transition-all ${
      active 
        ? "bg-[#16A34A] border-[#16A34A] text-white shadow-md" 
        : "border-gray-200 hover:border-[#16A34A] hover:text-[#16A34A]"
    }`}>
      {icon}
      <span className="text-xs font-medium tracking-wide">{label}</span>
    </div>
  );
}

