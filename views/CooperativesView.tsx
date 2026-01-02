
import React from 'react';
import { MOCK_COOPERATIVES } from '../constants';

const CooperativesView: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-8 border-b-4 border-blue-900 pb-10">
        <div>
          <h2 className="text-4xl font-black text-blue-900 tracking-tighter uppercase">Réseau des Coopératives</h2>
          <p className="text-slate-500 text-lg font-medium mt-2">Cartographie et pilotage des structures de production collectives.</p>
        </div>
        <button className="bg-blue-900 hover:bg-blue-800 text-yellow-400 font-black px-10 py-5 rounded-2xl uppercase text-[11px] tracking-[4px] shadow-xl shadow-blue-900/20">
          <i className="fas fa-plus-square mr-3"></i> Enregistrer Coopérative
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {MOCK_COOPERATIVES.map(coop => (
          <div key={coop.id} className="bg-white rounded-[40px] border-2 border-slate-50 shadow-2xl p-8 flex flex-col space-y-8 hover:border-blue-900/20 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-4 h-full bg-blue-900 opacity-5"></div>
            
            <div className="flex justify-between items-start">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center border-2 border-blue-100 text-blue-900 group-hover:bg-yellow-400 group-hover:border-yellow-500 transition-all shadow-inner">
                <i className="fas fa-industry text-2xl"></i>
              </div>
              <div className="flex -space-x-3">
                {coop.members.map((m, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-4 border-white overflow-hidden shadow-lg">
                    <img src={`https://picsum.photos/100/100?random=${m}`} className="w-full h-full object-cover" alt="member" />
                  </div>
                ))}
                {coop.members.length > 3 && (
                  <div className="w-10 h-10 rounded-full bg-blue-900 border-4 border-white flex items-center justify-center text-[10px] text-yellow-400 font-black">
                    +{coop.members.length - 3}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase group-hover:text-blue-900 transition-colors">{coop.name}</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed line-clamp-2">{coop.activityDescription}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {coop.services.map((s, i) => (
                <span key={i} className="text-[9px] font-black bg-slate-50 text-slate-400 px-3 py-1.5 rounded-lg border-2 border-slate-100 uppercase tracking-widest group-hover:border-blue-100 group-hover:text-blue-900 transition-all">
                  {s}
                </span>
              ))}
            </div>

            <div className="pt-8 border-t-2 border-slate-50 flex items-center justify-between mt-auto">
              <div className="flex space-x-5 text-slate-300">
                {coop.website && <a href={coop.website} target="_blank" rel="noreferrer" className="hover:text-blue-900 transition-colors text-lg"><i className="fas fa-globe"></i></a>}
                <a href="#" className="hover:text-blue-600 transition-colors text-lg"><i className="fab fa-linkedin"></i></a>
              </div>
              <button className="bg-slate-50 hover:bg-blue-900 hover:text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[3px] transition-all border border-slate-100 group-hover:border-blue-900 shadow-sm">
                Pilotage <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </button>
            </div>
          </div>
        ))}

        <div className="border-4 border-dashed border-slate-200 rounded-[40px] p-16 flex flex-col items-center justify-center text-slate-400 hover:text-blue-900 hover:border-blue-900 transition-all cursor-pointer group bg-slate-50/50">
           <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl mb-6 group-hover:bg-yellow-400 transition-colors">
              <i className="fas fa-plus text-3xl"></i>
           </div>
           <span className="font-black uppercase tracking-[4px] text-xs">Initier Nouveau Projet</span>
        </div>
      </div>
    </div>
  );
};

export default CooperativesView;
