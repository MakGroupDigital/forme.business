
import React, { useState } from 'react';
import { MOCK_LEARNERS } from '../constants';

interface LearnersViewProps {
  onSelectLearner: (id: string) => void;
}

const LearnersView: React.FC<LearnersViewProps> = ({ onSelectLearner }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLearners = MOCK_LEARNERS.filter(l => 
    `${l.firstName} ${l.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-8 border-b-4 border-blue-900 pb-10">
        <div>
          <h2 className="text-4xl font-black text-blue-900 tracking-tighter">Répertoire des Apprenants</h2>
          <p className="text-slate-500 text-lg font-medium">Base de données certifiée pour le suivi des parcours professionnels.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-blue-900"></i>
            <input 
              type="text" 
              placeholder="Rechercher un dossier..." 
              className="pl-14 pr-8 py-4 bg-white border-2 border-slate-200 rounded-2xl w-full lg:w-96 focus:ring-4 focus:ring-blue-100 focus:border-blue-900 outline-none transition-all text-sm font-bold shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-4 bg-blue-900 text-yellow-400 rounded-2xl shadow-xl hover:bg-blue-800 transition-all">
            <i className="fas fa-sliders-h"></i>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border-2 border-slate-100 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
            <thead>
                <tr className="bg-blue-900 text-white text-[10px] uppercase tracking-[3px] font-black">
                  <th className="px-10 py-6">Identité & Matricule</th>
                  <th className="px-10 py-6">Filière / Spécialité</th>
                  <th className="px-10 py-6">Recrutement</th>
                  <th className="px-10 py-6">Performance</th>
                  <th className="px-10 py-6">Score IA</th>
                  <th className="px-10 py-6 text-right">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-50">
                {filteredLearners.map(learner => {
                const avg = Object.values(learner.grades).reduce((a, b) => a + b, 0) / Object.values(learner.grades).length;
                return (
                    <tr 
                    key={learner.id} 
                    className="hover:bg-blue-50/50 transition-all group cursor-pointer"
                    onClick={() => onSelectLearner(learner.id)}
                    >
                    <td className="px-10 py-6">
                        <div className="flex items-center space-x-5">
                          <div className="w-14 h-14 rounded-2xl bg-blue-100 border-2 border-blue-200 flex items-center justify-center font-black text-blue-900 text-sm shadow-inner group-hover:bg-yellow-400 group-hover:border-yellow-500 transition-all">
                              {learner.firstName[0]}{learner.lastName[0]}
                          </div>
                          <div>
                              <p className="text-base font-black text-slate-900 uppercase tracking-tight">{learner.firstName} {learner.lastName}</p>
                              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">ID: FE-{learner.id}092</p>
                          </div>
                        </div>
                    </td>
                    <td className="px-10 py-6">
                        <div className="inline-flex items-center px-4 py-1.5 bg-blue-50 text-blue-900 rounded-full font-black border-2 border-blue-100 text-[10px] uppercase tracking-tighter">
                          {learner.currentTrackId === 'track-1' ? 'Ingénierie IA' : 'Gestion Sociale'}
                        </div>
                    </td>
                    <td className="px-10 py-6 text-sm font-bold text-slate-600">
                        {new Date(learner.recruitmentDate).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-10 py-6">
                        <span className={`text-lg font-black ${avg >= 15 ? 'text-blue-900' : 'text-red-600'}`}>
                            {avg.toFixed(1)} <span className="text-[10px] opacity-40">/20</span>
                        </span>
                    </td>
                    <td className="px-10 py-6">
                        <div className="flex flex-col w-32">
                          <div className="flex justify-between text-[10px] font-black text-blue-900 mb-2 uppercase tracking-tighter">
                              <span>Précision</span>
                              <span>{Math.round(learner.testResults.confidenceScore * 100)}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border-2 border-slate-200">
                              <div 
                              className="h-full bg-blue-900 rounded-full transition-all duration-1000" 
                              style={{ width: `${learner.testResults.confidenceScore * 100}%` }}
                              ></div>
                          </div>
                        </div>
                    </td>
                    <td className="px-10 py-6 text-right">
                        <button className="w-10 h-10 rounded-xl bg-white border-2 border-slate-200 text-blue-900 group-hover:bg-blue-900 group-hover:text-yellow-400 group-hover:border-blue-900 transition-all flex items-center justify-center">
                          <i className="fas fa-eye text-sm"></i>
                        </button>
                    </td>
                    </tr>
                );
                })}
            </tbody>
            </table>
        </div>
        {filteredLearners.length === 0 && (
          <div className="p-24 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-slate-100">
              <i className="fas fa-search text-slate-300 text-3xl"></i>
            </div>
            <p className="text-slate-400 font-black uppercase tracking-widest text-sm">Aucun dossier trouvé dans les archives</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearnersView;
