import React, { useState } from 'react';
import { HackathonValidationResult } from '../types';
import { Rocket, Target, Cpu, Award, Layers, CheckCircle, RefreshCw, Sparkles, Compass, Pencil, PenTool } from 'lucide-react';

export const HackathonMentor: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [theme, setTheme] = useState('Smart City / TN Naan Mudhalvan Innovation / SIH 2025');
  const [targetMarket, setTargetMarket] = useState('Tamil Nadu Local Hubs & PAN India');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HackathonValidationResult | null>(null);

  const handleValidate = async () => {
    if (!idea.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/validate-hackathon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, theme, targetMarket }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Hackathon Validation Error', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-parchment-texture border border-[#E2D9C8] rounded-2xl p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-amber-900/10">
        <div className="p-3 bg-purple-900/10 text-purple-900 rounded-xl border border-purple-900/20">
          <PenTool className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-serif-heading text-slate-900 flex items-center gap-2">
            Hackathon & Innovation Proposal Mentor
          </h2>
          <p className="text-xs text-slate-600">
            Draft, sharpen & validate Painkiller vs. Vitamin ideas for SIH, Naan Mudhalvan, & TiE with jury precision
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            Describe Project Idea & Problem Statement 📝
          </label>
          <textarea
            rows={4}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="e.g. An AI mobile app that analyzes plant crop diseases for Salem mango farmers in Tanglish with real-time audio voice guidance."
            className="w-full text-sm rounded-lg border border-slate-300 bg-slate-50 p-3 text-slate-900 outline-none focus:ring-2 focus:ring-purple-700 focus:bg-white"
          />
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              Hackathon Theme / Track 🏆
            </label>
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="e.g. Smart Agriculture, FinTech, SIH 2025"
              className="w-full text-sm rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none focus:ring-2 focus:ring-purple-700 focus:bg-white"
            />
          </div>

          <button
            onClick={handleValidate}
            disabled={loading || !idea.trim()}
            className="w-full flex items-center justify-center gap-2 bg-purple-900 hover:bg-purple-950 text-white font-semibold text-sm py-3 rounded-lg shadow-md transition-all disabled:opacity-50 mt-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Drafting Blueprint...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-purple-300" /> Validate Prototype Draft
              </>
            )}
          </button>
        </div>
      </div>

      {result && (
        <div className="mt-6 space-y-6 pt-4 border-t border-amber-900/10">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-purple-950 text-purple-50 rounded-xl shadow-sm">
            <div>
              <div className="text-base font-extrabold font-serif-heading text-white">{result.ideaTitle}</div>
              <p className="text-xs text-purple-200 mt-0.5">{result.painkillerReason}</p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  result.isPainkiller
                    ? 'bg-emerald-600 text-white border border-emerald-400'
                    : 'bg-amber-500 text-slate-950 font-extrabold'
                }`}
              >
                {result.isPainkiller ? '💊 Painkiller Idea (High Demand)' : '🧪 Vitamin Idea (Nice to Have)'}
              </span>
              <span className="text-base font-bold text-amber-300 bg-purple-900 px-3 py-1 rounded-xl border border-purple-700 font-serif-heading">
                Score: {result.totalScore}/100
              </span>
            </div>
          </div>

          {/* Judging Criteria Score Breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-600 font-bold uppercase tracking-wider">Innovation (30%)</div>
              <div className="text-lg font-bold font-serif-heading text-slate-900 mt-1">{result.noveltyScore}</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-600 font-bold uppercase tracking-wider">Tech Depth (20%)</div>
              <div className="text-lg font-bold font-serif-heading text-slate-900 mt-1">{result.techStackScore}</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-600 font-bold uppercase tracking-wider">TN Impact (20%)</div>
              <div className="text-lg font-bold font-serif-heading text-slate-900 mt-1">{result.impactScore}</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-600 font-bold uppercase tracking-wider">Feasibility (15%)</div>
              <div className="text-lg font-bold font-serif-heading text-slate-900 mt-1">{result.feasiabilityScore}</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-600 font-bold uppercase tracking-wider">Pitch (15%)</div>
              <div className="text-lg font-bold font-serif-heading text-slate-900 mt-1">{result.presentationScore}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-serif-heading">
                <Cpu className="w-4 h-4 text-purple-700" /> Optimal Tech Stack Fit
              </h3>
              <div className="space-y-1.5 text-xs text-slate-700">
                <div><strong className="text-slate-900">Frontend:</strong> {result.suggestedTechStack.frontend}</div>
                <div><strong className="text-slate-900">Backend:</strong> {result.suggestedTechStack.backend}</div>
                <div><strong className="text-slate-900">Database:</strong> {result.suggestedTechStack.database}</div>
                <div><strong className="text-slate-900">AI Engine:</strong> {result.suggestedTechStack.aiOrSpecial}</div>
                <div className="text-slate-500 text-2xs mt-1 italic">{result.suggestedTechStack.rationale}</div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-serif-heading">
                <Layers className="w-4 h-4 text-emerald-700" /> 5-Day Prototype Build Plan
              </h3>
              <ul className="space-y-1 text-xs text-slate-700">
                {result.prototype5DayPlan.map((step, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-700 font-bold">•</span> {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
