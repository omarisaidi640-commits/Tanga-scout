
import React from 'react';
import { Activity } from '../types';

const activities: Activity[] = [
  {
    id: 1,
    title: "Kuvinjari Amboni",
    description: "Mafunzo ya ujasiri na historia kupitia mapango maarufu ya Amboni Tanga.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    title: "Uhifadhi wa Mazingira",
    description: "Kusafisha fukwe za Pangani na kupanda miti kuhifadhi ikolojia ya pwani.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    title: "Kambi ya Mafunzo",
    description: "Mafunzo ya kila mwaka ya stadi za maisha (Camping skills) na ufundi wa kamba.",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    title: "Uongozi wa Rovers",
    description: "Kuwaandaa skauti wakubwa kwa ajili ya majukumu ya kitaifa na kimataifa.",
    image: "https://images.unsplash.com/photo-1526666923127-b2970f64b422?auto=format&fit=crop&q=80&w=600"
  }
];

const Activities: React.FC = () => {
  return (
    <section id="activities" className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-green-700 font-bold uppercase tracking-widest text-sm">Tunachofanya</span>
          <h2 className="text-4xl md:text-5xl font-black text-green-900 mt-2">Harakati na Mafunzo</h2>
          <div className="w-24 h-1.5 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-stone-600 max-w-2xl mx-auto text-lg">
            Tunajihusisha na miradi inayojenga afya ya mwili, akili, na mshikamano wa kijamii.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {activities.map((activity) => (
            <div key={activity.id} className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 border border-stone-100">
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={activity.image} 
                  alt={activity.title} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition duration-300"></div>
                <div className="absolute top-4 left-4 bg-yellow-500 text-green-900 text-xs font-black px-3 py-1 rounded-full shadow-lg">
                   ACTIVE
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-black text-green-800 mb-3 group-hover:text-green-600 transition">{activity.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">{activity.description}</p>
                <button className="mt-6 text-green-700 font-bold text-sm flex items-center gap-2 group/btn">
                  Soma Zaidi 
                  <span className="group-hover/btn:translate-x-2 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
