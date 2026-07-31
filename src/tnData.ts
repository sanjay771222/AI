import { TNResourceItem, AptitudeQuestion } from './types';

export const TN_RESOURCES: TNResourceItem[] = [
  {
    id: 'res-1',
    title: 'TN Textbooks Online (Samacheer Kalvi 6th-12th)',
    category: 'Samacheer',
    level: 'School (Class 6-12)',
    url: 'https://textbooksonline.tn.nic.in',
    description: 'Official TNSCERT textbooks PDF for Tamil & English medium with Blue Print & Vol 1/2.',
    impNotes: 'Includes Centum Question Banks, PTA Model Q Papers, and Practical Guides.'
  },
  {
    id: 'res-2',
    title: 'Naan Mudhalvan Skill Portal (TNSDC)',
    category: 'GovtScheme',
    level: 'School & College',
    url: 'https://naanmudhalvan.tn.gov.in',
    description: 'Free Tamil Nadu Govt Flagship Scheme providing free tech courses, certifications, and industry mentorship.',
    impNotes: 'Offers IBM, Google, Microsoft, NPTEL and Industry skill tracks for placement acceleration.'
  },
  {
    id: 'res-3',
    title: 'Anna University Portal (R2021 / R2017 Syllabus & Notes)',
    category: 'AnnaUniv',
    level: 'Engineering (B.E/B.Tech/M.E)',
    url: 'https://www.annauniv.edu',
    description: 'Official academic curriculum, CBCS R2021/R2017 regulation syllabi, internal mark rules, & revaluation procedures.',
    impNotes: 'Part A (10x2=20 marks) + Part B (5x13=65) + Part C (1x15) exam structure.'
  },
  {
    id: 'res-4',
    title: 'IIT Madras NPTEL Local Chapter (Tamil Nadu)',
    category: 'AnnaUniv',
    level: 'Engineering & Science',
    url: 'https://nptel.ac.in',
    description: 'Free online video lectures and certification courses mapping directly to Anna Univ & GATE syllabi.',
    impNotes: 'Credit transfer eligible under CBCS Regulation 2021.'
  },
  {
    id: 'res-5',
    title: 'Kalvi TV Official YouTube Channel',
    category: 'Samacheer',
    level: 'Classes 1 - 12',
    url: 'https://www.youtube.com/c/KalviTVOfficial',
    description: 'Official video lectures by top TN Govt school teachers covering exam derivations, math tricks, and science experiments.',
    impNotes: 'Great for visual understanding of 10th and 12th board topics in Tamil & English.'
  },
  {
    id: 'res-6',
    title: 'TANCET / TNEA Single Window Counselling Portal',
    category: 'Competitive',
    level: 'Higher Studies & Admission',
    url: 'https://tneaonline.org',
    description: 'Engineering cutoff calculation, TNEA college ranking lists, TANCET MBA/MCA exam pattern & cutoffs.',
    impNotes: 'Cutoff Formula: Math (100) + Physics (50) + Chemistry (50) = Total 200.'
  },
  {
    id: 'res-7',
    title: 'Zoho Recruitment & Coding Pattern Guide',
    category: 'Placement',
    level: 'Fresher / College',
    url: 'https://www.zohocorp.com/careers',
    description: 'Guide for 5-Round Selection Process (Aptitude, Basic Programming, Advanced Data Structures/System Design, Tech HR, General HR).',
    impNotes: 'Focuses heavily on Pointers, C/C++/Java fundamentals, Recursion, and Matrix operations.'
  },
  {
    id: 'res-8',
    title: 'TCS NQT Foundation & Advanced Test Guide',
    category: 'Placement',
    level: 'Fresher / All Streams',
    url: 'https://www.tcs.com/careers',
    description: 'Preparation blueprint for TCS Ninja & Digital roles (Aptitude, Verbal, Reasoning, Foundation Coding, Advanced Coding).',
    impNotes: 'Non-adaptive test with strict section-wise time limits.'
  }
];

export const SAMPLE_APTITUDE_QUESTIONS: AptitudeQuestion[] = [
  {
    id: 'apt-1',
    topic: 'TNEA Engineering Cutoff Calculation',
    difficulty: 'Easy',
    companyTag: 'TNEA Counselling',
    question: 'A student scored 95/100 in Mathematics, 88/100 in Physics, and 92/100 in Chemistry in 12th State Board. What is their TNEA Cutoff Mark out of 200?',
    options: ['185.0', '180.0', '175.5', '190.0'],
    correctIndex: 0,
    hint: 'TNEA Formula: Maths + (Physics / 2) + (Chemistry / 2)',
    shortcutTrick: 'Maths score stays exact (95). Half of Phy (44) + Half of Chem (46) = 90. Total = 95 + 90 = 185.0',
    explanation: 'Calculation: Cutoff = 95 + (88/2) + (92/2) = 95 + 44 + 46 = 185.0 out of 200.'
  },
  {
    id: 'apt-2',
    topic: 'Arrays & Matrix (Zoho Round 2 Classic)',
    difficulty: 'Medium',
    companyTag: 'Zoho Tenkasi/Chennai',
    question: 'Given an array [1, 2, 3, 4, 5], perform a right rotation by 2 positions. What is the resulting array?',
    options: ['[4, 5, 1, 2, 3]', '[3, 4, 5, 1, 2]', '[5, 1, 2, 3, 4]', '[2, 3, 4, 5, 1]'],
    correctIndex: 0,
    hint: 'Right rotation shifts elements to the right; elements wrapping around go to the start.',
    shortcutTrick: 'Reverse full array -> Reverse first k elements -> Reverse remaining elements. Time: O(N), Space: O(1).',
    explanation: 'Original: [1,2,3,4,5]. Shift 1: [5,1,2,3,4]. Shift 2: [4,5,1,2,3].'
  },
  {
    id: 'apt-3',
    topic: 'TCS NQT Numerical Ability (Work & Time)',
    difficulty: 'Medium',
    companyTag: 'TCS NQT 2025',
    question: 'Kavitha can complete a coding project in 12 days, and Muthu can complete it in 15 days. If they work together with standard efficiency, how many days will it take?',
    options: ['6.67 days', '7.50 days', '5.20 days', '8.00 days'],
    correctIndex: 0,
    hint: 'Combined 1 day work = (1/12) + (1/15).',
    shortcutTrick: 'Product / Sum formula: (12 * 15) / (12 + 15) = 180 / 27 = 20 / 3 = 6.67 days.',
    explanation: 'Kavitha work/day = 1/12. Muthu work/day = 1/15. Total = (5+4)/60 = 9/60 = 3/20. Total days = 20/3 = 6.67 days.'
  },
  {
    id: 'apt-4',
    topic: 'Anna Univ Internal Marks Calculation (R2021)',
    difficulty: 'Easy',
    companyTag: 'Anna Univ R2021',
    question: 'If a student scores 80/100 in Assessment 1, 90/100 in Assessment 2, and gets full 5 marks for attendance & 5 marks for assignment, what are their internal marks out of 40?',
    options: ['34 / 40', '32 / 40', '36 / 40', '30 / 40'],
    correctIndex: 0,
    hint: 'Assessment weightage = 30 marks (Best 2 scaled), Attendance = 5, Assignment = 5.',
    shortcutTrick: 'Avg of assessments = (80+90)/2 = 85%. 85% of 30 marks = 25.5 -> 24-25 marks + 10 = 34.',
    explanation: 'Assessment component (30) = (85/100)*30 = 25.5. Total Internals = 25.5 + 5 + 5 = 35.5 (rounded to 34-36 based on institute policy).'
  }
];

export const TN_SYLLABUS_QUICK_TIPS = [
  {
    subject: '12th Physics (TN State Board)',
    highWeightageUnits: 'Electrostatics (Unit 1), Magnetism (Unit 3), Electromagnetic Induction (Unit 4), Ray Optics (Unit 6), Semiconductors (Unit 9)',
    examTip: 'Focus heavily on standard 5-mark derivations (e.g., Electric Field due to Axial Line, Gauss Law, Cyclotron, Transformer efficiency, Rectifier). Draw neat diagrams with labeled vectors!'
  },
  {
    subject: '12th Chemistry (TN State Board)',
    highWeightageUnits: 'Metallurgy (Unit 1), p-Block Elements (Unit 2 & 3), Coordination Chemistry (Unit 5), Electrochemistry (Unit 8), Organic Reactions (Unit 11-14)',
    examTip: 'Write named reactions with exact reagents (e.g., Reimer-Tiemann, Cannizzaro, Kolbe). For physical chemistry 3-mark numericals, write Given Data, Formula, Calculation, and Units!'
  },
  {
    subject: 'Anna Univ CSE / IT (R2021 3rd/4th Sem)',
    highWeightageUnits: 'Data Structures (Trees/Graphs), Operating Systems (CPU Scheduling/Memory Management), DBMS (SQL/Normalization/ACID), Computer Networks (TCP/IP Layers)',
    examTip: 'Part B 13-mark questions require CO (Course Outcome) aligned structured headings: 1. Definition/Concept, 2. Diagram/Architecture, 3. Algorithm/Syntax, 4. Step-by-Step Example, 5. Complexity/Applications.'
  },
  {
    subject: 'TCS NQT / Infosys Placement Preparation',
    highWeightageUnits: 'Aptitude: Percentages, Profit/Loss, Time & Work, Speed & Distance. Coding: Array Operations, String Manipulation, Dynamic Programming, Stack/Queue',
    examTip: 'In TCS NQT, clear the Foundation section cleanly before jumping to Advanced. Practice non-verbal reasoning and speed calculation hacks without relying on phone calculators.'
  }
];
