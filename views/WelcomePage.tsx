import React from 'react';

interface WelcomePageProps {
  onSelectRole: (role: 'admin' | 'trainer' | 'learner' | 'partner') => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onSelectRole }) => {
  const roles = [
    {
      id: 'learner',
      title: 'Je suis Apprenant',
      description: 'Accédez à votre espace de formation, suivez vos progrès et consultez vos évaluations.',
      icon: 'fa-graduation-cap',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      id: 'trainer',
      title: 'Je suis Formateur',
      description: 'Gérez vos formations, suivez vos apprenants et consultez les statistiques.',
      icon: 'fa-chalkboard-user',
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
    },
    {
      id: 'partner',
      title: 'Je suis Partenaire',
      description: 'Accédez au réseau de coopératives et consultez les opportunités de collaboration.',
      icon: 'fa-handshake',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
    {
      id: 'admin',
      title: 'Je suis Administrateur',
      description: 'Pilotez l\'ensemble du portail, gérez les utilisateurs et consultez les rapports.',
      icon: 'fa-shield-alt',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 md:w-12 h-10 md:h-12 bg-yellow-400 rounded-lg flex items-center justify-center text-blue-900 shadow-lg">
              <i className="fas fa-university text-lg md:text-xl"></i>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tighter">
                FORM'EMPLOI
              </h1>
              <span className="text-[10px] md:text-xs text-yellow-400 font-black uppercase tracking-[2px]">Business</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-12 md:py-20">
        <div className="max-w-6xl w-full">
          {/* Welcome Section */}
          <div className="text-center mb-12 md:mb-20 animate-in fade-in duration-700">
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
              Bienvenue sur le Portail
            </h2>
            <p className="text-base md:text-xl text-blue-100 font-medium max-w-2xl mx-auto">
              Sélectionnez votre profil pour accéder à votre espace personnalisé
            </p>
          </div>

          {/* Role Selection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
            {roles.map((role, index) => (
              <button
                key={role.id}
                onClick={() => onSelectRole(role.id as 'admin' | 'trainer' | 'learner' | 'partner')}
                className={`group relative overflow-hidden rounded-2xl md:rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-in fade-in duration-700`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${role.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                {/* Card Content */}
                <div className={`relative p-8 md:p-10 ${role.bgColor} border-2 ${role.borderColor} rounded-2xl md:rounded-3xl group-hover:bg-white/10 transition-all duration-300`}>
                  {/* Icon */}
                  <div className={`w-16 md:w-20 h-16 md:h-20 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`fas ${role.icon} text-3xl md:text-4xl`}></i>
                  </div>

                  {/* Text Content */}
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 group-hover:text-white tracking-tight mb-3 text-left transition-colors duration-300">
                    {role.title}
                  </h3>
                  <p className="text-sm md:text-base text-slate-600 group-hover:text-blue-100 font-medium text-left transition-colors duration-300">
                    {role.description}
                  </p>

                  {/* Arrow Icon */}
                  <div className="mt-6 flex items-center space-x-2 text-slate-900 group-hover:text-white transition-colors duration-300">
                    <span className="text-xs md:text-sm font-black uppercase tracking-widest">Accéder</span>
                    <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform duration-300"></i>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Footer Info */}
          <div className="text-center text-blue-200 text-xs md:text-sm font-medium">
            <p>Portail officiel de formation et d'insertion professionnelle</p>
            <p className="mt-2 text-blue-300">© 2025 FORM'EMPLOI Business. Padec Tous droits réservés.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WelcomePage;
