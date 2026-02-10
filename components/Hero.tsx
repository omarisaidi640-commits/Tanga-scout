
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Scout Theme */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1510253687831-0f982d7862fc?auto=format&fit=crop&q=80&w=2000"
          alt="Waskauti wakiwa kambini"
          className="w-full h-full object-cover"
        />
        {/* Darker gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-green-900/60 shadow-inner"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="mb-6 flex justify-center">
          <div className="bg-yellow-500 p-2 rounded-full shadow-lg animate-bounce">
            <svg className="w-10 h-10 text-green-900" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
            </svg>
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-2xl leading-tight">
          Waskauti wa Tanga <br/>
          <span className="text-yellow-400">Uzalendo na Huduma</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-stone-100 mb-10 max-w-3xl mx-auto drop-shadow-lg leading-relaxed font-medium">
          "Kuwa Tayari" — Tunawajenga vijana wa Tanga kuwa viongozi wenye maadili, nidhamu, na moyo wa kujitolea kwa jamii yetu na taifa letu.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a href="#about" className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-full text-lg font-bold transition duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-2">
            Fahamu Zaidi
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a href="#join" className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-10 py-4 rounded-full text-lg font-bold transition duration-300 transform hover:scale-105 shadow-2xl inline-block">
            Jiunge Leo
          </a>
        </div>
      </div>
      
      {/* Decorative Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-stone-50" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 0 100%)' }}></div>
    </section>
  );
};

export default Hero;
