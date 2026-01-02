import React, { useState, useRef } from 'react';

type TabType = 'overview' | 'formateurs' | 'formations' | 'apprenants' | 'certificats' | 'ai';

const PartnerDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [copied, setCopied] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const partnerData = {
    name: 'Coopérative Dakar Tech',
    email: 'contact@dakartech.coop',
    joinDate: '10 Mars 2023',
  };

  const stats = {
    formateurs: 12,
    formations: 8,
    apprenants: 156,
    certificats: 89,
    tauxReussite: 94,
    scoreIA: 87,
  };

  const formateurs = [
    { id: 1, name: 'Mamadou Sow', specialization: 'Web Development', students: 45, rating: 4.8, courses: 4 },
    { id: 2, name: 'Aïssatou Ndiaye', specialization: 'Data Science', students: 38, rating: 4.6, courses: 3 },
    { id: 3, name: 'Ousmane Ba', specialization: 'Mobile Dev', students: 32, rating: 4.7, courses: 2 },
    { id: 4, name: 'Fatou Diallo', specialization: 'Cloud AWS', students: 41, rating: 4.5, courses: 2 },
  ];

  const formations = [
    { id: 1, title: 'Développement Web Full Stack', duration: '12 semaines', students: 45, progress: 65, status: 'En cours' },
    { id: 2, title: 'Data Science & ML', duration: '16 semaines', students: 38, progress: 45, status: 'En cours' },
    { id: 3, title: 'Mobile Flutter', duration: '10 semaines', students: 32, progress: 100, status: 'Terminé' },
    { id: 4, title: 'Cloud AWS', duration: '8 semaines', students: 41, progress: 55, status: 'En cours' },
  ];

  const apprenants = [
    { id: 1, name: 'Amara Diallo', formation: 'Web Dev', progress: 85, score: 92, status: 'Actif' },
    { id: 2, name: 'Fatou Ndiaye', formation: 'Data Science', progress: 72, score: 88, status: 'Actif' },
    { id: 3, name: 'Ousmane Ba', formation: 'Web Dev', progress: 100, score: 95, status: 'Certifié' },
    { id: 4, name: 'Mariam Sall', formation: 'Mobile', progress: 60, score: 78, status: 'Actif' },
    { id: 5, name: 'Cheikh Diop', formation: 'Cloud', progress: 45, score: 82, status: 'Actif' },
  ];

  const certificats = [
    { id: 1, learner: 'Ousmane Ba', formation: 'Web Dev Full Stack', date: '2024-01-10', grade: 'A', verified: true },
    { id: 2, learner: 'Aminata Fall', formation: 'Data Science', date: '2024-01-08', grade: 'A+', verified: true },
    { id: 3, learner: 'Ibrahima Sy', formation: 'Mobile Flutter', date: '2024-01-05', grade: 'B+', verified: true },
    { id: 4, learner: 'Fatou Gueye', formation: 'UI/UX Design', date: '2024-01-03', grade: 'A', verified: true },
  ];

  const aiMetrics = [
    { label: 'Précision des évaluations', value: 94, color: 'emerald' },
    { label: 'Taux de placement', value: 87, color: 'blue' },
    { label: 'Satisfaction apprenants', value: 92, color: 'purple' },
    { label: 'Matching profils/emplois', value: 89, color: 'yellow' },
  ];

  // Fonction d'impression
  const handlePrint = () => {
    window.print();
  };

  // Fonction de téléchargement CSV/Excel
  const handleDownload = (type: string) => {
    let csvContent = '';
    let filename = '';
    
    if (type === 'formateurs' || type === 'excel') {
      csvContent = 'Nom,Spécialisation,Apprenants,Note,Cours\n';
      formateurs.forEach(f => {
        csvContent += `${f.name},${f.specialization},${f.students},${f.rating},${f.courses}\n`;
      });
      filename = 'formateurs_formemploi.csv';
    } else if (type === 'formations') {
      csvContent = 'Formation,Durée,Apprenants,Progression,Statut\n';
      formations.forEach(f => {
        csvContent += `${f.title},${f.duration},${f.students},${f.progress}%,${f.status}\n`;
      });
      filename = 'formations_formemploi.csv';
    } else if (type === 'apprenants') {
      csvContent = 'Nom,Formation,Progression,Score,Statut\n';
      apprenants.forEach(a => {
        csvContent += `${a.name},${a.formation},${a.progress}%,${a.score},${a.status}\n`;
      });
      filename = 'apprenants_formemploi.csv';
    } else if (type === 'certificats') {
      csvContent = 'Apprenant,Formation,Date,Note,Vérifié\n';
      certificats.forEach(c => {
        csvContent += `${c.learner},${c.formation},${c.date},${c.grade},${c.verified ? 'Oui' : 'Non'}\n`;
      });
      filename = 'certificats_formemploi.csv';
    } else if (type === 'analytics-ia' || type === 'competences' || type === 'predictions') {
      csvContent = 'Métrique,Valeur\n';
      aiMetrics.forEach(m => {
        csvContent += `${m.label},${m.value}%\n`;
      });
      filename = 'analytics_ia_formemploi.csv';
    } else {
      csvContent = 'Statistique,Valeur\n';
      csvContent += `Formateurs,${stats.formateurs}\n`;
      csvContent += `Formations,${stats.formations}\n`;
      csvContent += `Apprenants,${stats.apprenants}\n`;
      csvContent += `Certificats,${stats.certificats}\n`;
      csvContent += `Taux de réussite,${stats.tauxReussite}%\n`;
      csvContent += `Score IA,${stats.scoreIA}%\n`;
      filename = 'rapport_formemploi.csv';
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  // Fonction de partage
  const handleShare = (section?: string) => {
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/partner-dashboard${section ? `?section=${section}` : ''}`;
    setShareLink(link);
    setShowShareModal(true);
    setCopied(false);
  };

  // Copier le lien
  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Partager via email
  const shareViaEmail = () => {
    const subject = encodeURIComponent(`Rapport Form'Emploi - ${partnerData.name}`);
    const body = encodeURIComponent(`Bonjour,\n\nVoici le lien vers le tableau de bord partenaire:\n${shareLink}\n\nCordialement,\n${partnerData.name}`);
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };

  // Partager via WhatsApp
  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(`Rapport Form'Emploi - ${partnerData.name}\n${shareLink}`);
    window.open(`https://wa.me/?text=${text}`);
  };

  // Télécharger un certificat individuel
  const downloadCertificat = (cert: typeof certificats[0]) => {
    const content = `
CERTIFICAT DE FORMATION
========================
Form'Emploi Business

Apprenant: ${cert.learner}
Formation: ${cert.formation}
Date d'obtention: ${cert.date}
Note: ${cert.grade}
Statut: ${cert.verified ? 'Vérifié' : 'Non vérifié'}

Ce certificat atteste que ${cert.learner} a complété avec succès
la formation "${cert.formation}" avec la note ${cert.grade}.

Délivré par Form'Emploi Business
    `;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `certificat_${cert.learner.replace(' ', '_')}.txt`;
    link.click();
  };

  // Imprimer un certificat individuel
  const printCertificat = (cert: typeof certificats[0]) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const certId = `FE-${new Date().getFullYear()}-${String(cert.id).padStart(4, '0')}`;
      printWindow.document.write(`
        <html>
        <head>
          <title>Certificat - ${cert.learner}</title>
          <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            @page { size: A4 landscape; margin: 0; }
            body { 
              font-family: 'Inter', sans-serif; 
              background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 20px;
            }
            .certificate {
              background: white;
              width: 100%;
              max-width: 900px;
              padding: 50px;
              position: relative;
              box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            }
            .border-frame {
              position: absolute;
              top: 15px; left: 15px; right: 15px; bottom: 15px;
              border: 3px solid #1e3a8a;
              pointer-events: none;
            }
            .corner {
              position: absolute;
              width: 30px;
              height: 30px;
              border: 4px solid #eab308;
            }
            .corner-tl { top: -5px; left: -5px; border-right: none; border-bottom: none; }
            .corner-tr { top: -5px; right: -5px; border-left: none; border-bottom: none; }
            .corner-bl { bottom: -5px; left: -5px; border-right: none; border-top: none; }
            .corner-br { bottom: -5px; right: -5px; border-left: none; border-top: none; }
            .header {
              text-align: center;
              margin-bottom: 30px;
            }
            .logo-container {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 15px;
              margin-bottom: 20px;
            }
            .logo {
              width: 60px;
              height: 60px;
              background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
              border-radius: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              color: #eab308;
              font-size: 28px;
              font-weight: bold;
            }
            .brand {
              text-align: left;
            }
            .brand-name {
              font-size: 24px;
              font-weight: 900;
              color: #1e3a8a;
              letter-spacing: -1px;
            }
            .brand-sub {
              font-size: 10px;
              color: #eab308;
              font-weight: 700;
              letter-spacing: 3px;
              text-transform: uppercase;
            }
            .title {
              font-family: 'Playfair Display', serif;
              font-size: 42px;
              color: #1e3a8a;
              margin: 20px 0 10px;
              letter-spacing: 4px;
            }
            .subtitle {
              color: #64748b;
              font-size: 14px;
              letter-spacing: 2px;
              text-transform: uppercase;
            }
            .divider {
              width: 150px;
              height: 4px;
              background: linear-gradient(90deg, #eab308, #1e3a8a, #eab308);
              margin: 25px auto;
              border-radius: 2px;
            }
            .content {
              text-align: center;
              padding: 20px 0;
            }
            .presented-to {
              color: #64748b;
              font-size: 14px;
              margin-bottom: 10px;
            }
            .recipient-name {
              font-family: 'Playfair Display', serif;
              font-size: 38px;
              color: #1e3a8a;
              margin: 15px 0;
              padding: 10px 0;
              border-bottom: 2px solid #e2e8f0;
              display: inline-block;
            }
            .description {
              color: #475569;
              font-size: 16px;
              line-height: 1.8;
              max-width: 600px;
              margin: 20px auto;
            }
            .formation-name {
              font-weight: 700;
              color: #1e3a8a;
              font-size: 20px;
              margin: 15px 0;
              padding: 15px 30px;
              background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
              border-radius: 10px;
              display: inline-block;
            }
            .grade-container {
              margin: 30px 0;
              display: flex;
              justify-content: center;
              gap: 40px;
            }
            .grade-box {
              text-align: center;
            }
            .grade-label {
              font-size: 11px;
              color: #64748b;
              text-transform: uppercase;
              letter-spacing: 2px;
              margin-bottom: 8px;
            }
            .grade-value {
              font-size: 36px;
              font-weight: 900;
              color: #059669;
              background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
              padding: 10px 25px;
              border-radius: 10px;
            }
            .date-value {
              font-size: 18px;
              font-weight: 600;
              color: #1e3a8a;
            }
            .footer {
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              margin-top: 40px;
              padding-top: 30px;
              border-top: 2px solid #e2e8f0;
            }
            .signature-box {
              text-align: center;
              width: 200px;
            }
            .signature-line {
              border-top: 2px solid #1e3a8a;
              margin-bottom: 8px;
            }
            .signature-name {
              font-weight: 700;
              color: #1e3a8a;
              font-size: 14px;
            }
            .signature-title {
              color: #64748b;
              font-size: 12px;
            }
            .cert-id {
              text-align: center;
            }
            .cert-id-label {
              font-size: 10px;
              color: #94a3b8;
              text-transform: uppercase;
              letter-spacing: 1px;
            }
            .cert-id-value {
              font-family: monospace;
              font-size: 14px;
              color: #1e3a8a;
              font-weight: 600;
              background: #f1f5f9;
              padding: 5px 15px;
              border-radius: 5px;
              margin-top: 5px;
            }
            .verified-badge {
              display: flex;
              align-items: center;
              gap: 8px;
              background: linear-gradient(135deg, #059669 0%, #10b981 100%);
              color: white;
              padding: 10px 20px;
              border-radius: 25px;
              font-size: 12px;
              font-weight: 700;
            }
            .verified-icon {
              width: 20px;
              height: 20px;
              background: white;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              color: #059669;
              font-size: 12px;
            }
            .watermark {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              font-size: 150px;
              color: rgba(30, 58, 138, 0.03);
              font-weight: 900;
              pointer-events: none;
              white-space: nowrap;
            }
          </style>
        </head>
        <body>
          <div class="certificate">
            <div class="border-frame">
              <div class="corner corner-tl"></div>
              <div class="corner corner-tr"></div>
              <div class="corner corner-bl"></div>
              <div class="corner corner-br"></div>
            </div>
            <div class="watermark">FORM'EMPLOI</div>
            
            <div class="header">
              <div class="logo-container">
                <div class="logo">FE</div>
                <div class="brand">
                  <div class="brand-name">FORM'EMPLOI</div>
                  <div class="brand-sub">Business</div>
                </div>
              </div>
              <div class="title">CERTIFICAT</div>
              <div class="subtitle">de réussite professionnelle</div>
              <div class="divider"></div>
            </div>
            
            <div class="content">
              <div class="presented-to">Ce certificat est décerné à</div>
              <div class="recipient-name">${cert.learner}</div>
              <div class="description">
                Pour avoir complété avec succès et distinction le programme de formation professionnelle
              </div>
              <div class="formation-name">${cert.formation}</div>
              
              <div class="grade-container">
                <div class="grade-box">
                  <div class="grade-label">Note obtenue</div>
                  <div class="grade-value">${cert.grade}</div>
                </div>
                <div class="grade-box">
                  <div class="grade-label">Date d'obtention</div>
                  <div class="date-value">${new Date(cert.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                </div>
              </div>
            </div>
            
            <div class="footer">
              <div class="signature-box">
                <div class="signature-line"></div>
                <div class="signature-name">Dr. Amadou Diallo</div>
                <div class="signature-title">Directeur Général</div>
              </div>
              
              <div class="cert-id">
                <div class="cert-id-label">Numéro de certificat</div>
                <div class="cert-id-value">${certId}</div>
              </div>
              
              <div class="verified-badge">
                <div class="verified-icon">✓</div>
                <span>CERTIFIÉ & VÉRIFIÉ</span>
              </div>
            </div>
          </div>
        </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => printWindow.print(), 500);
    }
  };

  // Partager un certificat
  const shareCertificat = (cert: typeof certificats[0]) => {
    const link = `${window.location.origin}/certificat/${cert.id}`;
    setShareLink(link);
    setShowShareModal(true);
  };

  // Télécharger une formation individuelle
  const downloadFormation = (form: typeof formations[0]) => {
    const content = `Formation: ${form.title}\nDurée: ${form.duration}\nApprenants: ${form.students}\nProgression: ${form.progress}%\nStatut: ${form.status}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `formation_${form.title.replace(/\s+/g, '_')}.txt`;
    link.click();
  };

  // Partager une formation
  const shareFormation = (form: typeof formations[0]) => {
    const link = `${window.location.origin}/formation/${form.id}`;
    setShareLink(link);
    setShowShareModal(true);
  };

  // Télécharger fiche formateur
  const downloadFormateur = (form: typeof formateurs[0]) => {
    const content = `Formateur: ${form.name}\nSpécialisation: ${form.specialization}\nApprenants: ${form.students}\nCours: ${form.courses}\nNote: ${form.rating}/5`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `formateur_${form.name.replace(/\s+/g, '_')}.txt`;
    link.click();
  };

  // Télécharger fiche apprenant
  const downloadApprenant = (app: typeof apprenants[0]) => {
    const content = `Apprenant: ${app.name}\nFormation: ${app.formation}\nProgression: ${app.progress}%\nScore: ${app.score}\nStatut: ${app.status}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `apprenant_${app.name.replace(/\s+/g, '_')}.txt`;
    link.click();
  };

  // Imprimer fiche apprenant
  const printApprenant = (app: typeof apprenants[0]) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
        <head><title>Fiche Apprenant - ${app.name}</title>
        <style>body{font-family:Arial;padding:40px;}.title{font-size:24px;font-weight:bold;color:#1e3a8a;border-bottom:2px solid #1e3a8a;padding-bottom:10px;}.info{margin:20px 0;}.label{color:#64748b;font-size:12px;text-transform:uppercase;}.value{font-size:18px;font-weight:bold;margin-top:5px;}</style>
        </head>
        <body>
          <div class="title">Fiche Apprenant</div>
          <div class="info"><div class="label">Nom</div><div class="value">${app.name}</div></div>
          <div class="info"><div class="label">Formation</div><div class="value">${app.formation}</div></div>
          <div class="info"><div class="label">Progression</div><div class="value">${app.progress}%</div></div>
          <div class="info"><div class="label">Score</div><div class="value">${app.score}</div></div>
          <div class="info"><div class="label">Statut</div><div class="value">${app.status}</div></div>
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const ActionButtons = ({ type }: { type: string }) => (
    <div className="flex gap-2">
      <button onClick={handlePrint} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all" title="Imprimer">
        <i className="fas fa-print text-slate-600 text-sm"></i>
      </button>
      <button onClick={() => handleDownload(type)} className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition-all" title="Télécharger CSV">
        <i className="fas fa-download text-blue-600 text-sm"></i>
      </button>
      <button onClick={() => handleDownload('excel')} className="p-2 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-all" title="Exporter Excel">
        <i className="fas fa-file-excel text-emerald-600 text-sm"></i>
      </button>
      <button onClick={() => handleShare(type)} className="p-2 bg-purple-100 hover:bg-purple-200 rounded-lg transition-all" title="Partager">
        <i className="fas fa-share-alt text-purple-600 text-sm"></i>
      </button>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: 'fa-th-large' },
    { id: 'formateurs', label: 'Formateurs', icon: 'fa-chalkboard-user' },
    { id: 'formations', label: 'Formations', icon: 'fa-book-open' },
    { id: 'apprenants', label: 'Apprenants', icon: 'fa-user-graduate' },
    { id: 'certificats', label: 'Certificats', icon: 'fa-certificate' },
    { id: 'ai', label: 'Analytics IA', icon: 'fa-brain' },
  ];

  return (
    <div className="min-h-screen bg-slate-100" ref={contentRef}>
      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowShareModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-900"><i className="fas fa-share-alt text-purple-600 mr-2"></i>Partager</h3>
                <button onClick={() => setShowShareModal(false)} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center">
                  <i className="fas fa-times text-slate-600"></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Lien de partage</label>
                <div className="flex">
                  <input type="text" value={shareLink} readOnly className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-l-lg text-sm" />
                  <button onClick={copyToClipboard} className={`px-4 py-3 font-bold text-sm rounded-r-lg transition-all ${copied ? 'bg-emerald-500 text-white' : 'bg-blue-900 text-white hover:bg-blue-800'}`}>
                    <i className={`fas ${copied ? 'fa-check' : 'fa-copy'} mr-2`}></i>{copied ? 'Copié!' : 'Copier'}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Partager via</label>
                <div className="grid grid-cols-3 gap-3">
                  <button onClick={shareViaEmail} className="p-4 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all flex flex-col items-center">
                    <i className="fas fa-envelope text-slate-600 text-xl mb-2"></i>
                    <span className="text-xs font-bold text-slate-600">Email</span>
                  </button>
                  <button onClick={shareViaWhatsApp} className="p-4 bg-emerald-100 hover:bg-emerald-200 rounded-xl transition-all flex flex-col items-center">
                    <i className="fab fa-whatsapp text-emerald-600 text-xl mb-2"></i>
                    <span className="text-xs font-bold text-emerald-600">WhatsApp</span>
                  </button>
                  <button onClick={() => { navigator.clipboard.writeText(shareLink); setCopied(true); }} className="p-4 bg-blue-100 hover:bg-blue-200 rounded-xl transition-all flex flex-col items-center">
                    <i className="fas fa-link text-blue-600 text-xl mb-2"></i>
                    <span className="text-xs font-bold text-blue-600">Lien</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white font-black text-sm">
              <i className="fas fa-handshake"></i>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-blue-900">Espace Partenaire</h1>
              <p className="text-xs text-slate-500">{partnerData.name}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <ActionButtons type="rapport" />
            <button onClick={onLogout} className="bg-red-600 hover:bg-red-700 text-white font-black py-2 px-4 rounded-lg text-xs uppercase tracking-widest transition-all ml-4">
              <i className="fas fa-sign-out-alt mr-2"></i> Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-slate-200 sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex overflow-x-auto scrollbar-hide">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`px-4 md:px-6 py-4 font-bold text-xs md:text-sm uppercase tracking-widest transition-all border-b-2 -mb-[2px] whitespace-nowrap ${
                  activeTab === tab.id ? 'border-purple-600 text-purple-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <i className={`fas ${tab.icon} mr-2`}></i>{tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl md:text-3xl font-black mb-2">Bienvenue, {partnerData.name} ! 🤝</h2>
              <p className="text-purple-100 font-medium">Tableau de bord complet de votre partenariat</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3"><i className="fas fa-chalkboard-user text-blue-600"></i></div>
                <p className="text-2xl font-black text-blue-900">{stats.formateurs}</p>
                <p className="text-xs text-slate-500 font-bold uppercase">Formateurs</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3"><i className="fas fa-book-open text-emerald-600"></i></div>
                <p className="text-2xl font-black text-emerald-600">{stats.formations}</p>
                <p className="text-xs text-slate-500 font-bold uppercase">Formations</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3"><i className="fas fa-user-graduate text-purple-600"></i></div>
                <p className="text-2xl font-black text-purple-600">{stats.apprenants}</p>
                <p className="text-xs text-slate-500 font-bold uppercase">Apprenants</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3"><i className="fas fa-certificate text-yellow-600"></i></div>
                <p className="text-2xl font-black text-yellow-600">{stats.certificats}</p>
                <p className="text-xs text-slate-500 font-bold uppercase">Certificats</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3"><i className="fas fa-chart-line text-red-600"></i></div>
                <p className="text-2xl font-black text-red-600">{stats.tauxReussite}%</p>
                <p className="text-xs text-slate-500 font-bold uppercase">Réussite</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3"><i className="fas fa-brain text-indigo-600"></i></div>
                <p className="text-2xl font-black text-indigo-600">{stats.scoreIA}%</p>
                <p className="text-xs text-slate-500 font-bold uppercase">Score IA</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-black text-slate-900">Top Formateurs</h3>
                  <ActionButtons type="formateurs" />
                </div>
                {formateurs.slice(0, 3).map(f => (
                  <div key={f.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center font-black text-purple-600 text-sm">{f.name.split(' ').map(n => n[0]).join('')}</div>
                      <div><p className="font-bold text-slate-900">{f.name}</p><p className="text-xs text-slate-500">{f.specialization}</p></div>
                    </div>
                    <div className="text-right"><p className="font-black text-yellow-500"><i className="fas fa-star mr-1"></i>{f.rating}</p><p className="text-xs text-slate-400">{f.students} apprenants</p></div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-black text-slate-900">Formations Actives</h3>
                  <ActionButtons type="formations" />
                </div>
                {formations.filter(f => f.status === 'En cours').slice(0, 3).map(f => (
                  <div key={f.id} className="py-3 border-b border-slate-100 last:border-0">
                    <div className="flex items-center justify-between mb-2"><p className="font-bold text-slate-900">{f.title}</p><span className="text-xs font-bold text-blue-600">{f.progress}%</span></div>
                    <div className="w-full bg-slate-200 rounded-full h-2"><div className="bg-blue-600 h-full rounded-full" style={{ width: `${f.progress}%` }}></div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Formateurs Tab */}
        {activeTab === 'formateurs' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-blue-900">Formateurs</h2>
                <p className="text-slate-500">Équipe pédagogique et performances</p>
              </div>
              <ActionButtons type="formateurs" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Total Formateurs</p>
                <h3 className="text-3xl font-black text-blue-900">{stats.formateurs}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Note Moyenne</p>
                <h3 className="text-3xl font-black text-yellow-500">4.65</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Cours Dispensés</p>
                <h3 className="text-3xl font-black text-emerald-600">11</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Heures Formation</p>
                <h3 className="text-3xl font-black text-purple-600">480h</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-black text-slate-900 text-sm">Formateur</th>
                    <th className="text-left py-4 px-6 font-black text-slate-900 text-sm">Spécialisation</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900 text-sm">Apprenants</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900 text-sm">Cours</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900 text-sm">Note</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {formateurs.map(f => (
                    <tr key={f.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center font-black text-purple-600 text-sm">{f.name.split(' ').map(n => n[0]).join('')}</div>
                          <span className="font-bold text-slate-900">{f.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-600">{f.specialization}</td>
                      <td className="py-4 px-6 text-center font-bold text-slate-900">{f.students}</td>
                      <td className="py-4 px-6 text-center font-bold text-slate-900">{f.courses}</td>
                      <td className="py-4 px-6 text-center"><span className="text-yellow-500 font-black"><i className="fas fa-star mr-1"></i>{f.rating}</span></td>
                      <td className="py-4 px-6 text-center">
                        <button onClick={() => {}} className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg mr-1"><i className="fas fa-eye text-blue-600 text-sm"></i></button>
                        <button onClick={() => downloadFormateur(f)} className="p-2 bg-emerald-100 hover:bg-emerald-200 rounded-lg"><i className="fas fa-download text-emerald-600 text-sm"></i></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Formations Tab */}
        {activeTab === 'formations' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-blue-900">Formations</h2>
                <p className="text-slate-500">Catalogue et progression des formations</p>
              </div>
              <ActionButtons type="formations" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Total Formations</p>
                <h3 className="text-3xl font-black text-blue-900">{stats.formations}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">En Cours</p>
                <h3 className="text-3xl font-black text-blue-600">{formations.filter(f => f.status === 'En cours').length}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Terminées</p>
                <h3 className="text-3xl font-black text-emerald-600">{formations.filter(f => f.status === 'Terminé').length}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Apprenants Inscrits</p>
                <h3 className="text-3xl font-black text-purple-600">{formations.reduce((sum, f) => sum + f.students, 0)}</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {formations.map(f => (
                <div key={f.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-black text-slate-900 mb-1">{f.title}</h3>
                      <p className="text-sm text-slate-500"><i className="fas fa-clock mr-2"></i>{f.duration}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${f.status === 'Terminé' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>{f.status}</span>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2"><span className="text-slate-600">Progression</span><span className="font-black text-blue-600">{f.progress}%</span></div>
                    <div className="w-full bg-slate-200 rounded-full h-3"><div className={`h-full rounded-full ${f.status === 'Terminé' ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${f.progress}%` }}></div></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600"><i className="fas fa-users mr-2"></i>{f.students} apprenants</span>
                    <div className="flex gap-2">
                      <button onClick={() => {}} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg"><i className="fas fa-eye text-slate-600 text-sm"></i></button>
                      <button onClick={() => downloadFormation(f)} className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg"><i className="fas fa-download text-blue-600 text-sm"></i></button>
                      <button onClick={() => shareFormation(f)} className="p-2 bg-purple-100 hover:bg-purple-200 rounded-lg"><i className="fas fa-share-alt text-purple-600 text-sm"></i></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Apprenants Tab */}
        {activeTab === 'apprenants' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-blue-900">Apprenants</h2>
                <p className="text-slate-500">Suivi et performances des apprenants</p>
              </div>
              <ActionButtons type="apprenants" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Total Apprenants</p>
                <h3 className="text-3xl font-black text-blue-900">{stats.apprenants}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Actifs</p>
                <h3 className="text-3xl font-black text-emerald-600">{apprenants.filter(a => a.status === 'Actif').length}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Certifiés</p>
                <h3 className="text-3xl font-black text-yellow-600">{apprenants.filter(a => a.status === 'Certifié').length}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Score Moyen</p>
                <h3 className="text-3xl font-black text-purple-600">{Math.round(apprenants.reduce((sum, a) => sum + a.score, 0) / apprenants.length)}</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-black text-slate-900 text-sm">Apprenant</th>
                    <th className="text-left py-4 px-6 font-black text-slate-900 text-sm">Formation</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900 text-sm">Progression</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900 text-sm">Score</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900 text-sm">Statut</th>
                    <th className="text-center py-4 px-6 font-black text-slate-900 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {apprenants.map(a => (
                    <tr key={a.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-black text-blue-600 text-sm">{a.name.split(' ').map(n => n[0]).join('')}</div>
                          <span className="font-bold text-slate-900">{a.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-600">{a.formation}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-20 bg-slate-200 rounded-full h-2"><div className="bg-blue-500 h-full rounded-full" style={{ width: `${a.progress}%` }}></div></div>
                          <span className="text-xs font-black text-blue-600">{a.progress}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center"><span className={`font-black ${a.score >= 90 ? 'text-emerald-600' : a.score >= 80 ? 'text-blue-600' : 'text-yellow-600'}`}>{a.score}</span></td>
                      <td className="py-4 px-6 text-center"><span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${a.status === 'Certifié' ? 'bg-yellow-100 text-yellow-700' : 'bg-emerald-100 text-emerald-700'}`}>{a.status}</span></td>
                      <td className="py-4 px-6 text-center">
                        <button onClick={() => {}} className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg mr-1"><i className="fas fa-eye text-blue-600 text-sm"></i></button>
                        <button onClick={() => downloadApprenant(a)} className="p-2 bg-emerald-100 hover:bg-emerald-200 rounded-lg mr-1"><i className="fas fa-download text-emerald-600 text-sm"></i></button>
                        <button onClick={() => printApprenant(a)} className="p-2 bg-purple-100 hover:bg-purple-200 rounded-lg"><i className="fas fa-print text-purple-600 text-sm"></i></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Certificats Tab */}
        {activeTab === 'certificats' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-blue-900">Certificats</h2>
                <p className="text-slate-500">Certifications délivrées et vérification</p>
              </div>
              <ActionButtons type="certificats" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Total Certificats</p>
                <h3 className="text-3xl font-black text-blue-900">{stats.certificats}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Ce Mois</p>
                <h3 className="text-3xl font-black text-emerald-600">{certificats.length}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Vérifiés</p>
                <h3 className="text-3xl font-black text-blue-600">{certificats.filter(c => c.verified).length}</h3>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-xs font-black uppercase mb-2">Taux Réussite</p>
                <h3 className="text-3xl font-black text-yellow-600">{stats.tauxReussite}%</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificats.map(c => (
                <div key={c.id} className="bg-white rounded-2xl p-6 border-2 border-yellow-200 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-100 rounded-bl-full flex items-end justify-start p-4">
                    <i className="fas fa-certificate text-yellow-500 text-2xl"></i>
                  </div>
                  <div className="relative">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-yellow-400 font-black">{c.learner.split(' ').map(n => n[0]).join('')}</div>
                      <div>
                        <h3 className="font-black text-slate-900">{c.learner}</h3>
                        <p className="text-sm text-slate-500">{c.formation}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div><p className="text-xs text-slate-400 uppercase font-bold">Date</p><p className="font-bold text-slate-900">{c.date}</p></div>
                      <div><p className="text-xs text-slate-400 uppercase font-bold">Note</p><p className="font-black text-emerald-600 text-lg">{c.grade}</p></div>
                      <div><p className="text-xs text-slate-400 uppercase font-bold">Statut</p><p className="text-emerald-600 font-bold"><i className="fas fa-check-circle mr-1"></i>Vérifié</p></div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => downloadCertificat(c)} className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg text-xs uppercase"><i className="fas fa-download mr-2"></i>Télécharger</button>
                      <button onClick={() => printCertificat(c)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded-lg text-xs uppercase"><i className="fas fa-print mr-2"></i>Imprimer</button>
                      <button onClick={() => shareCertificat(c)} className="p-2 bg-purple-100 hover:bg-purple-200 rounded-lg"><i className="fas fa-share-alt text-purple-600"></i></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Analytics Tab */}
        {activeTab === 'ai' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-blue-900">Analytics IA</h2>
                <p className="text-slate-500">Intelligence artificielle et analyses prédictives</p>
              </div>
              <ActionButtons type="analytics-ia" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {aiMetrics.map((metric, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-slate-500 text-xs font-black uppercase mb-2">{metric.label}</p>
                  <h3 className={`text-3xl font-black text-${metric.color}-600`}>{metric.value}%</h3>
                  <div className="w-full bg-slate-200 rounded-full h-2 mt-3">
                    <div className={`bg-${metric.color}-500 h-full rounded-full`} style={{ width: `${metric.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-black text-slate-900"><i className="fas fa-brain text-purple-500 mr-2"></i>Analyse des Compétences</h3>
                  <ActionButtons type="competences" />
                </div>
                <div className="space-y-4">
                  {['Développement Web', 'Data Science', 'Cloud Computing', 'Mobile Dev', 'UI/UX Design'].map((skill, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1"><span className="text-slate-700">{skill}</span><span className="font-black text-blue-600">{85 - i * 5}%</span></div>
                      <div className="w-full bg-slate-200 rounded-full h-3"><div className="bg-gradient-to-r from-purple-500 to-blue-500 h-full rounded-full" style={{ width: `${85 - i * 5}%` }}></div></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-black text-slate-900"><i className="fas fa-chart-pie text-emerald-500 mr-2"></i>Prédictions de Placement</h3>
                  <ActionButtons type="predictions" />
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                    <div className="flex items-center justify-between"><span className="font-bold text-emerald-800">Taux de placement prévu</span><span className="text-2xl font-black text-emerald-600">92%</span></div>
                    <p className="text-xs text-emerald-600 mt-1">+5% par rapport au trimestre précédent</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <div className="flex items-center justify-between"><span className="font-bold text-blue-800">Délai moyen d'insertion</span><span className="text-2xl font-black text-blue-600">45j</span></div>
                    <p className="text-xs text-blue-600 mt-1">-10 jours par rapport à la moyenne</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                    <div className="flex items-center justify-between"><span className="font-bold text-purple-800">Matching profil/emploi</span><span className="text-2xl font-black text-purple-600">89%</span></div>
                    <p className="text-xs text-purple-600 mt-1">Précision de l'algorithme IA</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-black mb-2"><i className="fas fa-robot mr-2"></i>Rapport IA Complet</h3>
                  <p className="text-indigo-100">Générez un rapport détaillé avec toutes les analyses et prédictions</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => handleDownload('analytics-ia')} className="bg-white text-indigo-600 font-black py-3 px-6 rounded-xl hover:bg-indigo-50 transition-all"><i className="fas fa-file-pdf mr-2"></i>PDF</button>
                  <button onClick={() => handleDownload('analytics-ia')} className="bg-white/20 text-white font-black py-3 px-6 rounded-xl hover:bg-white/30 transition-all"><i className="fas fa-file-excel mr-2"></i>Excel</button>
                  <button onClick={() => handleShare('analytics-ia')} className="bg-white/20 text-white font-black py-3 px-6 rounded-xl hover:bg-white/30 transition-all"><i className="fas fa-share-alt mr-2"></i>Partager</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PartnerDashboard;
