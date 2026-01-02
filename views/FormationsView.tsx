import React, { useState } from 'react';
import { TRAINING_TRACKS } from '../constants';

interface Formation {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: string;
  students: number;
  status: string;
  startDate: string;
  trainer: string;
  progress: number;
}

interface FormationsViewProps {
  onViewApprenants?: (formationTitle: string) => void;
}

const FormationsView: React.FC<FormationsViewProps> = ({ onViewApprenants }) => {
  const [filter, setFilter] = useState('all');
  const [activeTab, setActiveTab] = useState<'formations' | 'filieres'>('formations');
  const [selectedFormation, setSelectedFormation] = useState<Formation | null>(null);

  const formations = [
    {
      id: 1,
      title: 'Développement Web Full Stack',
      description: 'Maîtrisez HTML, CSS, JavaScript, React et Node.js',
      duration: '12 semaines',
      level: 'Intermédiaire',
      students: 45,
      status: 'En cours',
      startDate: '2024-01-08',
      trainer: 'Mamadou Sow',
      progress: 65,
    },
    {
      id: 2,
      title: 'Data Science & Machine Learning',
      description: 'Analyse de données et algorithmes de ML avec Python',
      duration: '16 semaines',
      level: 'Avancé',
      students: 38,
      status: 'En cours',
      startDate: '2024-01-15',
      trainer: 'Aïssatou Ndiaye',
      progress: 45,
    },
    {
      id: 3,
      title: 'Mobile Development Flutter',
      description: 'Créez des applications mobiles cross-platform',
      duration: '10 semaines',
      level: 'Intermédiaire',
      students: 32,
      status: 'Planifié',
      startDate: '2024-02-01',
      trainer: 'Ousmane Ba',
      progress: 0,
    },
    {
      id: 4,
      title: 'Cloud Infrastructure AWS',
      description: 'Déploiement et gestion d\'infrastructure cloud',
      duration: '8 semaines',
      level: 'Avancé',
      students: 41,
      status: 'En cours',
      startDate: '2024-01-10',
      trainer: 'Fatou Diallo',
      progress: 55,
    },
    {
      id: 5,
      title: 'UI/UX Design Fundamentals',
      description: 'Principes de design et outils de prototypage',
      duration: '6 semaines',
      level: 'Débutant',
      students: 28,
      status: 'Terminé',
      startDate: '2023-12-01',
      trainer: 'Mariam Sall',
      progress: 100,
    },
  ];

  const filteredFormations = filter === 'all' ? formations : formations.filter(f => f.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En cours': return 'bg-blue-100 text-blue-700';
      case 'Planifié': return 'bg-yellow-100 text-yellow-700';
      case 'Terminé': return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Débutant': return 'text-emerald-600';
      case 'Intermédiaire': return 'text-blue-600';
      case 'Avancé': return 'text-red-600';
      default: return 'text-slate-600';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Modal Détails */}
      {selectedFormation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedFormation(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900">{selectedFormation.title}</h3>
              <button onClick={() => setSelectedFormation(null)} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-all">
                <i className="fas fa-times text-slate-600"></i>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2">Description</p>
                <p className="text-slate-700">{selectedFormation.description}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Statut</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-black uppercase ${getStatusColor(selectedFormation.status)}`}>{selectedFormation.status}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Niveau</p>
                  <p className={`font-black ${getLevelColor(selectedFormation.level)}`}>{selectedFormation.level}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Durée</p>
                  <p className="font-black text-slate-900">{selectedFormation.duration}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Date de début</p>
                  <p className="font-black text-slate-900">{new Date(selectedFormation.startDate).toLocaleDateString('fr-FR')}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Formateur</p>
                  <p className="font-black text-slate-900">{selectedFormation.trainer}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Apprenants inscrits</p>
                  <p className="font-black text-blue-600">{selectedFormation.students}</p>
                </div>
              </div>

              {selectedFormation.progress > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Progression globale</p>
                    <span className="text-sm font-black text-blue-600">{selectedFormation.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${selectedFormation.progress}%` }}></div>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t border-slate-200">
                <button 
                  onClick={() => {
                    if (onViewApprenants) {
                      onViewApprenants(selectedFormation.title);
                      setSelectedFormation(null);
                    }
                  }}
                  className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-black py-3 px-4 rounded-lg text-xs uppercase tracking-widest transition-all"
                >
                  <i className="fas fa-users mr-2"></i> Voir les apprenants
                </button>
                <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 px-4 rounded-lg text-xs uppercase tracking-widest transition-all">
                  <i className="fas fa-chart-line mr-2"></i> Statistiques
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Header */}
      <div className="border-b-4 border-blue-900 pb-8">
        <div className="flex items-center space-x-3 mb-2">
          <span className="bg-blue-600 text-white px-3 py-1 text-[10px] font-black rounded uppercase">Gestion</span>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Formations & Filières</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-blue-900 tracking-tighter mb-2">Catalogue des Formations</h2>
        <p className="text-slate-500 text-lg font-medium">Gérez et suivez toutes les formations et filières disponibles</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('formations')}
          className={`px-6 py-3 font-black text-sm uppercase tracking-widest transition-all border-b-2 -mb-[2px] ${
            activeTab === 'formations' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <i className="fas fa-book-open mr-2"></i>Formations
        </button>
        <button
          onClick={() => setActiveTab('filieres')}
          className={`px-6 py-3 font-black text-sm uppercase tracking-widest transition-all border-b-2 -mb-[2px] ${
            activeTab === 'filieres' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <i className="fas fa-graduation-cap mr-2"></i>Filières & Programmes
        </button>
      </div>

      {activeTab === 'formations' && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Total Formations</p>
              <h3 className="text-2xl md:text-3xl font-black text-blue-900">{formations.length}</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">En Cours</p>
              <h3 className="text-2xl md:text-3xl font-black text-blue-600">{formations.filter(f => f.status === 'En cours').length}</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Apprenants Total</p>
              <h3 className="text-2xl md:text-3xl font-black text-emerald-600">{formations.reduce((sum, f) => sum + f.students, 0)}</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Formateurs</p>
              <h3 className="text-2xl md:text-3xl font-black text-yellow-600">8</h3>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${filter === 'all' ? 'bg-blue-900 text-white' : 'bg-white border-2 border-blue-900 text-blue-900 hover:bg-blue-50'}`}>Toutes</button>
            <button onClick={() => setFilter('En cours')} className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${filter === 'En cours' ? 'bg-blue-600 text-white' : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'}`}>En Cours</button>
            <button onClick={() => setFilter('Planifié')} className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${filter === 'Planifié' ? 'bg-yellow-500 text-white' : 'bg-white border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-50'}`}>Planifiées</button>
            <button onClick={() => setFilter('Terminé')} className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${filter === 'Terminé' ? 'bg-emerald-600 text-white' : 'bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50'}`}>Terminées</button>
          </div>

          {/* Formations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFormations.map((formation) => (
              <div key={formation.id} className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-black text-slate-900 mb-2">{formation.title}</h3>
                    <p className="text-sm text-slate-600 mb-4">{formation.description}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap ml-4 ${getStatusColor(formation.status)}`}>{formation.status}</span>
                </div>

                {formation.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-600">Progression</span>
                      <span className="text-xs font-black text-blue-600">{formation.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${formation.progress}%` }}></div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-slate-200">
                  <div><p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Durée</p><p className="text-sm font-black text-slate-900">{formation.duration}</p></div>
                  <div><p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Niveau</p><p className={`text-sm font-black ${getLevelColor(formation.level)}`}>{formation.level}</p></div>
                  <div><p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Apprenants</p><p className="text-sm font-black text-slate-900">{formation.students}</p></div>
                  <div><p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Formateur</p><p className="text-sm font-black text-slate-900">{formation.trainer}</p></div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setSelectedFormation(formation)} className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-black py-2 px-4 rounded-lg text-xs uppercase tracking-widest transition-all"><i className="fas fa-eye mr-2"></i> Détails</button>
                  <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 font-black py-2 px-4 rounded-lg text-xs uppercase tracking-widest transition-all"><i className="fas fa-edit mr-2"></i> Éditer</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'filieres' && (
        <div className="space-y-10">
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
                            <i className="far fa-clock mr-1.5 text-blue-500"></i>Volume : {module.duration}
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
      )}
    </div>
  );
};

export default FormationsView;