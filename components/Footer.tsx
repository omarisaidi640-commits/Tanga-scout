
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4 tracking-wider">TANGA SCOUT</h3>
            <p className="max-w-md text-stone-400">
              Chama cha Waskauti Tanzania, Mkoa wa Tanga. Tunajivunia kutoa mafunzo na malezi kwa vijana wa Kitanzania tangu miaka ya mwanzo ya kuanzishwa skauti nchini.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Viungo Muhimu</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-green-500 transition">Kuhusu Sisi</a></li>
              <li><a href="#activities" className="hover:text-green-500 transition">Shughuli Zetu</a></li>
              <li><a href="#" className="hover:text-green-500 transition">Jinsi ya Kujiunga</a></li>
              <li><a href="#" className="hover:text-green-500 transition">Makao Makuu</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Wasiliana Nasi</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>Mtaa wa Usambara, Tanga</li>
              <li>Simu: +255 700 000 000</li>
              <li>Baruapepe: tangascout@example.com</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Waskauti wa Mkoa wa Tanga. Haki zote zimehifadhiwa.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
