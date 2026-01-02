
import React, { useState } from 'react';
import { getAIInterviewQuestion, analyzeInterview } from '../services/geminiService';
import { AIEvaluation } from '../types';

const AIAssessment: React.FC = () => {
  const [stage, setStage] = useState<'intro' | 'interview' | 'results'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [evaluation, setEvaluation] = useState<AIEvaluation | null>(null);

  const startInterview = async () => {
    setStage('interview');
    setIsTyping(true);
    const q = await getAIInterviewQuestion("Premier contact professionnel officiel.");
    setCurrentQuestion(q);
    setIsTyping(false);
  };

  const handleNext = async () => {
    if (!currentInput.trim()) return;
    const newAnswers = [...answers, currentInput];
    setAnswers(newAnswers);
    setCurrentInput("");

    if (newAnswers.length >= 3) {
      setStage('results');
      setIsTyping(true);
      const res = await analyzeInterview(newAnswers.join(" "));
      setEvaluation(res);
      setIsTyping(false);
    } else {
      setIsTyping(true);
      const q = await getAIInterviewQuestion(`Suivi d'analyse pour: ${newAnswers.join(". ")}`);
      setCurrentQuestion(q);
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-4">
      <div className="bg-white rounded-[40px] border-4 border-blue-900 shadow-2xl overflow-hidden min-h-[600px] flex flex-col">
        
        {/* Header Institutionnel Haut de Gamme */}
        <div className="bg-blue-900 px-12 py-10 text-white relative">
            <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center text-blue-950 shadow-lg">
                    <i className="fas fa-shield-alt text-2xl"></i>
                </div>
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-widest leading-none">Diagnostic National IA</h2>
                  <span className="text-yellow-400 text-xs font-black uppercase tracking-[5px] opacity-80">Certification Form'Emploi</span>
                </div>
            </div>
            <div className="absolute top-0 right-0 p-8 flex space-x-1 opacity-20">
                <div className="w-6 h-6 bg-yellow-400 rounded-full"></div>
                <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                <div className="w-6 h-6 bg-red-600 rounded-full"></div>
            </div>
        </div>

        <div className="flex-1 p-14 flex flex-col bg-white">
            {stage === 'intro' && (
            <div className="flex flex-col items-center justify-center flex-1 text-center space-y-10 animate-in fade-in zoom-in-95 duration-700">
                <div className="relative">
                  <div className="w-28 h-28 bg-slate-50 rounded-[30px] flex items-center justify-center border-2 border-slate-100 shadow-inner">
                      <i className="fas fa-brain text-blue-900 text-5xl"></i>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white border-2 border-white shadow-lg">
                    <i className="fas fa-lock text-[10px]"></i>
                  </div>
                </div>
                <div className="space-y-4">
                    <h3 className="text-3xl font-black text-slate-900 tracking-tight">Protocole d'Orientation IA</h3>
                    <p className="text-slate-500 max-w-lg mx-auto leading-relaxed text-base font-medium">
                        Ce système d'analyse neuronale évalue vos compétences cognitives et comportementales pour vous affecter à la filière métier la plus compatible avec votre profil sémantique.
                    </p>
                </div>
                <div className="pt-6">
                    <button 
                        onClick={startInterview}
                        className="bg-blue-900 hover:bg-blue-800 text-yellow-400 px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-2xl shadow-blue-900/30 flex items-center group"
                    >
                        Initialiser l'Entretien IA <i className="fas fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform"></i>
                    </button>
                    <div className="flex items-center justify-center space-x-6 mt-8">
                      <div className="flex items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                        <i className="fas fa-shield-virus mr-2 text-emerald-500"></i> Données Sécurisées
                      </div>
                      <div className="flex items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                        <i className="fas fa-check-circle mr-2 text-blue-500"></i> Certifié ISO-IA
                      </div>
                    </div>
                </div>
            </div>
            )}

            {stage === 'interview' && (
            <div className="flex flex-col flex-1 animate-in slide-in-from-right-12 duration-500">
                <div className="flex-1 space-y-12">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <span className="bg-red-600 w-3 h-3 rounded-full animate-ping"></span>
                            <span className="text-xs text-red-600 font-black uppercase tracking-[3px]">Analyse Active</span>
                        </div>
                        <h3 className={`text-3xl font-black text-blue-900 tracking-tight transition-opacity ${isTyping ? 'opacity-20' : 'opacity-100'}`}>
                            {isTyping ? "Synchronisation neuronale..." : currentQuestion}
                        </h3>
                    </div>
                    
                    <div className="relative group">
                        <div className="absolute inset-0 bg-blue-900 rounded-3xl blur opacity-0 group-focus-within:opacity-5 transition-opacity"></div>
                        <textarea 
                            autoFocus
                            value={currentInput}
                            onChange={(e) => setCurrentInput(e.target.value)}
                            placeholder="Veuillez développer votre pensée ici pour une analyse optimale..."
                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-[24px] p-8 min-h-[200px] outline-none focus:border-blue-900 focus:bg-white transition-all text-xl text-slate-800 shadow-inner relative z-10 font-medium placeholder:text-slate-300"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between mt-12 border-t-2 border-slate-50 pt-10">
                    <div className="flex items-center space-x-4">
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Progression</div>
                      <div className="flex space-x-2">
                          {[1, 2, 3].map(i => (
                              <div key={i} className={`h-2.5 w-12 rounded-full transition-all duration-500 ${i <= answers.length + 1 ? 'bg-yellow-400' : 'bg-slate-100'}`}></div>
                          ))}
                      </div>
                    </div>
                    <button 
                        onClick={handleNext}
                        disabled={!currentInput.trim() || isTyping}
                        className="bg-blue-900 hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed text-yellow-400 px-10 py-4 rounded-xl font-black text-xs uppercase tracking-[3px] transition-all flex items-center shadow-xl shadow-blue-900/20"
                    >
                        Valider Réponse <i className="fas fa-check-circle ml-3"></i>
                    </button>
                </div>
            </div>
            )}

            {stage === 'results' && evaluation && (
            <div className="flex flex-col flex-1 space-y-12 animate-in fade-in duration-1000">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center space-x-3 text-blue-900 bg-yellow-400 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest border-2 border-blue-900 shadow-lg">
                        <i className="fas fa-fingerprint"></i>
                        <span>Empreinte Professionnelle Validée</span>
                    </div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Profil d'Insertion Certifié</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="bg-slate-50 p-10 rounded-[32px] border-2 border-slate-100 relative group shadow-sm">
                        <p className="text-[10px] text-slate-400 uppercase font-black mb-6 tracking-[3px]">Rapport Sémantique NLP</p>
                        <p className="text-lg font-bold text-slate-800 leading-relaxed italic border-l-8 border-yellow-400 pl-8 py-2">
                            {evaluation.semanticAnalysis}
                        </p>
                        <i className="fas fa-quote-right absolute bottom-8 right-10 text-slate-200 text-6xl opacity-40"></i>
                    </div>
                    
                    <div className="flex flex-col space-y-6">
                      <div className="bg-blue-900 p-10 rounded-[32px] text-white shadow-2xl shadow-blue-900/40 relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4 opacity-20"><i className="fas fa-briefcase text-6xl"></i></div>
                          <p className="text-[10px] text-blue-300 uppercase font-black mb-2 tracking-[3px] relative z-10">Filière Préconisée</p>
                          <p className="text-3xl font-black text-white relative z-10 tracking-tight">{evaluation.profileMatch}</p>
                      </div>
                      
                      <div className="bg-white border-4 border-blue-900 p-8 rounded-[32px] flex items-center justify-between">
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Indice de Fiabilité</p>
                            <span className="text-4xl font-black text-blue-900 tracking-tighter">{Math.round(evaluation.confidenceScore * 100)}%</span>
                          </div>
                          <div className="w-20 h-20 rounded-full border-8 border-blue-50 flex items-center justify-center">
                            <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white text-xs font-bold">IA</div>
                          </div>
                      </div>
                    </div>
                </div>

                <div className="flex justify-center pt-6">
                    <button 
                        onClick={() => setStage('intro')} 
                        className="text-blue-900 hover:bg-blue-900 hover:text-white transition-all text-[11px] font-black uppercase tracking-[3px] flex items-center border-2 border-blue-900 px-10 py-4 rounded-2xl"
                    >
                        <i className="fas fa-sync-alt mr-3"></i> Nouvel Audit
                    </button>
                </div>
            </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AIAssessment;
