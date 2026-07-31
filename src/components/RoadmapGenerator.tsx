import React, { useState } from 'react';
import { UserProfile, RoadmapPlan } from '../types';
import { Compass, Calendar, CheckCircle2, Circle, Sparkles, ExternalLink, RefreshCw, Trophy, Ruler, BookOpen, Bookmark } from 'lucide-react';

interface RoadmapGeneratorProps {
  userProfile: UserProfile;
}

export const RoadmapGenerator: React.FC<RoadmapGeneratorProps> = ({ userProfile }) => {
  const [goal, setGoal] = useState(userProfile.target_goal || 'TCS Ninja & Zoho Placement 2025');
  const [timeHorizon, setTimeHorizon] = useState(userProfile.time_horizon || '30 Days');
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<RoadmapPlan | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userProfile, goal, timeHorizon }),
      });
      const data = await res.json();
      setRoadmap(data);
    } catch (err) {
      console.error('Failed to generate roadmap', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = (index: number) => {
    if (!roadmap) return;
    const newItems = [...roadmap.items];
    const current = newItems[index].status;
    newItems[index].status = current === 'Completed' ? 'Pending' : current === 'In Progress' ? 'Completed' : 'In Progress';
    setRoadmap({ ...roadmap, items: newItems });
  };

  return (
    <div className="bg-parchment-texture border border-[#E2D9C8] rounded-2xl p-6 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-amber-900/10">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-800/10 text-emerald-800 rounded-xl border border-emerald-800/20">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif-heading text-slate-900 flex items-center gap-2">
              TN Curriculum & Goal Blueprint
            </h2>
            <p className="text-xs text-slate-600">
              Plot precise study targets — Samacheer, Anna Univ R2021/17, TNEA & Placements
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-amber-50/60 p-4 rounded-xl border border-[#E2D9C8]">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            Target Exam / Goal
          </label>
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g. 12th Board 580/600, TCS Digital Offer, TANCET MBA"
            className="w-full text-sm rounded-lg border border-slate-300 bg-white p-2.5 outline-none focus:ring-2 focus:ring-emerald-700 text-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            Time Horizon
          </label>
          <input
            type="text"
            value={timeHorizon}
            onChange={(e) => setTimeHorizon(e.target.value)}
            placeholder="e.g. 7 Days Crash Course, 30 Days, 6 Months"
            className="w-full text-sm rounded-lg border border-slate-300 bg-white p-2.5 outline-none focus:ring-2 focus:ring-emerald-700 text-slate-900"
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm py-2.5 rounded-lg shadow-md transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Plotting Compass...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-emerald-300" /> Generate Compass Blueprint
              </>
            )}
          </button>
        </div>
      </div>

      {roadmap && (
        <div className="space-y-4 pt-2">
          <div className="p-4 bg-emerald-900 text-emerald-50 rounded-xl flex items-center justify-between shadow-sm">
            <div>
              <h3 className="font-bold text-base font-serif-heading text-white">{roadmap.title}</h3>
              <p className="text-xs text-emerald-200 mt-0.5">
                Target: {roadmap.goal} • Timeframe: {roadmap.timeHorizon}
              </p>
            </div>
            <span className="text-xs bg-emerald-700 text-white border border-emerald-500/30 px-3.5 py-1.5 rounded-full font-bold">
              {roadmap.items.filter((i) => i.status === 'Completed').length} / {roadmap.items.length} Modules Finished
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider border-b border-slate-300">
                  <th className="p-3 w-28">Period</th>
                  <th className="p-3">Topic & Syllabus Chapter</th>
                  <th className="p-3">Reference Book / Portal</th>
                  <th className="p-3">Target Output</th>
                  <th className="p-3 w-28 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {roadmap.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-amber-50/40 transition-colors">
                    <td className="p-3 font-semibold text-slate-900 text-xs">{item.dayOrPeriod}</td>
                    <td className="p-3">
                      <div className="font-semibold text-slate-900">{item.topic}</div>
                      {item.tnContextNote && (
                        <div className="text-xs text-amber-800 font-medium mt-0.5 flex items-center gap-1">
                          <span>💡 Note:</span> {item.tnContextNote}
                        </div>
                      )}
                    </td>
                    <td className="p-3 text-slate-600 text-xs">
                      <span className="bg-slate-100 px-2.5 py-1 rounded border border-slate-200 inline-block font-mono text-slate-800">
                        {item.resourceLink}
                      </span>
                    </td>
                    <td className="p-3 text-slate-700 text-xs">{item.targetOutput}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => toggleStatus(idx)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                          item.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : item.status === 'In Progress'
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-slate-100 text-slate-600 border border-slate-300'
                        }`}
                      >
                        {item.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
