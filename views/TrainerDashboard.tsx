import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const TrainerDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const trainerData = {
    name: 'Mamadou Sow',
    email: 'mamadou.sow@example.com',
    joinDate: '01 Septembre 2023',
    totalStudents: 156,
    activeCourses: 4,
    averageRating: 4.8,
  };

  const courseStats = [
    { name: 'Web Dev', students: 45, completed: 38, inProgress: 7 },
    { name: 'Mobile Dev', students: 32, completed: 28, inProgress: 4 },
    { name: 'Data Science', students: 38, completed: 25, inProgress: 13 },
    { name: 'Cloud AWS', students: 41, completed: 35, inProgress: 6 },
  ];

  const recentAssignments = [
    { id: 1, title: 'Projet React Todo App', course: 'Web Dev', dueDate: '2024-01-20', submissions: 42, pending: 3 },
    { id: 2, title: 'Quiz JavaScript Avancé', course: 'Web Dev', dueDate: '2024-01-18', submissions: 45, pending: 0 },
    { id: 3, title: 'Projet Mobile Flutter', course: 'Mobile Dev', dueDate: '2024-01-25', submissions: 28, pending: 4 },
    { id: 4, title: 'Analyse de Données', course: 'Data Science', dueDate: '2024-01-22', submissions: 35, pending: 3 },
  ];

  const studentPerformance = [
    { name: 'Excellent', count: 89 },
    { name: 'Bon', count: 52 },
    { name: 'Moyen', count: 12 },
    { name: 'À améliorer', count: 3 },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-black text-sm">
              <i className="fas fa-chalkboard-user"></i>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-blue-900">Espace Formateur</h1>
              <p className="text-xs text-slate-500">{trainerData.name}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-black py-2 px-4 rounded-lg text-xs md:text-sm uppercase tracking-widest transition-all"
          >
            <i className="fas fa-sign-out-alt mr-2"></i> Déconnexion
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl p-8 md:p-10 mb-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-black mb-2">Bienvenue, {trainerData.name.split(' ')[0]} ! 📚</h2>
          <p className="text-emerald-100 font-medium">Gérez vos formations et suivez la progression de vos apprenants</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Apprenants</p>
            <h3 className="text-2xl md:text-3xl font-black text-emerald-600">{trainerData.totalStudents}</h3>
            <p className="text-xs text-slate-400 mt-2">Total inscrits</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Formations</p>
            <h3 className="text-2xl md:text-3xl font-black text-blue-900">{trainerData.activeCourses}</h3>
            <p className="text-xs text-slate-400 mt-2">Actives</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Évaluation</p>
            <h3 className="text-2xl md:text-3xl font-black text-yellow-500">{trainerData.averageRating}</h3>
            <p className="text-xs text-slate-400 mt-2">Moyenne</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Depuis</p>
            <h3 className="text-sm md:text-base font-black text-slate-900 truncate">{trainerData.joinDate}</h3>
            <p className="text-xs text-slate-400 mt-2">Date d'adhésion</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Course Statistics */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-blue-900 mb-6 flex items-center">
              <i className="fas fa-chart-bar mr-3 text-emerald-500"></i>
              Statistiques des Formations
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={courseStats}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} fontWeight={700} />
                  <YAxis stroke="#64748b" fontSize={11} fontWeight={700} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e3a8a', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Legend />
                  <Bar dataKey="completed" fill="#10b981" name="Complétés" />
                  <Bar dataKey="inProgress" fill="#3b82f6" name="En cours" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Performance Overview */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-blue-900 mb-6 flex items-center">
              <i className="fas fa-star mr-3 text-yellow-500"></i>
              Performance Apprenants
            </h3>
            <div className="space-y-4">
              {studentPerformance.map((perf) => (
                <div key={perf.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-slate-900">{perf.name}</span>
                    <span className="text-xs font-black text-emerald-600">{perf.count}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-full rounded-full"
                      style={{ width: `${(perf.count / 156) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Assignments */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-black text-blue-900 mb-6 flex items-center">
            <i className="fas fa-tasks mr-3 text-blue-500"></i>
            Devoirs et Évaluations Récents
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="text-left py-3 px-4 font-black text-slate-900">Devoir</th>
                  <th className="text-left py-3 px-4 font-black text-slate-900">Formation</th>
                  <th className="text-left py-3 px-4 font-black text-slate-900">Date Limite</th>
                  <th className="text-center py-3 px-4 font-black text-slate-900">Soumis</th>
                  <th className="text-center py-3 px-4 font-black text-slate-900">En attente</th>
                  <th className="text-center py-3 px-4 font-black text-slate-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentAssignments.map((assignment) => (
                  <tr key={assignment.id} className="border-b border-slate-100 hover:bg-slate-50 transition-all">
                    <td className="py-4 px-4 font-bold text-slate-900">{assignment.title}</td>
                    <td className="py-4 px-4 text-slate-600">{assignment.course}</td>
                    <td className="py-4 px-4 text-slate-600">{assignment.dueDate}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-black">
                        {assignment.submissions}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-black ${
                        assignment.pending > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {assignment.pending}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <button className="text-blue-600 hover:text-blue-800 font-black text-xs uppercase">
                        Voir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Section */}
        <div className="mt-8 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 border border-emerald-200">
          <h3 className="text-lg font-black text-slate-900 mb-4">Actions Rapides</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-white hover:bg-emerald-50 border-2 border-emerald-300 text-emerald-600 font-black py-3 px-6 rounded-xl transition-all text-sm uppercase tracking-widest">
              <i className="fas fa-plus mr-2"></i> Nouvelle Formation
            </button>
            <button className="bg-white hover:bg-emerald-50 border-2 border-emerald-300 text-emerald-600 font-black py-3 px-6 rounded-xl transition-all text-sm uppercase tracking-widest">
              <i className="fas fa-file-upload mr-2"></i> Ajouter Ressource
            </button>
            <button className="bg-white hover:bg-emerald-50 border-2 border-emerald-300 text-emerald-600 font-black py-3 px-6 rounded-xl transition-all text-sm uppercase tracking-widest">
              <i className="fas fa-envelope mr-2"></i> Contacter Apprenants
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TrainerDashboard;
