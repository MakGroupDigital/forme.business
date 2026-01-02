
import React from 'react';
import { TRAINING_TRACKS } from '../constants';

const TrainingView: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="border-b border-slate-200 pb-8">
        <h2 className="text-2xl font-black text-slate-900">Catalogue des Filières</h2>
        <p className="text-slate-500 text-sm">Offre pédagogique et débouchés professionnels certifiés.</p>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {TRAINING_TRACKS.map(track => (
          <div key={track.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row">
            <div className="bg-blue-50/50 p-10 md:w-1/3 border-r border-slate-200">
                <div className="w-14 h-14 bg-blue-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-700/20 mb-6">
                    <i className="fas fa-graduation-cap text-2xl"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{track.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-8">{track.description}</p>
                
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Visée Professionnelle</p>
                    <p className="text-sm font-black text-blue-700">{track.careerPath}</p>
                </div>
            </div>
            
            <div className="p-10 flex-1 bg-white">
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-8 border-b border-slate-100 pb-2">Unités de Formation (UF)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {track.modules.map(module => (
                  <div key={module.id} className="p-5 rounded-xl border border-slate-100 bg-slate-50/30 flex items-center justify-between group hover:border-blue-200 transition-all">
                    <div>
                        <p className="text-sm font-bold text-slate-800">{module.title}</p>
                        <div className="flex items-center text-[10px] text-slate-400 font-bold mt-1 uppercase">
                        <i className="far fa-clock mr-1.5 text-blue-500"></i>
                        Volume : {module.duration}
                        </div>
                    </div>
                    <i className="fas fa-arrow-right text-[10px] text-slate-300 group-hover:text-blue-600 transition-colors"></i>
                  </div>
                ))}
                <button className="border-2 border-dashed border-slate-200 rounded-xl p-5 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all font-bold text-xs uppercase tracking-widest bg-white">
                  <i className="fas fa-plus-circle mr-2"></i> Ajouter un module
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrainingView;
