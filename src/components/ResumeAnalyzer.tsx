import React, { useState } from 'react';
import { ResumeAnalysisResult } from '../types';
import { FileText, CheckCircle, AlertTriangle, HelpCircle, Calendar, Sparkles, RefreshCw, Award, Ruler, Pencil } from 'lucide-react';

export const ResumeAnalyzer: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('Full Stack Software Engineer / TCS Digital / Zoho');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResumeAnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!resumeText.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, targetRole }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Resume Analysis Error', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-parchment-texture border border-[#E2D9C8] rounded-2xl p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-amber-900/10">
        <div className="p-3 bg-blue-800/10 text-blue-800 rounded-xl border border-blue-800/20">
          <Ruler className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-serif-heading text-slate-900 flex items-center gap-2">
            Resume ATS & Technical Evaluator
          </h2>
          <p className="text-xs text-slate-600">
            Measure your resume against tier-1 company standards (TCS, Zoho, Freshworks) with accuracy
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            Paste Resume / Projects / Skills Text 📄
          </label>
          <textarea
            rows={5}
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume text here (e.g. B.E CSE, 8.4 CGPA, Python, Java, Smart City Hackathon project, React, SQL...)"
            className="w-full text-sm rounded-lg border border-slate-300 bg-slate-50 p-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-700 focus:bg-white"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              Target Company / Job Role 🎯
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Zoho Software Developer, TCS Digital, Full Stack"
              className="w-full text-sm rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none focus:ring-2 focus:ring-blue-700 focus:bg-white mb-4"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !resumeText.trim()}
            className="w-full flex items-center justify-center gap-2 bg-blue-800 hover:bg-blue-900 text-white font-semibold text-sm py-3 rounded-lg shadow-md transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Measuring with Scale...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-blue-300" /> Run ATS Scale & Viva Audit
              </>
            )}
          </button>
        </div>
      </div>

      {result && (
        <div className="mt-6 space-y-6 pt-4 border-t border-amber-900/10">
          {/* Header Score Meter */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-900 text-white rounded-xl p-4 text-center shadow-xs">
              <div className="text-3xl font-extrabold font-serif-heading text-blue-200">{result.atsScore} / 100</div>
              <div className="text-xs font-semibold text-blue-100 mt-1">Simulated ATS Scale Score</div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <div className="text-xs font-bold text-emerald-900 uppercase tracking-wide mb-1">Found High-Yield Skills</div>
              <div className="flex flex-wrap gap-1">
                {result.skillsFound.map((sk, i) => (
                  <span key={i} className="text-2xs bg-emerald-800 text-white px-2 py-0.5 rounded font-medium">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4">
              <div className="text-xs font-bold text-rose-900 uppercase tracking-wide mb-1">Critical Skill Gaps</div>
              <div className="flex flex-wrap gap-1">
                {result.missingSkills.map((sk, i) => (
                  <span key={i} className="text-2xs bg-rose-800 text-white px-2 py-0.5 rounded font-medium">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
              <div className="text-lg font-bold font-serif-heading text-amber-900">{result.targetRoleMatch} Match</div>
              <div className="text-xs text-amber-800 mt-1">Role Alignment</div>
            </div>
          </div>

          {/* Predicted Questions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-serif-heading">
                <Pencil className="w-4 h-4 text-blue-700" /> Technical viva Qs
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {result.predictedQuestions.technical.map((q, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-blue-700 font-bold">•</span> {q}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-serif-heading">
                <Award className="w-4 h-4 text-amber-700" /> Project Deep-Dive Qs
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {result.predictedQuestions.projectDeepDive.map((q, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-700 font-bold">•</span> {q}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-serif-heading">
                <Calendar className="w-4 h-4 text-emerald-700" /> 30-Day Gap Bridging Plan
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {result.thirtyDayPlan.map((step, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-700 font-bold">✓</span> {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 bg-amber-50 rounded-xl text-xs text-amber-900 leading-relaxed border border-amber-200">
            <span className="font-bold font-serif-heading text-sm">Academic Evaluator Note:</span> {result.overallFeedback}
          </div>
        </div>
      )}
    </div>
  );
};
