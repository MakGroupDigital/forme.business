
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import CooperativesView from './views/CooperativesView';
import MediaView from './views/MediaView';
import AIAssessment from './views/AIAssessment';
import LearnerProfileView from './views/LearnerProfileView';
import WelcomePage from './views/WelcomePage';
import LearnerDashboard from './views/LearnerDashboard';
import TrainerDashboard from './views/TrainerDashboard';
import PartnerDashboard from './views/PartnerDashboard';
import FormationsView from './views/FormationsView';
import ApprenantsView from './views/ApprenantsView';
import FormateursView from './views/FormateursView';
import MessagerieView from './views/MessagerieView';

type UserRole = 'admin' | 'trainer' | 'learner' | 'partner' | null;

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [isAdmin, setIsAdmin] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedLearnerId, setSelectedLearnerId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formationFilter, setFormationFilter] = useState<string | null>(null);

  const handleViewApprenantsFromFormation = (formationTitle: string) => {
    setFormationFilter(formationTitle);
    setCurrentView('apprenants');
  };

  const handleLearnerSelect = (id: string) => {
    setSelectedLearnerId(id);
    setCurrentView('learner-profile');
  };

  const navigateToDashboard = () => {
    setSelectedLearnerId(null);
    setCurrentView('dashboard');
  };

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentView('dashboard');
  };

  const renderView = () => {
    // If no role selected, show welcome page
    if (!userRole) {
      return <WelcomePage onSelectRole={handleSelectRole} />;
    }

    // Role-specific dashboards
    if (userRole === 'learner') {
      return <LearnerDashboard onLogout={handleLogout} />;
    }

    if (userRole === 'trainer') {
      return <TrainerDashboard onLogout={handleLogout} />;
    }

    if (userRole === 'partner') {
      return <PartnerDashboard onLogout={handleLogout} />;
    }

    // Admin dashboard with sidebar
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onSelectLearner={handleLearnerSelect} />;
      case 'formations':
        return <FormationsView onViewApprenants={handleViewApprenantsFromFormation} />;
      case 'apprenants':
        return <ApprenantsView filterByFormation={formationFilter || undefined} onClearFilter={() => setFormationFilter(null)} onSelectLearner={handleLearnerSelect} />;
      case 'formateurs':
        return <FormateursView />;
      case 'messagerie':
        return <MessagerieView />;
      case 'cooperatives':
        return <CooperativesView />;
      case 'media':
        return <MediaView />;
      case 'ai-test':
        return <AIAssessment />;
      case 'learner-profile':
        return (
          <LearnerProfileView 
            learnerId={selectedLearnerId || '1'} 
            onBack={() => setCurrentView(isAdmin ? 'learners' : 'dashboard')} 
          />
        );
      default:
        return <Dashboard onSelectLearner={handleLearnerSelect} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 overflow-hidden text-slate-900 font-medium flex-col md:flex-row">
      {/* Show sidebar only for admin role */}
      {userRole === 'admin' && (
        <>
          {/* Sidebar - Hidden on mobile, visible on desktop */}
          <div className="hidden md:block">
            <Sidebar 
              currentView={currentView} 
              onViewChange={(v) => {
                setCurrentView(v);
                setFormationFilter(null);
                if (v !== 'learner-profile') setSelectedLearnerId(null);
              }} 
              isAdmin={isAdmin} 
            />
          </div>

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div 
              className="fixed inset-0 bg-black/50 z-30 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
          
          {/* Mobile Sidebar */}
          <div className={`fixed left-0 top-0 h-full w-72 z-40 md:hidden transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <Sidebar 
              currentView={currentView} 
              onViewChange={(v) => {
                setCurrentView(v);
                setSidebarOpen(false);
                setFormationFilter(null);
                if (v !== 'learner-profile') setSelectedLearnerId(null);
              }} 
              isAdmin={isAdmin} 
            />
          </div>
        </>
      )}

      <main className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Top Header - Only for admin */}
        {userRole === 'admin' && (
          <header className="h-14 md:h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 z-10 shadow-sm">
            <div className="flex items-center space-x-2 md:space-x-3 text-xs md:text-sm flex-1">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden text-blue-900 hover:text-blue-700 transition-colors p-2"
              >
                <i className="fas fa-bars text-lg"></i>
              </button>
              <button 
                onClick={navigateToDashboard}
                className="text-blue-900 hover:text-blue-700 transition-colors flex items-center space-x-2 font-bold hidden sm:flex"
              >
                <i className="fas fa-home"></i>
                <span>Portail</span>
              </button>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="text-slate-400 capitalize text-xs md:text-sm truncate">{currentView.replace('-', ' ')}</span>
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-6">
              <div className="flex items-center space-x-1 md:space-x-2 bg-blue-50 px-2 md:px-3 py-1 md:py-1.5 rounded-lg border border-blue-100">
                  <span className="text-[8px] md:text-[10px] font-black text-blue-900 uppercase tracking-widest hidden sm:inline">
                    ADMIN
                  </span>
                  <button 
                    onClick={() => {
                        setUserRole(null);
                        setCurrentView('dashboard');
                    }}
                    className="w-5 md:w-6 h-5 md:h-6 bg-blue-900 hover:bg-blue-800 text-yellow-400 rounded flex items-center justify-center transition-all"
                    title="Retour au portail"
                  >
                    <i className="fas fa-sign-out-alt text-[8px] md:text-[10px]"></i>
                  </button>
              </div>
              
              <div className="flex items-center space-x-2 md:space-x-3 hidden sm:flex">
                <div className="h-6 md:h-8 w-[2px] bg-slate-100"></div>
                <div className="flex items-center space-x-1 md:space-x-2 text-red-600">
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                  <span className="text-[8px] md:text-[10px] font-black uppercase tracking-tighter">Live</span>
                </div>
              </div>
            </div>
          </header>
        )}

        <div className="flex-1 overflow-y-auto">
          {userRole === 'admin' ? (
            <div className="p-4 md:p-8 lg:p-12">
              <div className="max-w-7xl mx-auto">
                {renderView()}
              </div>
            </div>
          ) : (
            renderView()
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
