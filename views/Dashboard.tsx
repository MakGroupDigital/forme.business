
import React from 'react';
import StatsCard from '../components/StatsCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_LEARNERS } from '../constants';

const data = [
  { name: 'Jan', count: 400 },
  { name: 'Fév', count: 350 },
  { name: 'Mar', count: 580 },
  { name: 'Avr', count: 420 },
  { name: 'Mai', count: 610 },
  { name: 'Juin', count: 890 },
];

const Dashboard: React.FC<{ onSelectLearner: (id: string) => void }> = ({ onSelectLearner }) => {
  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 md:gap-6 border-b-4 border-blue-900 pb-6 md:pb-8">
        <div>
          <div className="flex items-center space-x-2 md:space-x-3 mb-2 flex-wrap gap-2">
            <span className="bg-red-600 text-white px-2 md:px-3 py-1 text-[8px] md:text-[10px] font-black rounded uppercase">Confidentiel</span>
            <span className="text-slate-400 text-[8px] md:text-xs font-bold uppercase tracking-widest">Rapport Q2 2024</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-blue-900 tracking-tighter">Tableau de Pilotage</h2>
          <p className="text-slate-500 text-sm md:text-lg font-medium">Monitoring des flux de formation.</p>
        </div>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
            <button className="bg-white border-2 border-blue-900 text-blue-900 font-black py-2 md:py-3 px-4 md:px-6 rounded-xl hover:bg-blue-50 transition-all text-[8px] md:text-xs uppercase tracking-widest shadow-sm">
                <i className="fas fa-print mr-2"></i> Imprimer
            </button>
            <button className="bg-blue-900 hover:bg-blue-800 text-yellow-400 font-black py-2 md:py-3 px-4 md:px-8 rounded-xl transition-all shadow-xl shadow-blue-900/20 text-[8px] md:text-xs uppercase tracking-widest">
              <i className="fas fa-plus-circle mr-2"></i> Action
            </button>
        </div>
      </div>

      {/* Key Metrics Table */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm mb-8 overflow-x-auto">
        <h3 className="text-lg md:text-xl font-black text-blue-900 mb-6 flex items-center">
          <i className="fas fa-table mr-3 text-yellow-500"></i>
          Indicateurs Clés de Performance
        </h3>
        <table className="w-full text-sm md:text-base">
          <thead>
            <tr className="border-b-2 border-blue-900">
              <th className="text-left py-4 px-4 font-black text-blue-900">Métrique</th>
              <th className="text-center py-4 px-4 font-black text-blue-900">Valeur</th>
              <th className="text-center py-4 px-4 font-black text-blue-900">Tendance</th>
              <th className="text-center py-4 px-4 font-black text-blue-900">Statut</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-200 hover:bg-blue-50/50 transition-all">
              <td className="py-4 px-4 font-bold text-slate-900">Apprenants Inscrits</td>
              <td className="text-center py-4 px-4 text-2xl font-black text-blue-900">1,254</td>
              <td className="text-center py-4 px-4">
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-black">+12%</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
              </td>
            </tr>
            <tr className="border-b border-slate-200 hover:bg-blue-50/50 transition-all">
              <td className="py-4 px-4 font-bold text-slate-900">Entités Coopératives</td>
              <td className="text-center py-4 px-4 text-2xl font-black text-yellow-600">42</td>
              <td className="text-center py-4 px-4">
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-black">+5%</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
              </td>
            </tr>
            <tr className="border-b border-slate-200 hover:bg-blue-50/50 transition-all">
              <td className="py-4 px-4 font-bold text-slate-900">Taux de Réussite</td>
              <td className="text-center py-4 px-4 text-2xl font-black text-emerald-600">82.4%</td>
              <td className="text-center py-4 px-4">
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-black">+3%</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
              </td>
            </tr>
            <tr className="border-b border-slate-200 hover:bg-blue-50/50 transition-all">
              <td className="py-4 px-4 font-bold text-slate-900">Alertes IA</td>
              <td className="text-center py-4 px-4 text-2xl font-black text-red-600">14</td>
              <td className="text-center py-4 px-4">
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-black">-2</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
              </td>
            </tr>
            <tr className="hover:bg-blue-50/50 transition-all">
              <td className="py-4 px-4 font-bold text-slate-900">Formations Actives</td>
              <td className="text-center py-4 px-4 text-2xl font-black text-blue-600">28</td>
              <td className="text-center py-4 px-4">
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-black">+8%</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8 mb-8">
        <StatsCard title="Inscrits Actifs" value="1,254" icon="fa-users" trend="12%" color="blue" />
        <StatsCard title="Entités Coop." value="42" icon="fa-building" trend="5%" color="yellow" />
        <StatsCard title="Taux Réussite" value="82.4%" icon="fa-chart-line" color="emerald" />
        <StatsCard title="Alerte IA" value="14" icon="fa-exclamation-triangle" color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
        <div className="lg:col-span-2 bg-white p-6 md:p-10 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-10 gap-4">
            <h4 className="font-black text-blue-900 uppercase tracking-widest text-sm md:text-base flex items-center">
              <i className="fas fa-chart-area mr-2 md:mr-3 text-yellow-500"></i>
              Évolution des flux
            </h4>
            <div className="bg-slate-50 border p-1 rounded-lg flex gap-1">
               <button className="px-3 md:px-4 py-1 md:py-1.5 text-[8px] md:text-[10px] font-black uppercase tracking-tighter bg-white shadow-sm border rounded-md">2024</button>
               <button className="px-3 md:px-4 py-1 md:py-1.5 text-[8px] md:text-[10px] font-black uppercase tracking-tighter text-slate-400">2023</button>
            </div>
          </div>
          <div className="h-64 md:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e3a8a', border: 'none', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="count" stroke="#1e3a8a" strokeWidth={3} fillOpacity={1} fill="url(#blueGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 md:p-10 rounded-3xl border border-slate-200 shadow-xl flex flex-col">
          <h4 className="font-black text-blue-900 uppercase tracking-widest mb-6 md:mb-8 text-sm md:text-base flex items-center">
            <i className="fas fa-brain mr-2 md:mr-3 text-blue-500"></i>
            Évaluations IA
          </h4>
          <div className="flex-1 space-y-3 md:space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {MOCK_LEARNERS.map((learner) => (
              <div 
                key={learner.id} 
                onClick={() => onSelectLearner(learner.id)}
                className="group flex items-center space-x-3 md:space-x-4 p-3 md:p-4 rounded-2xl hover:bg-blue-50 cursor-pointer border-2 border-transparent hover:border-blue-900/10 transition-all"
              >
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-xl bg-blue-900 flex items-center justify-center font-black text-yellow-400 text-[10px] md:text-xs shadow-md flex-shrink-0">
                   {learner.firstName[0]}{learner.lastName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm font-black text-slate-900 truncate uppercase">{learner.firstName} {learner.lastName}</p>
                  <p className="text-[8px] md:text-[10px] text-blue-600 font-black truncate tracking-tighter">{learner.testResults.profileMatch}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs md:text-[14px] font-black text-blue-900">
                    {Math.round(learner.testResults.confidenceScore * 100)}%
                  </div>
                  <div className="text-[7px] md:text-[9px] text-slate-400 font-bold">MATCH</div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 md:mt-8 w-full py-3 md:py-4 bg-yellow-400 text-blue-950 text-[8px] md:text-[10px] font-black rounded-xl hover:bg-yellow-500 transition-all uppercase tracking-widest shadow-lg shadow-yellow-400/20">
            Explorer les Datas IA
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
