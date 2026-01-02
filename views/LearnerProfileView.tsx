
import React from 'react';
import { MOCK_LEARNERS, TRAINING_TRACKS } from '../constants';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface ProfileProps {
  learnerId: string;
  onBack: () => void;
}

const LearnerProfileView: React.FC<ProfileProps> = ({ learnerId, onBack }) => {
  const learner = MOCK_LEARNERS.find(l => l.id === learnerId) || MOCK_LEARNERS[0];
  const track = TRAINING_TRACKS.find(t => t.id === learner.currentTrackId);

  const radarData = [
    { subject: 'Communication', A: learner.testResults.softSkills.communication },
    { subject: 'Adaptabilité', A: learner.testResults.softSkills.adaptability },
    { subject: 'Équipe', A: learner.testResults.softSkills.teamwork },
    { subject: 'Problèmes', A: learner.testResults.softSkills.problemSolving },
    { subject: 'Motivation', A: learner.testResults.softSkills.motivation },
  ];

  const progressData = learner.psychotechnicalProgress.map((p, i) => ({ step: `Mois ${i+1}`, value: p }));

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between border-b border-slate-200 pb-8">
        <div className="flex items-center space-x-6">
            <button onClick={onBack} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-blue-700 hover:border-blue-200 shadow-sm transition-all">
            <i className="fas fa-arrow-left"></i>
            </button>
            <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Dossier Individuel de Suivi</h2>
                <p className="text-slate-500 text-sm">Référence : FE-PROTO-{learner.id}00X</p>
            </div>
        </div>
        <div className="flex space-x-2">
            <span className="bg-blue-700 text-white px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg shadow-blue-700/20">Profil Certifié</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
            <div className="w-32 h-32 rounded-2xl bg-slate-50 mx-auto border-2 border-slate-100 overflow-hidden mb-6 shadow-inner p-1">
              <img src={`https://picsum.photos/200/200?random=${learner.id}`} alt="profile" className="w-full h-full object-cover rounded-xl" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-1">{learner.firstName} {learner.lastName}</h3>
            <p className="text-blue-700 font-bold text-xs uppercase tracking-wider">{track?.title}</p>
            
            <div className="mt-8 space-y-4 text-left">
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Niveau d'études</span>
                <span className="text-xs font-bold text-slate-800">{learner.educationLevel}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Âge / Sexe</span>
                <span className="text-xs font-bold text-slate-800">{learner.age} ans • {learner.gender}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Date de Recrutement</span>
                <span className="text-xs font-bold text-slate-800">{learner.recruitmentDate}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
             <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center">
               <i className="fas fa-pen-fancy text-blue-600 mr-2"></i>
               Notes des Formateurs
             </h4>
             <div className="space-y-4">
               {learner.observations.map((obs, idx) => (
                 <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-600 leading-relaxed font-medium">
                   "{obs}"
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="lg:col-span-3 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[450px]">
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-10 border-b border-slate-100 pb-4">Neuro-Mapping : Soft Skills</h4>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} />
                    <Radar
                      name="Apprenant"
                      dataKey="A"
                      stroke="#1d4ed8"
                      fill="#1d4ed8"
                      fillOpacity={0.2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[450px]">
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-10 border-b border-slate-100 pb-4">Analyse Sémantique NLP</h4>
              <div className="flex-1 flex flex-col">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 relative mb-6">
                  <i className="fas fa-quote-left text-blue-100 text-5xl absolute -top-2 left-4"></i>
                  <p className="text-sm text-slate-700 leading-relaxed relative z-10 italic font-medium">
                    {learner.testResults.semanticAnalysis}
                  </p>
                </div>
                <div className="mt-auto bg-blue-700 p-6 rounded-2xl text-white shadow-xl shadow-blue-700/20">
                    <p className="text-[10px] text-blue-200 uppercase font-black mb-1">Compatibilité IA</p>
                    <div className="flex items-center justify-between">
                        <span className="text-xl font-black">{learner.testResults.profileMatch}</span>
                        <div className="px-2 py-1 bg-white/10 rounded-lg text-xs font-bold border border-white/10">
                            {Math.round(learner.testResults.confidenceScore * 100)}% Match
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-10">
                <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">Suivi de la Progression Psychotechnique</h4>
                <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Score Moyen</span>
                </div>
            </div>
            <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={progressData}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                   <XAxis dataKey="step" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false} />
                   <YAxis stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false} />
                   <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                   <Line type="monotone" dataKey="value" stroke="#1d4ed8" strokeWidth={4} dot={{ fill: '#1d4ed8', strokeWidth: 3, r: 6 }} activeDot={{ r: 8, strokeWidth: 0 }} />
                 </LineChart>
               </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnerProfileView;
