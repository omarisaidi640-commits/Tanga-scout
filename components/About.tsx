
import React, { useState } from 'react';

const About: React.FC = () => {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <button 
              onClick={() => setShowHistory(true)}
              className="group inline-flex items-center gap-2 px-4 py-1.5 bg-green-100 hover:bg-green-200 text-green-800 rounded-full text-sm font-bold mb-6 transition cursor-pointer"
            >
              HISTORIA YETU
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
            <h2 className="text-4xl md:text-5xl font-extrabold text-green-900 mb-8 leading-tight">Waskauti wa Tanga: Zaidi ya Karne ya Uongozi</h2>
            <p className="text-stone-700 mb-6 text-lg leading-relaxed">
              Scouting mkoani Tanga ni kitalu cha viongozi. Tangu kuanzishwa kwake, tumekuwa tukitumia mazingira asilia ya kipekee ya mkoa huu—kuanzia <b>Mapango ya Amboni</b> hadi <b>Milima ya Usambara</b>—kama darasa la wazi la kufundishia stadi za maisha na uzalendo.
            </p>
            <p className="text-stone-700 mb-10 text-lg leading-relaxed">
              Dhamira yetu kuu ni kuwajenga vijana kuwa raia bora wenye uwezo wa kujitegemea na kutatua changamoto za kijamii. Tunafuata misingi ya Ahadi ya Skauti na Sheria kumi zinazosisitiza uaminifu, utiifu, na urafiki.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 bg-stone-50 rounded-2xl border-l-8 border-green-600 shadow-sm hover:shadow-md transition">
                <h3 className="font-black text-green-800 mb-2 uppercase tracking-wider text-sm">Ahadi yetu</h3>
                <p className="text-stone-600 italic leading-snug">"Kwa heshima yangu, niahidi nitafanya bidii kutimiza wajibu wangu kwa Mungu na Taifa langu..."</p>
              </div>
              <div className="p-6 bg-stone-50 rounded-2xl border-l-8 border-yellow-500 shadow-sm hover:shadow-md transition">
                <h3 className="font-black text-yellow-700 mb-2 uppercase tracking-wider text-sm">Kauli Mbiu</h3>
                <p className="text-stone-900 font-bold text-xl">"Kuwa Tayari"</p>
                <p className="text-stone-500 text-sm mt-1">(Be Prepared)</p>
              </div>
            </div>
          </div>
          
          <div className="relative order-1 lg:order-2">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition duration-500">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" 
                alt="Waskauti wakiwa katika mafunzo" 
                className="w-full h-auto"
              />
            </div>
            {/* Background floating card */}
            <div className="absolute -bottom-10 -right-6 md:-right-10 bg-green-800 text-white p-8 rounded-3xl shadow-2xl z-20 hidden sm:block">
              <div className="flex items-center gap-4 mb-2">
                <div className="text-4xl font-black text-yellow-400">100+</div>
                <div className="h-10 w-px bg-green-600"></div>
                <div className="text-sm font-bold uppercase tracking-widest leading-tight">Vikundi vya<br/>Skauti</div>
              </div>
              <p className="text-green-100 text-sm opacity-80">Mkoani Tanga kote.</p>
            </div>
            {/* Artistic dots */}
            <div className="absolute top-10 -left-10 w-32 h-32 opacity-20 pointer-events-none">
              <div className="grid grid-cols-4 gap-4">
                {[...Array(16)].map((_, i) => <div key={i} className="w-2 h-2 bg-green-900 rounded-full"></div>)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HISTORIA MODAL */}
      {showHistory && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col relative overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-green-900 text-white p-6 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                 <div className="bg-yellow-500 p-2 rounded-full">
                    <svg className="w-6 h-6 text-green-900" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" /></svg>
                 </div>
                 <h2 className="text-2xl font-bold font-serif">Historia ya Skauti Duniani</h2>
              </div>
              <button 
                onClick={() => setShowHistory(false)}
                className="p-2 hover:bg-green-800 rounded-full transition"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 overflow-y-auto custom-scrollbar leading-relaxed text-stone-700">
              <div className="prose prose-lg max-w-none prose-green">
                <div className="flex flex-col md:flex-row gap-8 mb-8 items-start">
                    <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/2/23/Robert_Baden-Powell_1909.jpg" 
                        alt="Lord Baden-Powell" 
                        className="w-full md:w-1/3 rounded-2xl shadow-lg object-cover"
                    />
                    <div>
                        <h3 className="text-2xl font-bold text-green-800 mb-4">Mwanzo (1907)</h3>
                        <p className="mb-4">
                            Harakati za Skauti zilianzishwa na <strong>Lord Robert Baden-Powell (B.P)</strong>, Luteni Jenerali wa Jeshi la Uingereza. Baada ya kuona mafanikio ya vijana wadogo katika vita vya Mafeking (Afrika Kusini) ambapo walisaidia kama wapelelezi na watumishi, alipata wazo la kuanzisha harakati za kuwajenga vijana.
                        </p>
                        <p>
                            Mnamo <strong>Agosti 1, 1907</strong>, B.P alifanya kambi ya kwanza ya majaribio katika kisiwa cha <strong>Brownsea</strong> nchini Uingereza na vijana 20. Hii ndiyo inatambulika kama siku ya kuzaliwa kwa Skauti duniani.
                        </p>
                    </div>
                </div>

                <div className="border-l-4 border-yellow-500 pl-6 my-8 bg-yellow-50 p-4 rounded-r-xl">
                    <h4 className="font-bold text-lg text-stone-900 mb-2">Kitabu cha "Scouting for Boys" (1908)</h4>
                    <p>
                        Mwaka 1908, Baden-Powell alichapisha kitabu <em>"Scouting for Boys"</em>. Kitabu hiki kilienea kwa kasi na vijana wengi walianza kuunda vikundi vya skauti wenyewe, na hivyo harakati zikasambaa haraka Uingereza na baadaye duniani kote.
                    </p>
                </div>

                <h3 className="text-2xl font-bold text-green-800 mb-4">Kuenea Duniani na Tanzania</h3>
                <p className="mb-4">
                    Harakati zilienea haraka sana. Chile ilikuwa nchi ya kwanza nje ya Uingereza kuanzisha Skauti. Mwaka 1920, Jambore ya kwanza ya Dunia ilifanyika Olympia, London, na B.P alitangazwa kuwa <em>Chief Scout of the World</em>.
                </p>
                <p className="mb-4">
                    <strong>Nchini Tanzania:</strong> Skauti ilianza visiwani Zanzibar mwaka 1912 na baadaye Tanganyika (Tanga ikiwa mstari wa mbele) mwaka 1929. Tangu wakati huo, Skauti imekuwa nguzo muhimu katika malezi ya vijana, ikisisitiza uzalendo, stadi za maisha, na utayari wa kulitumikia taifa.
                </p>

                <div className="bg-stone-100 p-6 rounded-2xl mt-8">
                    <h4 className="font-bold text-green-900 mb-2 text-center">Misingi Mikuu Mitatu</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm font-semibold">
                        <div className="bg-white p-3 rounded-lg shadow-sm">Wajibu kwa Mungu</div>
                        <div className="bg-white p-3 rounded-lg shadow-sm">Wajibu kwa Taifa/Wengine</div>
                        <div className="bg-white p-3 rounded-lg shadow-sm">Wajibu Kwako Mwenyewe</div>
                    </div>
                </div>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="bg-stone-50 p-4 border-t flex justify-end">
                <button 
                  onClick={() => setShowHistory(false)}
                  className="px-6 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl font-bold transition"
                >
                  Funga
                </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
