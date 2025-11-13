'use client';

import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[600px] md:h-[700px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: 'url(https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=1920)',
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-in fade-in zoom-in duration-700">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
          Experience Luxury
          <span className="block text-amber-400 mt-2">Beyond Expectations</span>
        </h1>
        <p className="text-lg md:text-xl mb-8 text-slate-200 max-w-2xl mx-auto">
          Indulge in world-class hospitality, elegant rooms, and unforgettable moments at our exclusive hotel destination
        </p>
        <button className="group bg-amber-600 text-white px-8 py-4 rounded-md hover:bg-amber-700 transition-all duration-300 font-semibold text-lg inline-flex items-center gap-2 shadow-xl hover:shadow-2xl hover:scale-105">
          Explore Our Rooms
          <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}
