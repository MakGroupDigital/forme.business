import React, { useState } from 'react';

interface Formateur {
  id: number;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  specialization: string;
  courses: number;
  students: number;
  rating: number;
  status: string;
}

const FormateursView: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [selectedFormateur, setSelectedFormateur] = useState<Formateur | null>(null);

  const formateurs = [
    {
      id: 1,
      name: 'Mamadou Sow',
      email: 'mamadou.sow@example.com',
      phone: '+221 77 111 22 33',
      joinDate: '2023-09-01',
      specialization: 'Web Development',
      courses: 4,
      students: 156,
      rating: 4.8,
      status: 'Actif',
    },
    {
      id: 2,
      name: 'Aïssatou Ndiaye',
      email: 'aissatou.ndiaye@example.com',
      phone: '+221 77 222 33 44',
      joinDate: '2023-10-15',
      specialization: 'Data Science',
      courses: 3,
      students: 98,
      rating: 4.6,
      status: 'Actif',
    },
    {
      id: 3,
      name: 'Ousmane Ba',
      email: 'ousmane.ba@example.com',
      phone: '+221 77 333 44 55',
      joinDate: '2023-08-20',
      specialization: 'Mobile Development',
      courses: 2,
      students: 72,
      rating: 4.7,
      status: 'Actif',
    },
    {
      id: 4,
      name: 'Fatou Diallo',
      email: 'fatou.diallo@example.com',
      phone: '+221 77 444 55 66',
      joinDate: '2023-11-05',
      specialization: 'Cloud Infrastructure',
      courses: 2,
      students: 85,
      rating: 4.5,
      status: 'Actif',
    },
    {
      id: 5,
      name: 'Mariam Sall',
      email: 'mariam.sall@example.com',
      phone: '+221 77 555 66 77',
      joinDate: '2023-07-10',
      specialization: 'UI/UX Design',
      courses: 3,
      students: 64,
      rating: 4.9,
      status: 'Actif',
    },
    {
      id: 6,
      name: 'Cheikh Diop',
      email: 'cheikh.diop@example.com',
      phone: '+221 77 666 77 88',
      joinDate: '2024-01-01',
      specialization: 'DevOps',
      courses: 1,
      students: 28,
      rating: 4.4,
      status: 'Nouveau',
    },
  ];

  const filteredFormateurs = filter === 'all' ? formateurs : formateurs.filter(f => f.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Actif':
        return 'bg-emerald-100 text-emerald-700';
      case 'Nouveau':
        return 'bg-blue-100 text-blue-700';
      case 'Inactif':
        return 'bg-slate-100 text-slate-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.7) return 'text-emerald-600';
    if (rating >= 4.5) return 'text-blue-600';
    return 'text-yellow-600';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Modal Profil Formateur */}
      {selectedFormateur && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedFormateur(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-blue-900 rounded-t-2xl">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-yellow-400 flex items-center justify-center text-blue-900 font-black text-xl">
                  {selectedFormateur.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">{selectedFormateur.name}</h3>
                  <p className="text-blue-200 text-sm">{selectedFormateur.specialization}</p>
                </div>
              </div>
              <button onClick={() => setSelectedFormateur(null)} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all">
                <i className="fas fa-times text-white"></i>
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Contact Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1"><i className="fas fa-envelope mr-2 text-blue-600"></i>Email</p>
                  <p className="font-bold text-slate-900">{selectedFormateur.email}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1"><i className="fas fa-phone mr-2 text-blue-600"></i>Téléphone</p>
                  <p className="font-bold text-slate-900">{selectedFormateur.phone}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                  <p className="text-3xl font-black text-blue-900">{selectedFormateur.courses}</p>
                  <p className="text-xs text-blue-600 font-bold uppercase tracking-widest">Formations</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-xl text-center border border-emerald-100">
                  <p className="text-3xl font-black text-emerald-600">{selectedFormateur.students}</p>
                  <p className="text-xs text-emerald-600 font-bold uppercase tracking-widest">Apprenants</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-xl text-center border border-yellow-100">
                  <p className="text-3xl font-black text-yellow-600">{selectedFormateur.rating}</p>
                  <p className="text-xs text-yellow-600 font-bold uppercase tracking-widest">Note</p>
                </div>
              </div>

              {/* Rating Stars */}
              <div className="bg-slate-50 p-4 rounded-xl">
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-3">Évaluation globale</p>
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-500 text-xl">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star ${i < Math.floor(selectedFormateur.rating) ? '' : 'opacity-30'}`}></i>
                    ))}
                  </div>
                  <span className={`text-2xl font-black ${getRatingColor(selectedFormateur.rating)}`}>{selectedFormateur.rating}/5</span>
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Date d'adhésion</p>
                  <p className="font-black text-slate-900">{new Date(selectedFormateur.joinDate).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Statut</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-black uppercase ${getStatusColor(selectedFormateur.status)}`}>{selectedFormateur.status}</span>
                </div>
              </div>

              {/* Formations List */}
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-3">Formations dispensées</p>
                <div className="space-y-2">
                  {['Formation React Avancé', 'Introduction au JavaScript', 'Node.js Backend'].slice(0, selectedFormateur.courses).map((course, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <span className="font-bold text-slate-700">{course}</span>
                      <span className="text-xs text-blue-600 font-bold">En cours</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-slate-200">
                <button className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-black py-3 px-4 rounded-lg text-xs uppercase tracking-widest transition-all">
                  <i className="fas fa-envelope mr-2"></i> Contacter
                </button>
                <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 px-4 rounded-lg text-xs uppercase tracking-widest transition-all">
                  <i className="fas fa-calendar mr-2"></i> Planifier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Header */}
      <div className="border-b-4 border-blue-900 pb-8">
        <div className="flex items-center space-x-3 mb-2">
          <span className="bg-emerald-600 text-white px-3 py-1 text-[10px] font-black rounded uppercase">Gestion</span>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Formateurs</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-blue-900 tracking-tighter mb-2">Gestion des Formateurs</h2>
        <p className="text-slate-500 text-lg font-medium">Gérez et suivez tous les formateurs du portail</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Total Formateurs</p>
          <h3 className="text-2xl md:text-3xl font-black text-blue-900">{formateurs.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Actifs</p>
          <h3 className="text-2xl md:text-3xl font-black text-emerald-600">{formateurs.filter(f => f.status === 'Actif').length}</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Total Formations</p>
          <h3 className="text-2xl md:text-3xl font-black text-blue-600">{formateurs.reduce((sum, f) => sum + f.courses, 0)}</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Évaluation Moyenne</p>
          <h3 className="text-2xl md:text-3xl font-black text-yellow-600">4.65</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${
            filter === 'all' ? 'bg-blue-900 text-white' : 'bg-white border-2 border-blue-900 text-blue-900 hover:bg-blue-50'
          }`}
        >
          Tous
        </button>
        <button
          onClick={() => setFilter('Actif')}
          className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${
            filter === 'Actif' ? 'bg-emerald-600 text-white' : 'bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50'
          }`}
        >
          Actifs
        </button>
        <button
          onClick={() => setFilter('Nouveau')}
          className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${
            filter === 'Nouveau' ? 'bg-blue-600 text-white' : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
          }`}
        >
          Nouveaux
        </button>
      </div>

      {/* Formateurs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredFormateurs.map((formateur) => (
          <div key={formateur.id} className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-1">{formateur.name}</h3>
                <p className="text-sm text-slate-600 mb-2">{formateur.specialization}</p>
                <p className="text-xs text-slate-500">{formateur.email}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap ml-4 ${getStatusColor(formateur.status)}`}>
                {formateur.status}
              </span>
            </div>

            {/* Rating */}
            <div className="mb-4 pb-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Évaluation</span>
                <div className="flex items-center space-x-1">
                  <span className={`text-lg font-black ${getRatingColor(formateur.rating)}`}>{formateur.rating}</span>
                  <span className="text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star text-xs ${i < Math.floor(formateur.rating) ? '' : 'opacity-30'}`}></i>
                    ))}
                  </span>
                </div>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Formations</p>
                <p className="text-lg font-black text-slate-900">{formateur.courses}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Apprenants</p>
                <p className="text-lg font-black text-slate-900">{formateur.students}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Adhésion</p>
                <p className="text-sm font-black text-slate-900">{formateur.joinDate}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Téléphone</p>
                <p className="text-sm font-black text-slate-900">{formateur.phone}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button onClick={() => setSelectedFormateur(formateur)} className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-black py-2 px-4 rounded-lg text-xs uppercase tracking-widest transition-all">
                <i className="fas fa-eye mr-2"></i> Profil
              </button>
              <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 font-black py-2 px-4 rounded-lg text-xs uppercase tracking-widest transition-all">
                <i className="fas fa-edit mr-2"></i> Éditer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormateursView;
