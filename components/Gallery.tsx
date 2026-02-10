
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { src: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=800", title: "Kambi ya Wilaya" },
    { src: "https://images.unsplash.com/photo-1526666923127-b2970f64b422?auto=format&fit=crop&q=80&w=800", title: "Safari za Kichunguzi" },
    { src: "https://images.unsplash.com/photo-1496080174650-637e3f22fa03?auto=format&fit=crop&q=80&w=800", title: "Moto wa Kambi" },
    { src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800", title: "Huduma kwa Jamii" },
    { src: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=800", title: "Mafunzo ya Dira" },
    { src: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800", title: "Urafiki na Mshikamano" },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-yellow-600 font-bold uppercase tracking-widest text-sm mb-2 block">Kumbukumbu Zetu</span>
          <h2 className="text-4xl font-black text-green-900 mb-4 tracking-tight">Matukio ya Kiskauti</h2>
          <p className="text-stone-500 max-w-xl mx-auto">Tazama picha za matukio mbalimbali ya Waskauti wa Tanga katika ujenzi wa taifa, mafunzo ya kambi, na huduma za kijamii.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div key={index} className="group relative overflow-hidden rounded-3xl shadow-lg cursor-pointer aspect-square bg-stone-100">
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-white font-bold text-xl mb-1">{img.title}</h4>
                  <p className="text-yellow-400 text-sm font-medium uppercase tracking-wide">Tanga Scouts</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="border-2 border-green-800 text-green-800 hover:bg-green-800 hover:text-white font-bold px-8 py-3 rounded-full transition duration-300 shadow-sm flex items-center gap-2 mx-auto">
            Tazama Matukio Zaidi
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
