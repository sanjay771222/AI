import React, { useState } from 'react';
import { UserProfile } from './types';
import { ChatInterface } from './components/ChatInterface';
import { RoadmapGenerator } from './components/RoadmapGenerator';
import { ResumeAnalyzer } from './components/ResumeAnalyzer';
import { HackathonMentor } from './components/HackathonMentor';
import { AptitudeAndResourcesHub } from './components/AptitudeAndResourcesHub';
import { MockInterviewEngine } from './components/MockInterviewEngine';
import { MentalWellnessCoach } from './components/MentalWellnessCoach';
import { AdminConsole } from './components/AdminConsole';
import { ProfileModal } from './components/ProfileModal';
import {
  BookOpen,
  Book,
  Compass,
  Ruler,
  Pencil,
  PenTool,
  Eraser,
  GraduationCap,
  User,
  Sparkles,
  Award,
  Heart,
  StickyNote,
  Paperclip,
  Bookmark,
  Shield
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'chat' | 'roadmap' | 'resume' | 'hackathon' | 'aptitude' | 'interview' | 'wellness' | 'admin'
  >('chat');

  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    user_id: 'tn-user-1',
    persona: 'College_Engg',
    board_university: 'Anna_Univ_Reg_2021',
    stream_dept: 'CSE (AI & ML)',
    current_sem_grade: '6th Sem B.E (CGPA 8.4)',
    skill_level: 'Intermediate',
    target_goal: 'TCS Digital Offer & Zoho Tenkasi Software Developer 2025',
    time_horizon: '30 Days',
    language_pref: 'English',
    weak_areas: ['Dynamic Programming', 'Organic Derivations', 'Aptitude Speed'],
    strong_areas: ['Python', 'SQL', 'Data Structures', 'React'],
    resume_analyzed: false,
    mental_state: 'Motivated',
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-800 flex flex-col font-sans selection:bg-amber-200 selection:text-slate-900 bg-notebook-pattern">
      {/* Top Academic Leather Header */}
      <header className="sticky top-0 z-40 bg-slate-900 text-amber-50 shadow-md border-b-2 border-amber-600/40 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl shadow-inner text-amber-100 ring-2 ring-amber-400/30 flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white font-serif-heading">
                  TN AI Student Success Desk
                </h1>
                <span className="text-2xs bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  Academic Edition
                </span>
              </div>
              <p className="text-xs text-slate-300 hidden sm:block">
                School (Samacheer/CBSE) • Anna Univ (R2021/17) • TCS/Zoho Placements • TANCET/GATE • Hackathons
              </p>
            </div>
          </div>

          {/* Student Profile Quick Badge */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setProfileModalOpen(true)}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-100 border border-amber-500/30 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-xs group"
            >
              <User className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>
                {userProfile.persona.replace('_', ' ')} ({userProfile.language_pref})
              </span>
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {/* Academic Study Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#E2D9C8]">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
              activeTab === 'chat'
                ? 'bg-amber-800 text-white border-amber-900 shadow-md ring-2 ring-amber-700/30'
                : 'bg-white text-slate-700 hover:bg-amber-50/60 border-[#E2D9C8]'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-300" /> 9-Step AI Mentor
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
              activeTab === 'roadmap'
                ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-emerald-700/30'
                : 'bg-white text-slate-700 hover:bg-amber-50/60 border-[#E2D9C8]'
            }`}
          >
            <Compass className="w-4 h-4 text-emerald-300" /> Dynamic TN Roadmap
          </button>

          <button
            onClick={() => setActiveTab('resume')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
              activeTab === 'resume'
                ? 'bg-blue-800 text-white border-blue-900 shadow-md ring-2 ring-blue-700/30'
                : 'bg-white text-slate-700 hover:bg-amber-50/60 border-[#E2D9C8]'
            }`}
          >
            <Ruler className="w-4 h-4 text-blue-300" /> Resume ATS Evaluator
          </button>

          <button
            onClick={() => setActiveTab('interview')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
              activeTab === 'interview'
                ? 'bg-indigo-800 text-white border-indigo-900 shadow-md ring-2 ring-indigo-700/30'
                : 'bg-white text-slate-700 hover:bg-amber-50/60 border-[#E2D9C8]'
            }`}
          >
            <Pencil className="w-4 h-4 text-indigo-300" /> Mock Viva & Interview
          </button>

          <button
            onClick={() => setActiveTab('hackathon')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
              activeTab === 'hackathon'
                ? 'bg-purple-800 text-white border-purple-900 shadow-md ring-2 ring-purple-700/30'
                : 'bg-white text-slate-700 hover:bg-amber-50/60 border-[#E2D9C8]'
            }`}
          >
            <PenTool className="w-4 h-4 text-purple-300" /> Hackathon & Pitch Mentor
          </button>

          <button
            onClick={() => setActiveTab('aptitude')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
              activeTab === 'aptitude'
                ? 'bg-amber-900 text-white border-amber-950 shadow-md ring-2 ring-amber-800/30'
                : 'bg-white text-slate-700 hover:bg-amber-50/60 border-[#E2D9C8]'
            }`}
          >
            <Book className="w-4 h-4 text-amber-300" /> TN Portals & Aptitude
          </button>

          <button
            onClick={() => setActiveTab('wellness')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
              activeTab === 'wellness'
                ? 'bg-rose-800 text-white border-rose-900 shadow-md ring-2 ring-rose-700/30'
                : 'bg-white text-slate-700 hover:bg-amber-50/60 border-[#E2D9C8]'
            }`}
          >
            <Eraser className="w-4 h-4 text-rose-300" /> De-Stress & Wellness
          </button>

          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
              activeTab === 'admin'
                ? 'bg-slate-900 text-amber-300 border-slate-950 shadow-md ring-2 ring-amber-500/30'
                : 'bg-white text-slate-700 hover:bg-amber-50/60 border-[#E2D9C8]'
            }`}
          >
            <Shield className="w-4 h-4 text-amber-400" /> Admin Console
          </button>
        </div>

        {/* Active Study Module Render */}
        <div className="transition-all duration-300">
          {activeTab === 'chat' && <ChatInterface userProfile={userProfile} />}
          {activeTab === 'roadmap' && <RoadmapGenerator userProfile={userProfile} />}
          {activeTab === 'resume' && <ResumeAnalyzer />}
          {activeTab === 'interview' && <MockInterviewEngine />}
          {activeTab === 'hackathon' && <HackathonMentor />}
          {activeTab === 'aptitude' && <AptitudeAndResourcesHub />}
          {activeTab === 'wellness' && <MentalWellnessCoach />}
          {activeTab === 'admin' && <AdminConsole />}
        </div>
      </main>

      {/* Academic Footer */}
      <footer className="border-t border-slate-300 bg-white py-4 text-center text-xs text-slate-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between px-4 gap-2">
          <span className="flex items-center gap-1.5 font-serif-heading font-semibold">
            <Bookmark className="w-4 h-4 text-amber-700" /> TN AI Student Success Desk • SCERT, Anna Univ R2021/17 & Tier-1 Placement Mentoring
          </span>
          <span className="text-amber-800 font-medium">Powered by Google Gemini 3.6 Flash</span>
        </div>
      </footer>

      {/* Profile Setup Modal */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        profile={userProfile}
        onSaveProfile={(updated) => setUserProfile(updated)}
      />
    </div>
  );
}
