
import React from 'react';
import { MOCK_TESTIMONIALS } from '../constants';

const MediaView: React.FC = () => {
  return (
    <div className="space-y-14 animate-in fade-in duration-700">
      <div className="border-b-4 border-blue-900 pb-10 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-blue-900 tracking-tighter uppercase">Communication & Médiathèque</h2>
          <p className="text-slate-500 text-lg font-medium mt-2">Archives audiovisuelles et témoignages de l'impact social.</p>
        </div>
        <button className="bg-red-600 hover:bg-red-700 text-white font-black px-10 py-4 rounded-2xl uppercase text-[10px] tracking-[4px] shadow-xl shadow-red-600/20">
          <i className="fas fa-upload mr-3"></i> Nouvelle Publication
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
        {/* Reports Section */}
        <section className="space-y-8">
          <h3 className="text-2xl font-black text-blue-900 flex items-center uppercase tracking-widest">
            <div className="w-10 h-1 h-2 bg-blue-900 mr-4"></div>
            Archives Vidéos
          </h3>
          <div className="space-y-8">
            {[1, 2].map(i => (
              <div key={i} className="bg-white rounded-[32px] overflow-hidden border-2 border-slate-100 shadow-xl group cursor-pointer hover:border-blue-900/20 transition-all">
                <div className="aspect-video bg-blue-900 relative">
                   <img src={`https://picsum.photos/800/450?random=${i+20}`} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" alt="reportage" />
                   <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-20 h-20 rounded-full bg-yellow-400 text-blue-950 flex items-center justify-center text-2xl shadow-2xl group-hover:scale-110 transition-transform">
                       <i className="fas fa-play ml-1"></i>
                     </div>
                   </div>
                   <div className="absolute top-6 left-6">
                      <span className="bg-red-600 text-white px-3 py-1 text-[9px] font-black rounded uppercase tracking-widest">Archive Officielle</span>
                   </div>
                </div>
                <div className="p-8">
                  <p className="text-[10px] text-blue-600 font-black uppercase mb-2 tracking-[3px]">Success Story • Mai 2024</p>
                  <h4 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">Expansion Industrielle : Les Coopératives du Nord</h4>
                  <p className="text-slate-500 mt-4 leading-relaxed font-medium">Documentaire sur l'intégration des nouvelles technologies dans le secteur rural via nos apprenants.</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="space-y-8">
          <h3 className="text-2xl font-black text-blue-900 flex items-center uppercase tracking-widest">
            <div className="w-10 h-1 h-2 bg-blue-900 mr-4"></div>
            Témoignages
          </h3>
          <div className="grid grid-cols-1 gap-8">
            {MOCK_TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-10 rounded-[32px] border-2 border-slate-50 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full -mr-16 -mt-16 group-hover:bg-yellow-100 transition-colors"></div>
                <i className="fas fa-quote-right absolute top-10 right-10 text-slate-100 text-7xl font-black opacity-40 group-hover:text-yellow-400 group-hover:opacity-20 transition-all"></i>
                <div className="flex items-center space-x-6 mb-8 relative z-10">
                  <div className="w-20 h-20 rounded-2xl bg-slate-100 border-4 border-white shadow-xl overflow-hidden">
                    <img src={t.imageUrl} className="w-full h-full object-cover" alt={t.author} />
                  </div>
                  <div>
                    <h5 className="text-xl font-black text-slate-900 uppercase tracking-tight">{t.author}</h5>
                    <p className="text-[10px] text-blue-900 font-black bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest inline-block mt-2 border border-blue-100">{t.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 text-lg italic leading-relaxed font-medium relative z-10">"{t.content}"</p>
              </div>
            ))}
            <div className="bg-blue-50 border-4 border-dashed border-blue-200 rounded-[32px] p-12 flex flex-col items-center justify-center text-blue-900/40 hover:text-blue-900 hover:border-blue-900 transition-all cursor-pointer group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md mb-4 group-hover:bg-yellow-400 transition-colors">
                <i className="fas fa-plus text-2xl"></i>
              </div>
              <span className="text-xs font-black uppercase tracking-[4px]">Verser un Témoignage</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MediaView;
