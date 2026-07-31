import React, { useState } from 'react';
import { Heart, Sparkles, Shield, AlertTriangle, Phone, RefreshCw, Eraser, BookOpen } from 'lucide-react';

export const MentalWellnessCoach: React.FC = () => {
  const [breathingStep, setBreathingStep] = useState(0);
  const [activeTimer, setActiveTimer] = useState(false);
  const [seconds, setSeconds] = useState(4);
  const [phaseText, setPhaseText] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');

  React.useEffect(() => {
    let timer: any;
    if (activeTimer) {
      timer = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            if (phaseText === 'Inhale') {
              setPhaseText('Hold');
              return 7;
            } else if (phaseText === 'Hold') {
              setPhaseText('Exhale');
              return 8;
            } else {
              setPhaseText('Inhale');
              return 4;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeTimer, phaseText]);

  const toggleBreathing = () => {
    setActiveTimer(!activeTimer);
    setSeconds(4);
    setPhaseText('Inhale');
  };

  return (
    <div className="bg-parchment-texture border border-[#E2D9C8] rounded-2xl p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-amber-900/10">
        <div className="p-3 bg-rose-900/10 text-rose-900 rounded-xl border border-rose-900/20">
          <Heart className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-serif-heading text-slate-900 flex items-center gap-2">
            Mental Wellness & Focus Coach
          </h2>
          <p className="text-xs text-slate-600">
            De-stress exam anxiety, arrear backlog fear, & placement burnout with 4-7-8 breathing & micro-goal focus
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Breathing Circle Widget */}
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center flex flex-col items-center justify-center">
          <div
            className={`w-36 h-36 rounded-full flex flex-col items-center justify-center transition-all duration-700 shadow-lg ${
              phaseText === 'Inhale'
                ? 'bg-rose-100 text-rose-900 border-4 border-rose-800 scale-110'
                : phaseText === 'Hold'
                ? 'bg-amber-100 text-amber-900 border-4 border-amber-800 scale-100'
                : 'bg-emerald-100 text-emerald-900 border-4 border-emerald-800 scale-90'
            }`}
          >
            <span className="text-3xl font-black font-serif-heading">{seconds}s</span>
            <span className="text-xs font-bold uppercase tracking-wider">{phaseText}</span>
          </div>

          <h3 className="font-bold text-base font-serif-heading text-slate-900 mt-4">4-7-8 Calming Breath Technique</h3>
          <p className="text-xs text-slate-600 mt-1 mb-4 max-w-xs">
            Inhale for 4s, Hold for 7s, Exhale slowly for 8s. Science-backed for exam stress reduction.
          </p>

          <button
            onClick={toggleBreathing}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
              activeTimer
                ? 'bg-slate-200 text-slate-800'
                : 'bg-rose-900 hover:bg-rose-950 text-white'
            }`}
          >
            {activeTimer ? 'Pause Breathing' : 'Start 4-7-8 Calming Session'}
          </button>
        </div>

        {/* Mindset Micro-Tips & Helplines */}
        <div className="space-y-4">
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
            <h4 className="font-bold text-xs text-amber-950 uppercase tracking-wide flex items-center gap-1.5 font-serif-heading">
              <Sparkles className="w-4 h-4 text-amber-800" /> Eraser Protocol: Mindset Reset Tips
            </h4>
            <ul className="text-xs text-slate-800 space-y-2 font-sans">
              <li>• <strong>One Micro-Step Rule:</strong> Don't try to solve all 5 units of Anna Univ arrear at once. Focus on 1 derivation right now.</li>
              <li>• <strong>Sleep Over All-Nighters:</strong> Science shows 6+ hours sleep improves memory retention in Public & Gate exams by 35%.</li>
              <li>• <strong>Reframe Backlogs:</strong> An arrear is not the end of your career. Zoho, TCS, & thousands of startups hire based on practical coding skills, not backlogs.</li>
            </ul>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl text-xs space-y-2 border border-slate-200">
            <div className="font-bold text-slate-900 flex items-center gap-1.5 font-serif-heading">
              <Phone className="w-4 h-4 text-emerald-700" /> Official Support Helplines (Tamil Nadu)
            </div>
            <div className="text-slate-700 space-y-1 font-medium">
              <div>• <strong>TN Govt Student Mental Health Line:</strong> <span className="font-mono text-emerald-800 font-bold">104</span></div>
              <div>• <strong>Tele-MANAS National Helpline:</strong> <span className="font-mono text-emerald-800 font-bold">14416</span></div>
              <div>• <strong>iCall Student Counseling (TISS):</strong> <span className="font-mono text-emerald-800 font-bold">9152987821</span></div>
            </div>
            <div className="text-2xs text-slate-500 mt-1 italic">
              Note: AI Mentor provides pedagogical support & coaching. For acute clinical anxiety, please contact your institutional counselor or helpline 104.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
