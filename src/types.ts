export type PersonaType = 
  | 'School_6_10'
  | 'School_11_12'
  | 'College_Engg'
  | 'College_Arts_Sci_Com'
  | 'College_Med_Law_MBA'
  | 'Fresher'
  | 'Placement_Aspirant'
  | 'Competitive_Exam'
  | 'Hackathon_Startup';

export type BoardUnivType = 
  | 'TN_State_Board'
  | 'CBSE'
  | 'ICSE'
  | 'Matric'
  | 'Anna_Univ_Reg_2021'
  | 'Anna_Univ_Reg_2017'
  | 'Deemed_Univ'
  | 'TNPESU'
  | 'TNMGRMU'
  | 'Other';

export type LanguagePref = 'English' | 'Tanglish' | 'Tamil';

export type SkillLevel = 'Novice' | 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type MentalState = 'Confident' | 'Anxious' | 'Burnout' | 'Motivated' | 'Lost';

export interface UserProfile {
  user_id: string;
  persona: PersonaType;
  board_university: BoardUnivType;
  stream_dept: string;
  current_sem_grade: string;
  skill_level: SkillLevel;
  target_goal: string;
  time_horizon: string;
  language_pref: LanguagePref;
  weak_areas: string[];
  strong_areas: string[];
  resume_analyzed: boolean;
  mental_state: MentalState;
}

export interface Universal9Steps {
  simpleExplanation: string;
  detailedExplanation: string;
  realLifeExample: string;
  commonMistakes: string[];
  predictedQuestions: {
    basic: string;
    applied: string;
    advanced: string;
  };
  practiceQuestions: {
    easy: string;
    medium: string;
    hard: string;
  };
  proTips: string[];
  summaryTakeaways: string[];
  nextLearningStep: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'mentor';
  text: string;
  parsedSteps?: Universal9Steps;
  timestamp: string;
  category?: 'academic' | 'coding' | 'placement' | 'roadmap' | 'resume' | 'hackathon' | 'wellness' | 'aptitude';
}

export interface RoadmapItem {
  dayOrPeriod: string;
  topic: string;
  resourceLink: string;
  targetOutput: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  tnContextNote?: string;
}

export interface RoadmapPlan {
  title: string;
  goal: string;
  timeHorizon: string;
  totalDays: number;
  items: RoadmapItem[];
}

export interface ResumeAnalysisResult {
  atsScore: number;
  skillsFound: string[];
  missingSkills: string[];
  targetRoleMatch: string;
  predictedQuestions: {
    technical: string[];
    behavioral: string[];
    projectDeepDive: string[];
  };
  thirtyDayPlan: string[];
  overallFeedback: string;
}

export interface InterviewQuestion {
  question: string;
  category: 'technical' | 'behavioral' | 'project';
  userAnswer?: string;
  score?: number;
  feedback?: string;
  idealAnswer?: string;
}

export interface MockInterviewState {
  role: string;
  companyTarget: string;
  questions: InterviewQuestion[];
  currentIndex: number;
  isComplete: boolean;
  overallScore: number;
  summaryFeedback: string;
}

export interface HackathonValidationResult {
  ideaTitle: string;
  isPainkiller: boolean;
  painkillerReason: string;
  noveltyScore: number;
  techStackScore: number;
  impactScore: number;
  feasiabilityScore: number;
  presentationScore: number;
  totalScore: number;
  usp: string;
  suggestedTechStack: {
    frontend: string;
    backend: string;
    database: string;
    aiOrSpecial: string;
    rationale: string;
  };
  prototype5DayPlan: string[];
  pitchDeckStructure: string[];
}

export interface AptitudeQuestion {
  id: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  companyTag?: string; // TCS, Zoho, Infosys, GATE, TANCET
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  shortcutTrick: string;
  explanation: string;
}

export interface TNResourceItem {
  id: string;
  title: string;
  category: 'Samacheer' | 'AnnaUniv' | 'Placement' | 'Competitive' | 'GovtScheme';
  level: string;
  url: string;
  description: string;
  impNotes?: string;
}
