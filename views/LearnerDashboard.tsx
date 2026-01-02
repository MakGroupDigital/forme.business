import React, { useState } from 'react';

const LearnerDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [showContactModal, setShowContactModal] = useState(false);
  const [messageSubject, setMessageSubject] = useState('');
  const [messageContent, setMessageContent] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  const learnerData = {
    name: 'Amara Diallo',
    email: 'amara.diallo@example.com',
    enrollmentDate: '15 Janvier 2024',
    currentCourse: 'Développement Web Full Stack',
    progress: 65,
    completedCourses: 3,
    totalCourses: 5,
  };

  const courseProgress = [
    { name: 'HTML/CSS', progress: 100 },
    { name: 'JavaScript', progress: 85 },
    { name: 'React', progress: 65 },
    { name: 'Node.js', progress: 40 },
    { name: 'Bases de Données', progress: 20 },
  ];

  const upcomingClasses = [
    { id: 1, title: 'React Avancé', date: '2024-01-15', time: '14:00', trainer: 'M. Sow' },
    { id: 2, title: 'Projet Capstone', date: '2024-01-18', time: '10:00', trainer: 'Mme Ndiaye' },
    { id: 3, title: 'Révision JavaScript', date: '2024-01-20', time: '16:00', trainer: 'M. Ba' },
  ];

  const handleSendMessage = () => {
    if (messageSubject && messageContent) {
      setMessageSent(true);
      setTimeout(() => {
        setShowContactModal(false);
        setMessageSent(false);
        setMessageSubject('');
        setMessageContent('');
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowContactModal(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-blue-900 rounded-t-2xl">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-blue-900">
                  <i className="fas fa-envelope text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Contacter la Direction</h3>
                  <p className="text-blue-200 text-sm">Envoyez votre message</p>
                </div>
              </div>
              <button onClick={() => setShowContactModal(false)} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all">
                <i className="fas fa-times text-white"></i>
              </button>
            </div>
            
            {messageSent ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-check text-emerald-600 text-3xl"></i>
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-2">Message envoyé !</h4>
                <p className="text-slate-500">La direction vous répondra dans les plus brefs délais.</p>
              </div>
            ) : (
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Destinataire</label>
                  <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-yellow-400 font-black text-sm">DG</div>
                    <div>
                      <p className="font-bold text-slate-900">Direction Générale</p>
                      <p className="text-xs text-slate-500">direction@formemploi.sn</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Objet</label>
                  <input 
                    type="text" 
                    value={messageSubject}
                    onChange={(e) => setMessageSubject(e.target.value)}
                    placeholder="Sujet de votre message..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Message</label>
                  <textarea 
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder="Écrivez votre message ici..."
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  ></textarea>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={() => setShowContactModal(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black py-3 px-4 rounded-lg text-xs uppercase tracking-widest transition-all"
                  >
                    Annuler
                  </button>
                  <button 
                    onClick={handleSendMessage}
                    disabled={!messageSubject || !messageContent}
                    className="flex-1 bg-blue-900 hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-black py-3 px-4 rounded-lg text-xs uppercase tracking-widest transition-all"
                  >
                    <i className="fas fa-paper-plane mr-2"></i>Envoyer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center text-yellow-400 font-black text-sm">
              AD
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-blue-900">Mon Espace Apprenant</h1>
              <p className="text-xs text-slate-500">{learnerData.name}</p>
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
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 md:p-10 mb-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-black mb-2">Bienvenue, {learnerData.name.split(' ')[0]} ! 👋</h2>
          <p className="text-blue-100 font-medium">Continuez votre formation et progressez vers vos objectifs</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Progression</p>
            <h3 className="text-2xl md:text-3xl font-black text-blue-900">{learnerData.progress}%</h3>
            <p className="text-xs text-slate-400 mt-2">Formation actuelle</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Cours Complétés</p>
            <h3 className="text-2xl md:text-3xl font-black text-emerald-600">{learnerData.completedCourses}/{learnerData.totalCourses}</h3>
            <p className="text-xs text-slate-400 mt-2">Modules terminés</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Inscription</p>
            <h3 className="text-sm md:text-base font-black text-slate-900 truncate">{learnerData.enrollmentDate}</h3>
            <p className="text-xs text-slate-400 mt-2">Date d'inscription</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Statut</p>
            <h3 className="text-sm md:text-base font-black text-blue-600">En cours</h3>
            <p className="text-xs text-slate-400 mt-2">Formation active</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Progress */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-blue-900 mb-6 flex items-center">
              <i className="fas fa-chart-bar mr-3 text-yellow-500"></i>
              Progression des Modules
            </h3>
            <div className="space-y-6">
              {courseProgress.map((course) => (
                <div key={course.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-slate-900">{course.name}</span>
                    <span className="text-xs font-black text-blue-600">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Classes */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-blue-900 mb-6 flex items-center">
              <i className="fas fa-calendar-alt mr-3 text-blue-500"></i>
              Prochains Cours
            </h3>
            <div className="space-y-4">
              {upcomingClasses.map((cls) => (
                <div key={cls.id} className="p-4 bg-blue-50 rounded-xl border border-blue-200 hover:border-blue-400 transition-all">
                  <p className="text-sm font-black text-blue-900 mb-2">{cls.title}</p>
                  <div className="space-y-1 text-xs text-slate-600">
                    <p><i className="fas fa-calendar mr-2 text-blue-600"></i>{cls.date}</p>
                    <p><i className="fas fa-clock mr-2 text-blue-600"></i>{cls.time}</p>
                    <p><i className="fas fa-user mr-2 text-blue-600"></i>{cls.trainer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Current Course Section */}
        <div className="mt-8 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-black text-blue-900 mb-6">Formation Actuelle</h3>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <h4 className="text-lg font-black text-slate-900 mb-2">{learnerData.currentCourse}</h4>
              <p className="text-slate-600 font-medium mb-4">Vous êtes à {learnerData.progress}% de cette formation</p>
              <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${learnerData.progress}%` }}
                ></div>
              </div>
            </div>
            <button className="bg-blue-900 hover:bg-blue-800 text-white font-black py-3 px-8 rounded-xl transition-all whitespace-nowrap">
              Continuer la Formation
            </button>
          </div>
        </div>

        {/* Contact Direction Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-8 shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-black text-white mb-2">
                <i className="fas fa-headset mr-3 text-yellow-400"></i>
                Besoin d'aide ?
              </h3>
              <p className="text-blue-200 font-medium">Notre équipe est disponible pour répondre à toutes vos questions</p>
            </div>
            <button 
              onClick={() => setShowContactModal(true)}
              className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-black py-4 px-8 rounded-xl transition-all whitespace-nowrap shadow-lg hover:shadow-xl"
            >
              <i className="fas fa-envelope mr-2"></i>
              Contacter la Direction
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LearnerDashboard;
