
export interface Learner {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: 'M' | 'F' | 'O';
  educationLevel: string;
  recruitmentDate: string;
  currentTrackId: string;
  testResults: AIEvaluation;
  grades: Record<string, number>; // courseId -> grade
  observations: string[];
  psychotechnicalProgress: number[];
}

export interface AIEvaluation {
  softSkills: {
    communication: number;
    adaptability: number;
    teamwork: number;
    problemSolving: number;
    motivation: number;
  };
  semanticAnalysis: string;
  profileMatch: string; // Job title predicted by AI
  confidenceScore: number;
}

export interface TrainingTrack {
  id: string;
  title: string;
  description: string;
  careerPath: string;
  modules: Module[];
}

export interface Module {
  id: string;
  title: string;
  duration: string;
}

export interface Cooperative {
  id: string;
  name: string;
  activityDescription: string;
  members: string[]; // learner IDs
  equipmentAllocated: string[];
  services: string[];
  website?: string;
  socials: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  imageUrl: string;
}
