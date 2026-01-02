
import React from 'react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  isAdmin: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, isAdmin }) => {
  const menuItems = isAdmin ? [
    { id: 'dashboard', label: 'Tableau de bord', icon: 'fa-th-large' },
    { id: 'formations', label: 'Formations & Filières', icon: 'fa-book-open' },
    { id: 'apprenants', label: 'Apprenants', icon: 'fa-user-graduate' },
    { id: 'formateurs', label: 'Formateurs', icon: 'fa-chalkboard-user' },
    { id: 'cooperatives', label: 'Réseau Coopératives', icon: 'fa-network-wired' },
    { id: 'media', label: 'Communication & Impact', icon: 'fa-bullhorn' },
    { id: 'messagerie', label: 'Messagerie', icon: 'fa-envelope' },
  ] : [
    { id: 'learner-profile', label: 'Mon Dossier', icon: 'fa-id-card' },
    { id: 'courses', label: 'Ma Formation', icon: 'fa-graduation-cap' },
    { id: 'coop', label: 'Ma Coopérative', icon: 'fa-users' },
    { id: 'ai-test', label: 'Passer le Test IA', icon: 'fa-brain' },
  ];

  return (
    <div className="w-full md:w-72 bg-blue-900 h-full flex flex-col z-20 shadow-2xl">
      <div className="p-6 md:p-8 bg-blue-950/40 border-b border-blue-800/30">
        <div className="flex items-center space-x-3">
            <div className="w-8 md:w-10 h-8 md:h-10 bg-yellow-400 rounded-lg flex items-center justify-center text-blue-900 shadow-lg">
                <i className="fas fa-university text-sm md:text-lg"></i>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-white tracking-tighter leading-none">
                FORM'EMPLOI
              </h1>
              <span className="text-[8px] md:text-[9px] text-yellow-400 font-black uppercase tracking-[2px] md:tracking-[3px]">Business</span>
            </div>
        </div>
      </div>

      <nav className="flex-1 py-6 md:py-10 overflow-y-auto scrollbar-hide">
        <p className="px-6 md:px-8 text-[9px] md:text-[10px] font-black text-blue-300 uppercase tracking-[2px] md:tracking-[3px] mb-4 md:mb-6 opacity-60">Menu</p>
        <div className="space-y-1 md:space-y-2 px-3 md:px-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 md:space-x-4 px-4 md:px-6 py-3 md:py-4 rounded-xl transition-all duration-300 group ${
                currentView === item.id 
                  ? 'bg-yellow-400 text-blue-950 shadow-lg shadow-yellow-400/20' 
                  : 'text-blue-100 hover:bg-white/5 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} w-5 md:w-6 text-center text-base md:text-lg ${currentView === item.id ? 'text-blue-950' : 'text-blue-400 group-hover:text-yellow-400'}`}></i>
              <span className="text-xs md:text-sm font-bold tracking-tight">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="p-4 md:p-6 bg-blue-950/60 border-t border-blue-800/30">
        <div className="flex items-center space-x-3 md:space-x-4 p-3 md:p-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="relative">
            <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-blue-700 flex items-center justify-center text-yellow-400 font-black text-[10px] md:text-xs border-2 border-yellow-400/30">
              {isAdmin ? 'AD' : 'AP'}
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 md:w-4 h-3 md:h-4 bg-red-600 rounded-full border-2 border-blue-900"></div>
          </div>
          <div className="overflow-hidden">
            <p className="text-[10px] md:text-xs font-black text-white truncate">{isAdmin ? 'ADMIN' : 'APPRENANT'}</p>
            <p className="text-[8px] md:text-[10px] text-blue-300 truncate font-bold uppercase tracking-widest">{isAdmin ? 'Direction' : 'Section IA'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
