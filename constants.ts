
import { Learner, TrainingTrack, Cooperative, Testimonial } from './types';

export const TRAINING_TRACKS: TrainingTrack[] = [
  {
    id: 'track-1',
    title: 'Développement Web & IA',
    description: 'Conception d’applications modernes avec intégration de modèles de neurones.',
    careerPath: 'Développeur Fullstack Junior / Intégrateur IA',
    modules: [
      { id: 'm1', title: 'React & Ecosystem', duration: '40h' },
      { id: 'm2', title: 'Python for AI', duration: '60h' },
      { id: 'm3', title: 'Data Management', duration: '30h' }
    ]
  },
  {
    id: 'track-2',
    title: 'Gestion d’Entreprise Sociale',
    description: 'Maîtrise de la gestion des coopératives et de l’économie circulaire.',
    careerPath: 'Gestionnaire de Coopérative / Manager de Projet Impact',
    modules: [
      { id: 'm4', title: 'Comptabilité Analytique', duration: '50h' },
      { id: 'm5', title: 'Droit des Sociétés', duration: '40h' },
      { id: 'm6', title: 'Leadership & Team Building', duration: '20h' }
    ]
  }
];

export const MOCK_LEARNERS: Learner[] = [
  {
    id: '1',
    firstName: 'Amara',
    lastName: 'Koffi',
    age: 24,
    gender: 'F',
    educationLevel: 'Licence Informatique',
    recruitmentDate: '2023-10-15',
    currentTrackId: 'track-1',
    testResults: {
      softSkills: { communication: 85, adaptability: 90, teamwork: 75, problemSolving: 88, motivation: 95 },
      semanticAnalysis: "Candidate dotée d'une forte capacité d'abstraction et d'une passion marquée pour l'innovation technologique.",
      profileMatch: "Lead Developer",
      confidenceScore: 0.92
    },
    grades: { m1: 18, m2: 16.5, m3: 15 },
    observations: ['Excellente progression', 'Très proactive lors des ateliers'],
    psychotechnicalProgress: [60, 65, 78, 85, 92]
  },
  {
    id: '2',
    firstName: 'Jean',
    lastName: 'Dupont',
    age: 28,
    gender: 'M',
    educationLevel: 'BTS Gestion',
    recruitmentDate: '2023-11-02',
    currentTrackId: 'track-2',
    testResults: {
      softSkills: { communication: 92, adaptability: 70, teamwork: 95, problemSolving: 65, motivation: 80 },
      semanticAnalysis: "Profil orienté relationnel et gestion de groupe, idéal pour la coordination d'équipes.",
      profileMatch: "Manager de Coopérative",
      confidenceScore: 0.88
    },
    grades: { m4: 14, m5: 15, m6: 19 },
    observations: ['Besoin de travailler la rigueur technique', 'Naturellement leader'],
    psychotechnicalProgress: [50, 55, 62, 70, 75]
  }
];

export const MOCK_COOPERATIVES: Cooperative[] = [
  {
    id: 'coop-1',
    name: 'TechInAfrica',
    activityDescription: 'Solutions de maintenance informatique pour les PME locales.',
    members: ['1'],
    equipmentAllocated: ['10 Laptops', '1 Serveur NAS', 'Kit soudure'],
    services: ['Maintenance', 'Développement Web', 'Audit Sécurité'],
    website: 'https://techinafrica.example.com',
    socials: { linkedin: '#', facebook: '#' }
  }
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Amara Koffi',
    role: 'Apprenante',
    content: "FORM'EMPLOI m'a permis de transformer ma passion pour le code en un véritable métier.",
    imageUrl: 'https://picsum.photos/200/200?random=1'
  },
  {
    id: 't2',
    author: 'M. Soro',
    role: 'Formateur',
    content: "L'IA nous aide à identifier des talents que nous n'aurions pas remarqués sans l'analyse sémantique.",
    imageUrl: 'https://picsum.photos/200/200?random=2'
  }
];
