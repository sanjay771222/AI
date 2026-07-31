import React, { useState } from 'react';
import { SAMPLE_APTITUDE_QUESTIONS, TN_RESOURCES, TN_SYLLABUS_QUICK_TIPS } from '../tnData';
import { AptitudeQuestion } from '../types';
import { HelpCircle, BookOpen, ExternalLink, CheckCircle2, XCircle, Lightbulb, Zap, Award, Pencil, Book } from 'lucide-react';

export const AptitudeAndResourcesHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'aptitude' | 'resources' | 'syllabi'>('aptitude');
  const [questions, setQuestions] = useState<AptitudeQuestion[]>(SAMPLE_APTITUDE_QUESTIONS);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  const handleOptionSelect = (qId: string, optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    setShowExplanations((prev) => ({ ...prev, [qId]: true }));
  };

  return (
    <div className="bg-parchment-texture border border-[#E2D9C8] rounded-2xl p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-amber-900/10 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-800/10 text-amber-900 rounded-xl border border-amber-800/20">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif-heading text-slate-900">
              TN Resources & Placement Aptitude Hub
            </h2>
            <p className="text-xs text-slate-600">
              Samacheer Kalvi textbooks, TNSDC Naan Mudhalvan, Anna Univ notes, TNEA Cutoff & TCS/Zoho practice drills
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-1 bg-amber-50 rounded-xl text-xs font-bold border border-[#E2D9C8]">
          <button
            onClick={() => setActiveTab('aptitude')}
            className={`px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'aptitude'
                ? 'bg-amber-800 text-white shadow-xs'
                : 'text-amber-950 hover:text-amber-800'
            }`}
          >
            Aptitude Drills
          </button>
          <button
            onClick={() => setActiveTab('resources')}
            className={`px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'resources'
                ? 'bg-amber-800 text-white shadow-xs'
                : 'text-amber-950 hover:text-amber-800'
            }`}
          >
            TN Govt & Univ Portals
          </button>
          <button
            onClick={() => setActiveTab('syllabi')}
            className={`px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'syllabi'
                ? 'bg-amber-800 text-white shadow-xs'
                : 'text-amber-950 hover:text-amber-800'
            }`}
          >
            Exam Weightage Tips
          </button>
        </div>
      </div>

      {/* Tab 1: Aptitude Drills */}
      {activeTab === 'aptitude' && (
        <div className="space-y-4">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 font-medium flex items-center justify-between">
            <span>
              💡 Practice TCS NQT, Zoho 5-Round, & TNEA Cutoff calculations with instant step-by-step shortcuts.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions.map((q) => {
              const selected = selectedAnswers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-2xs bg-amber-800 text-amber-50 px-2 py-0.5 rounded font-bold">
                        {q.companyTag}
                      </span>
                      <span className="text-2xs bg-slate-200 text-slate-800 px-2 py-0.5 rounded font-semibold">
                        {q.difficulty}
                      </span>
                    </div>

                    <h3 className="font-semibold text-sm font-serif-heading text-slate-900 mb-3">{q.question}</h3>

                    <div className="space-y-2 mb-4">
                      {q.options.map((opt, optIdx) => {
                        let btnStyle =
                          'bg-white border-slate-300 text-slate-800 hover:border-amber-700';

                        if (isAnswered) {
                          if (optIdx === q.correctIndex) {
                            btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold';
                          } else if (optIdx === selected) {
                            btnStyle = 'bg-rose-100 border-rose-400 text-rose-900 font-bold';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleOptionSelect(q.id, optIdx)}
                            className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isAnswered && optIdx === q.correctIndex && <CheckCircle2 className="w-4 h-4 text-emerald-700" />}
                            {isAnswered && optIdx === selected && optIdx !== q.correctIndex && (
                              <XCircle className="w-4 h-4 text-rose-700" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {showExplanations[q.id] && (
                    <div className="pt-3 border-t border-slate-200 text-xs space-y-1.5">
                      <div className="text-amber-900 font-bold flex items-center gap-1 font-serif-heading">
                        <Zap className="w-3.5 h-3.5 text-amber-700" /> Shortcut Trick: {q.shortcutTrick}
                      </div>
                      <div className="text-slate-700">{q.explanation}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: TN Portals & Resources */}
      {activeTab === 'resources' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TN_RESOURCES.map((res) => (
            <div
              key={res.id}
              className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xs bg-emerald-800 text-white px-2 py-0.5 rounded font-bold">
                    {res.category}
                  </span>
                  <span className="text-2xs text-slate-500 font-medium">{res.level}</span>
                </div>
                <h3 className="font-bold text-sm font-serif-heading text-slate-900 mb-1">{res.title}</h3>
                <p className="text-xs text-slate-600 mb-3">{res.description}</p>
                {res.impNotes && (
                  <div className="text-2xs bg-amber-50 text-amber-900 border border-amber-200 p-2 rounded-lg mb-3">
                    📌 {res.impNotes}
                  </div>
                )}
              </div>
              <a
                href={res.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline"
              >
                Access Official Portal <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Exam Weightage Tips */}
      {activeTab === 'syllabi' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TN_SYLLABUS_QUICK_TIPS.map((tip, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="font-bold text-sm font-serif-heading text-slate-900 mb-2">{tip.subject}</h3>
              <div className="text-xs text-slate-700 mb-2">
                <strong className="text-amber-800">High-Yield Units:</strong> {tip.highWeightageUnits}
              </div>
              <div className="text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
                📝 <strong>Exam Presentation Tip:</strong> {tip.examTip}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
