import React from 'react';
import { UserProfile, PersonaType, BoardUnivType, SkillLevel, LanguagePref, MentalState } from '../types';
import { User, Target, Clock, BookOpen, Sparkles, AlertCircle } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = React.useState<UserProfile>(profile);

  React.useEffect(() => {
    setFormData(profile);
  }, [profile]);

  if (!isOpen) return null;

  const handleChange = (field: keyof UserProfile, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full p-6 my-8 transition-all">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/10 text-amber-600 rounded-xl">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">TN Student Profile Setup</h2>
              <p className="text-xs text-slate-5-00 text-slate-500 dark:text-slate-400">
                Tailors AI Mentoring to Samacheer Kalvi, Anna Univ (R2021/17), TCS/Zoho hiring, & TNEA
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-semibold p-1.5"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Persona */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Academic Persona / Level
              </label>
              <select
                value={formData.persona}
                onChange={(e) => handleChange('persona', e.target.value as PersonaType)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="School_6_10">School (Classes 6-10 Samacheer/CBSE)</option>
                <option value="School_11_12">School (Classes 11-12 State Board/CBSE)</option>
                <option value="College_Engg">Engineering (Anna Univ / Deemed B.E/B.Tech)</option>
                <option value="College_Arts_Sci_Com">College (Arts, Science, Commerce, BCA, B.Sc)</option>
                <option value="College_Med_Law_MBA">Professional (MBBS, Law, MBA, MCA, Poly)</option>
                <option value="Placement_Aspirant">Placement Aspirant (3rd/4th Yr / Fresher)</option>
                <option value="Competitive_Exam">Competitive Aspirant (TANCET/GATE/TNPSC)</option>
                <option value="Hackathon_Startup">Hackathon / SIH / Startup Innovator</option>
              </select>
            </div>

            {/* Board / University */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Board / University
              </label>
              <select
                value={formData.board_university}
                onChange={(e) => handleChange('board_university', e.target.value as BoardUnivType)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="TN_State_Board">TN State Board (Samacheer Kalvi)</option>
                <option value="Anna_Univ_Reg_2021">Anna University (Regulation 2021 CBCS)</option>
                <option value="Anna_Univ_Reg_2017">Anna University (Regulation 2017)</option>
                <option value="CBSE">CBSE Board</option>
                <option value="Matric">Matriculation</option>
                <option value="Deemed_Univ">Deemed / Autonomous (VIT/SRM/SSN/PSG/Loyola)</option>
                <option value="TNMGRMU">TN MGR Medical Univ / Ambedkar Law</option>
                <option value="Other">Other University / Board</option>
              </select>
            </div>

            {/* Department / Stream */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Stream / Dept / Subject Group
              </label>
              <input
                type="text"
                placeholder="e.g. Bio-Maths, CSE (AI & ML), ECE, Mechanical, B.Com CA"
                value={formData.stream_dept}
                onChange={(e) => handleChange('stream_dept', e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            {/* Current Semester / Grade */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Current Semester / Grade Year
              </label>
              <input
                type="text"
                placeholder="e.g., 6th Sem B.E (CGPA 8.2), 12th Std, 2024 Passout"
                value={formData.current_sem_grade}
                onChange={(e) => handleChange('current_sem_grade', e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Target Goal */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-amber-500" /> Target Goal
              </label>
              <input
                type="text"
                placeholder="e.g. TCS Ninja 2025, 580/600 in 12th, Zoho Tenkasi, GATE CS < 500"
                value={formData.target_goal}
                onChange={(e) => handleChange('target_goal', e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            {/* Time Horizon */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-500" /> Time Horizon
              </label>
              <input
                type="text"
                placeholder="e.g., 30 Days, 6 Months, 1 Year"
                value={formData.time_horizon}
                onChange={(e) => handleChange('time_horizon', e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {/* Language Pref */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Language Mode
              </label>
              <select
                value={formData.language_pref}
                onChange={(e) => handleChange('language_pref', e.target.value as LanguagePref)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="English">English (Clear Academic & Tech)</option>
                <option value="Tanglish">Tanglish (Tamil + English Context)</option>
                <option value="Tamil">Tamil (தமிழ் விளக்கம்)</option>
              </select>
            </div>

            {/* Skill Level */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Current Skill Level
              </label>
              <select
                value={formData.skill_level}
                onChange={(e) => handleChange('skill_level', e.target.value as SkillLevel)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="Novice">Novice (Zero Base)</option>
                <option value="Beginner">Beginner (Basic Knowledge)</option>
                <option value="Intermediate">Intermediate (Practicing Qs)</option>
                <option value="Advanced">Advanced (High Cutoff Aspirant)</option>
                <option value="Expert">Expert (Competitive Tier)</option>
              </select>
            </div>

            {/* Mental State */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Current Mental State
              </label>
              <select
                value={formData.mental_state}
                onChange={(e) => handleChange('mental_state', e.target.value as MentalState)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="Confident">Confident & Ready</option>
                <option value="Motivated">Motivated & Focused</option>
                <option value="Anxious">Anxious / Exam Stress</option>
                <option value="Burnout">Burnout / Exhausted</option>
                <option value="Lost">Lost / Need Direction</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Weak Areas */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Weak Areas (Comma Separated)
              </label>
              <input
                type="text"
                placeholder="e.g., Organic Derivations, Java Recursion, Aptitude Speed, Physics 5-marks"
                value={formData.weak_areas.join(', ')}
                onChange={(e) =>
                  handleChange(
                    'weak_areas',
                    e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                  )
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            {/* Strong Areas */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Strong Areas (Comma Separated)
              </label>
              <input
                type="text"
                placeholder="e.g., Python Basics, Electrostatics, English Verbal, SQL"
                value={formData.strong_areas.join(', ')}
                onChange={(e) =>
                  handleChange(
                    'strong_areas',
                    e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                  )
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1">
              <Sparkles className="w-4 h-4" /> Context saved locally for AI Mentoring session
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow-md transition-all"
              >
                Save Profile & Adapt AI
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
