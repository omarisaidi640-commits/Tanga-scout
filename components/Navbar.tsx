
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-800 text-white sticky top-0 z-50 shadow-xl border-b border-green-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="bg-yellow-500 p-1.5 rounded-full shadow-md">
                <svg className="w-8 h-8 text-green-900" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
                </svg>
              </div>
              <span className="text-2xl font-black tracking-tighter italic">TANGA SCOUTS</span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-6">
                <a href="#home" className="px-3 py-2 rounded-md text-sm font-semibold hover:text-yellow-400 transition">Mwanzo</a>
                <a href="#about" className="px-3 py-2 rounded-md text-sm font-semibold hover:text-yellow-400 transition">Kuhusu Sisi</a>
                <a href="#activities" className="px-3 py-2 rounded-md text-sm font-semibold hover:text-yellow-400 transition">Harakati</a>
                <a href="#gallery" className="px-3 py-2 rounded-md text-sm font-semibold hover:text-yellow-400 transition">Picha</a>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <a href="#join" className="bg-yellow-500 hover:bg-yellow-400 text-green-900 px-6 py-2.5 rounded-full font-extrabold shadow-lg transition duration-300 active:scale-95 inline-block">
              JIUNGE NASI
            </a>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-green-100 hover:bg-green-700 focus:outline-none transition"
            >
              <svg className="h-7 w-7" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-green-900 border-t border-green-700 animate-fade-in-down">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-lg font-medium hover:bg-green-800">Mwanzo</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-lg font-medium hover:bg-green-800">Kuhusu Sisi</a>
            <a href="#activities" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-lg font-medium hover:bg-green-800">Harakati</a>
            <a href="#gallery" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-lg font-medium hover:bg-green-800">Picha</a>
            <div className="pt-4">
              <a href="#join" onClick={() => setIsOpen(false)} className="block w-full text-center bg-yellow-500 text-green-900 px-6 py-4 rounded-xl font-black shadow-lg">JIUNGE NASI</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
