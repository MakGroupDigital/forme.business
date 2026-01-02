import React, { useState } from 'react';

interface Message {
  id: number;
  sender: string;
  senderRole: string;
  subject: string;
  preview: string;
  content: string;
  date: string;
  read: boolean;
  avatar: string;
}

interface Conversation {
  id: number;
  name: string;
  role: string;
  lastMessage: string;
  date: string;
  unread: number;
  avatar: string;
  online: boolean;
}

const MessagerieView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'inbox' | 'sent' | 'conversations'>('inbox');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState('');

  const messages: Message[] = [
    { id: 1, sender: 'Mamadou Sow', senderRole: 'Formateur', subject: 'Rapport de progression - Web Dev', preview: 'Bonjour, je vous envoie le rapport...', content: 'Bonjour,\n\nJe vous envoie le rapport de progression pour la formation Web Development Full Stack. Les apprenants montrent une excellente progression ce mois-ci.\n\nPoints positifs:\n- 85% de taux de complétion des exercices\n- Participation active aux sessions live\n- Projets de qualité\n\nCordialement,\nMamadou Sow', date: '2024-01-15', read: false, avatar: 'MS' },
    { id: 2, sender: 'Aïssatou Ndiaye', senderRole: 'Formateur', subject: 'Demande de matériel', preview: 'Nous aurions besoin de...', content: 'Bonjour,\n\nNous aurions besoin de matériel supplémentaire pour la formation Data Science:\n- 5 licences Python Pro\n- Accès aux datasets Kaggle Premium\n\nMerci de votre retour.\n\nAïssatou Ndiaye', date: '2024-01-14', read: false, avatar: 'AN' },
    { id: 3, sender: 'Fatou Diallo', senderRole: 'Apprenant', subject: 'Question sur le projet final', preview: 'J\'ai une question concernant...', content: 'Bonjour,\n\nJ\'ai une question concernant le projet final de la formation Cloud AWS. Pouvez-vous me préciser les critères d\'évaluation?\n\nMerci,\nFatou Diallo', date: '2024-01-13', read: true, avatar: 'FD' },
    { id: 4, sender: 'Direction Générale', senderRole: 'Admin', subject: 'Réunion mensuelle', preview: 'La réunion mensuelle aura lieu...', content: 'Chers collaborateurs,\n\nLa réunion mensuelle aura lieu le 20 janvier à 14h00 en salle de conférence.\n\nOrdre du jour:\n1. Bilan des formations\n2. Nouveaux partenariats\n3. Questions diverses\n\nCordialement,\nLa Direction', date: '2024-01-12', read: true, avatar: 'DG' },
  ];

  const conversations: Conversation[] = [
    { id: 1, name: 'Mamadou Sow', role: 'Formateur Web Dev', lastMessage: 'D\'accord, je prépare le rapport', date: '14:32', unread: 2, avatar: 'MS', online: true },
    { id: 2, name: 'Équipe Data Science', role: 'Groupe', lastMessage: 'Aïssatou: Les résultats sont prêts', date: '12:15', unread: 5, avatar: 'DS', online: false },
    { id: 3, name: 'Fatou Diallo', role: 'Apprenant', lastMessage: 'Merci pour votre aide!', date: 'Hier', unread: 0, avatar: 'FD', online: true },
    { id: 4, name: 'Support Technique', role: 'Service', lastMessage: 'Le problème a été résolu', date: 'Lun', unread: 0, avatar: 'ST', online: false },
  ];

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="border-b-4 border-blue-900 pb-8">
        <div className="flex items-center space-x-3 mb-2">
          <span className="bg-blue-600 text-white px-3 py-1 text-[10px] font-black rounded uppercase">Communication</span>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Messagerie</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-blue-900 tracking-tighter mb-2">Messagerie</h2>
        <p className="text-slate-500 text-lg font-medium">Gérez vos communications avec les formateurs et apprenants</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Messages reçus</p>
          <h3 className="text-2xl md:text-3xl font-black text-blue-900">{messages.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Non lus</p>
          <h3 className="text-2xl md:text-3xl font-black text-red-600">{unreadCount}</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Conversations</p>
          <h3 className="text-2xl md:text-3xl font-black text-emerald-600">{conversations.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">En ligne</p>
          <h3 className="text-2xl md:text-3xl font-black text-blue-600">{conversations.filter(c => c.online).length}</h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        <button onClick={() => setActiveTab('inbox')} className={`px-6 py-3 font-black text-sm uppercase tracking-widest transition-all border-b-2 -mb-[2px] ${activeTab === 'inbox' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>
          <i className="fas fa-inbox mr-2"></i>Boîte de réception {unreadCount > 0 && <span className="ml-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">{unreadCount}</span>}
        </button>
        <button onClick={() => setActiveTab('conversations')} className={`px-6 py-3 font-black text-sm uppercase tracking-widest transition-all border-b-2 -mb-[2px] ${activeTab === 'conversations' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>
          <i className="fas fa-comments mr-2"></i>Conversations
        </button>
        <button onClick={() => setActiveTab('sent')} className={`px-6 py-3 font-black text-sm uppercase tracking-widest transition-all border-b-2 -mb-[2px] ${activeTab === 'sent' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>
          <i className="fas fa-paper-plane mr-2"></i>Envoyés
        </button>
      </div>

      {activeTab === 'inbox' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Messages List */}
          <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200">
              <div className="relative">
                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input type="text" placeholder="Rechercher..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
              {messages.map(message => (
                <div key={message.id} onClick={() => setSelectedMessage(message)} className={`p-4 cursor-pointer transition-all hover:bg-slate-50 ${selectedMessage?.id === message.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''} ${!message.read ? 'bg-blue-50/50' : ''}`}>
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-yellow-400 font-black text-xs flex-shrink-0">{message.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className={`text-sm truncate ${!message.read ? 'font-black text-slate-900' : 'font-bold text-slate-700'}`}>{message.sender}</p>
                        <span className="text-[10px] text-slate-400">{message.date}</span>
                      </div>
                      <p className={`text-xs truncate ${!message.read ? 'font-bold text-slate-800' : 'text-slate-600'}`}>{message.subject}</p>
                      <p className="text-xs text-slate-400 truncate">{message.preview}</p>
                    </div>
                    {!message.read && <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {selectedMessage ? (
              <div className="h-full flex flex-col">
                <div className="p-6 border-b border-slate-200">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center text-yellow-400 font-black">{selectedMessage.avatar}</div>
                      <div>
                        <h3 className="font-black text-slate-900">{selectedMessage.sender}</h3>
                        <p className="text-xs text-slate-500">{selectedMessage.senderRole} • {selectedMessage.date}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-all"><i className="fas fa-reply text-slate-600"></i></button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-all"><i className="fas fa-trash text-slate-600"></i></button>
                    </div>
                  </div>
                  <h2 className="text-lg font-black text-slate-900 mt-4">{selectedMessage.subject}</h2>
                </div>
                <div className="flex-1 p-6 overflow-y-auto">
                  <p className="text-slate-700 whitespace-pre-line">{selectedMessage.content}</p>
                </div>
                <div className="p-4 border-t border-slate-200">
                  <div className="flex space-x-3">
                    <input type="text" placeholder="Répondre..." className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <button className="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-black text-xs uppercase rounded-xl transition-all"><i className="fas fa-paper-plane mr-2"></i>Envoyer</button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center p-12">
                <div className="text-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4"><i className="fas fa-envelope-open text-slate-300 text-3xl"></i></div>
                  <p className="text-slate-400 font-bold">Sélectionnez un message pour le lire</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'conversations' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversations List */}
          <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <span className="font-black text-slate-900 text-sm">Conversations</span>
              <button className="p-2 bg-blue-900 text-yellow-400 rounded-lg hover:bg-blue-800 transition-all"><i className="fas fa-plus text-xs"></i></button>
            </div>
            <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
              {conversations.map(conv => (
                <div key={conv.id} onClick={() => setSelectedConversation(conv)} className={`p-4 cursor-pointer transition-all hover:bg-slate-50 ${selectedConversation?.id === conv.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center text-yellow-400 font-black text-sm">{conv.avatar}</div>
                      {conv.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-black text-slate-900 text-sm truncate">{conv.name}</p>
                        <span className="text-[10px] text-slate-400">{conv.date}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{conv.role}</p>
                      <p className="text-xs text-slate-400 truncate">{conv.lastMessage}</p>
                    </div>
                    {conv.unread > 0 && <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-[10px] font-black">{conv.unread}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {selectedConversation ? (
              <div className="h-full flex flex-col">
                <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-yellow-400 font-black text-sm">{selectedConversation.avatar}</div>
                      {selectedConversation.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></div>}
                    </div>
                    <div>
                      <p className="font-black text-slate-900">{selectedConversation.name}</p>
                      <p className="text-xs text-slate-500">{selectedConversation.online ? 'En ligne' : 'Hors ligne'}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-all"><i className="fas fa-phone text-slate-600"></i></button>
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-all"><i className="fas fa-video text-slate-600"></i></button>
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-all"><i className="fas fa-ellipsis-v text-slate-600"></i></button>
                  </div>
                </div>
                <div className="flex-1 p-6 overflow-y-auto bg-slate-50 space-y-4 min-h-[300px]">
                  <div className="flex justify-start"><div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[70%]"><p className="text-sm text-slate-700">Bonjour, comment puis-je vous aider?</p><span className="text-[10px] text-slate-400">10:30</span></div></div>
                  <div className="flex justify-end"><div className="bg-blue-900 p-3 rounded-2xl rounded-tr-none max-w-[70%]"><p className="text-sm text-white">J'ai une question sur le rapport mensuel</p><span className="text-[10px] text-blue-300">10:32</span></div></div>
                  <div className="flex justify-start"><div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[70%]"><p className="text-sm text-slate-700">{selectedConversation.lastMessage}</p><span className="text-[10px] text-slate-400">{selectedConversation.date}</span></div></div>
                </div>
                <div className="p-4 border-t border-slate-200 bg-white">
                  <div className="flex space-x-3">
                    <button className="p-3 hover:bg-slate-100 rounded-xl transition-all"><i className="fas fa-paperclip text-slate-600"></i></button>
                    <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Écrivez votre message..." className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <button className="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-black text-xs uppercase rounded-xl transition-all"><i className="fas fa-paper-plane"></i></button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center p-12 min-h-[400px]">
                <div className="text-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4"><i className="fas fa-comments text-slate-300 text-3xl"></i></div>
                  <p className="text-slate-400 font-bold">Sélectionnez une conversation</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'sent' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4"><i className="fas fa-paper-plane text-slate-300 text-3xl"></i></div>
          <p className="text-slate-400 font-bold mb-4">Aucun message envoyé récemment</p>
          <button className="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-black text-xs uppercase rounded-xl transition-all"><i className="fas fa-plus mr-2"></i>Nouveau message</button>
        </div>
      )}
    </div>
  );
};

export default MessagerieView;
