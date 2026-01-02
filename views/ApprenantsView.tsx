import React, { useState, useEffect } from 'react';
import { MOCK_LEARNERS } from '../constants';

interface ApprenantsViewProps {
  filterByFormation?: string;
  onClearFilter?: () => void;
  onSelectLearner?: (id: string) => void;
}

const ApprenantsView: React.FC<ApprenantsViewProps> = ({ filterByFormation, onClearFilter, onSelectLearner }) => {
  const [filter, setFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState<string | null>(filterByFormation || null);
  const [activeTab, setActiveTab] = useState<'liste' | 'dossiers'>('liste');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (filterByFormation) {
      setCourseFilter(filterByFormation);
    }
  }, [filterByFormation]);

  const apprenants = [
    { id: 1, name: 'Amara Diallo', email: 'amara.diallo@example.com', phone: '+221 77 123 45 67', enrollmentDate: '2024-01-08', currentCourse: 'Web Dev Full Stack', progress: 65, status: 'Actif', score: 85 },
    { id: 2, name: 'Fatou Ndiaye', email: 'fatou.ndiaye@example.com', phone: '+221 77 234 56 78', enrollmentDate: '2024-01-10', currentCourse: 'Data Science', progress: 45, status: 'Actif', score: 78 },
    { id: 3, name: 'Ousmane Ba', email: 'ousmane.ba@example.com', phone: '+221 77 345 67 89', enrollmentDate: '2023-12-15', currentCourse: 'Web Dev Full Stack', progress: 100, status: 'Complété', score: 92 },
    { id: 4, name: 'Mariam Sall', email: 'mariam.sall@example.com', phone: '+221 77 456 78 90', enrollmentDate: '2024-01-12', currentCourse: 'Mobile Flutter', progress: 30, status: 'Actif', score: 72 },
    { id: 5, name: 'Cheikh Diop', email: 'cheikh.diop@example.com', phone: '+221 77 567 89 01', enrollmentDate: '2024-01-05', currentCourse: 'Cloud AWS', progress: 55, status: 'Actif', score: 88 },
    { id: 6, name: 'Aïssatou Gueye', email: 'aissatou.gueye@example.com', phone: '+221 77 678 90 12', enrollmentDate: '2024-01-15', currentCourse: 'Data Science', progress: 20, status: 'Actif', score: 65 },
  ];

  const filteredApprenants = apprenants.filter(a => {
    const statusMatch = filter === 'all' || a.status === filter;
    const courseMatch = !courseFilter || a.currentCourse === courseFilter;
    return statusMatch && courseMatch;
  });

  const filteredLearners = MOCK_LEARNERS.filter(l => 
    `${l.firstName} ${l.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const clearCourseFilter = () => {
    setCourseFilter(null);
    if (onClearFilter) onClearFilter();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Actif': return 'bg-emerald-100 text-emerald-700';
      case 'Complété': return 'bg-blue-100 text-blue-700';
      case 'Suspendu': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600';
    if (score >= 70) return 'text-blue-600';
    return 'text-yellow-600';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="border-b-4 border-blue-900 pb-8">
        <div className="flex items-center space-x-3 mb-2">
          <span className="bg-emerald-600 text-white px-3 py-1 text-[10px] font-black rounded uppercase">Gestion</span>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Apprenants</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-blue-900 tracking-tighter mb-2">Gestion des Apprenants</h2>
        <p className="text-slate-500 text-lg font-medium">Suivez et gérez tous les apprenants du portail</p>
        
        {courseFilter && (
          <div className="mt-4 flex items-center gap-2">
            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
              <i className="fas fa-filter"></i>
              Formation : {courseFilter}
              <button onClick={clearCourseFilter} className="ml-2 hover:text-blue-900"><i className="fas fa-times"></i></button>
            </span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('liste')}
          className={`px-6 py-3 font-black text-sm uppercase tracking-widest transition-all border-b-2 -mb-[2px] ${
            activeTab === 'liste' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <i className="fas fa-users mr-2"></i>Liste des Apprenants
        </button>
        <button
          onClick={() => setActiveTab('dossiers')}
          className={`px-6 py-3 font-black text-sm uppercase tracking-widest transition-all border-b-2 -mb-[2px] ${
            activeTab === 'dossiers' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <i className="fas fa-folder-open mr-2"></i>Dossiers & Parcours IA
        </button>
      </div>

      {activeTab === 'liste' && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Total Apprenants</p>
              <h3 className="text-2xl md:text-3xl font-black text-blue-900">1,254</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Actifs</p>
              <h3 className="text-2xl md:text-3xl font-black text-emerald-600">{apprenants.filter(a => a.status === 'Actif').length}</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Complétés</p>
              <h3 className="text-2xl md:text-3xl font-black text-blue-600">{apprenants.filter(a => a.status === 'Complété').length}</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Score Moyen</p>
              <h3 className="text-2xl md:text-3xl font-black text-yellow-600">80.2</h3>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${filter === 'all' ? 'bg-blue-900 text-white' : 'bg-white border-2 border-blue-900 text-blue-900 hover:bg-blue-50'}`}>Tous</button>
            <button onClick={() => setFilter('Actif')} className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${filter === 'Actif' ? 'bg-emerald-600 text-white' : 'bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50'}`}>Actifs</button>
            <button onClick={() => setFilter('Complété')} className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${filter === 'Complété' ? 'bg-blue-600 text-white' : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'}`}>Complétés</button>
          </div>

          {/* Apprenants Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b-2 border-slate-200">
                    <th className="text-left py-4 px-6 font-black text-slate-900">Apprenant</th>
                    <th className="text-left py-4 px-6 font-black text-slate-900">Formation</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900">Progression</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900">Score</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900">Statut</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApprenants.map((apprenant) => (
                    <tr key={apprenant.id} className="border-b border-slate-100 hover:bg-slate-50 transition-all">
                      <td className="py-4 px-6">
                        <div><p className="font-black text-slate-900">{apprenant.name}</p><p className="text-xs text-slate-500">{apprenant.email}</p></div>
                      </td>
                      <td className="py-4 px-6 text-slate-600 font-medium">{apprenant.currentCourse}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-16 bg-slate-200 rounded-full h-2 overflow-hidden">
                            <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full" style={{ width: `${apprenant.progress}%` }}></div>
                          </div>
                          <span className="text-xs font-black text-blue-600 w-8 text-right">{apprenant.progress}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center"><span className={`text-sm font-black ${getScoreColor(apprenant.score)}`}>{apprenant.score}</span></td>
                      <td className="py-4 px-6 text-center"><span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${getStatusColor(apprenant.status)}`}>{apprenant.status}</span></td>
                      <td className="py-4 px-6 text-center"><button className="text-blue-600 hover:text-blue-800 font-black text-xs uppercase"><i className="fas fa-eye mr-1"></i> Voir</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'dossiers' && (
        <div className="space-y-8">
          {/* Search */}
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-blue-900"></i>
              <input 
                type="text" 
                placeholder="Rechercher un dossier..." 
                className="pl-14 pr-8 py-4 bg-white border-2 border-slate-200 rounded-2xl w-full focus:ring-4 focus:ring-blue-100 focus:border-blue-900 outline-none transition-all text-sm font-bold shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-4 bg-blue-900 text-yellow-400 rounded-2xl shadow-xl hover:bg-blue-800 transition-all">
              <i className="fas fa-sliders-h"></i>
            </button>
          </div>

          {/* Learners Table */}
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
                        onClick={() => onSelectLearner && onSelectLearner(learner.id)}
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
                              <div className="h-full bg-blue-900 rounded-full transition-all duration-1000" style={{ width: `${learner.testResults.confidenceScore * 100}%` }}></div>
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
      )}
    </div>
  );
};

export default ApprenantsView;
