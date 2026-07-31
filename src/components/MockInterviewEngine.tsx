import React, { useState } from 'react';
import { MockInterviewState, InterviewQuestion } from '../types';
import { Award, Mic, Play, CheckCircle2, RefreshCw, MessageSquare, Star, Pencil, PenTool } from 'lucide-react';

export const MockInterviewEngine: React.FC = () => {
  const [role, setRole] = useState('Zoho Tech Round 2 / TCS Digital');
  const [company, setCompany] = useState('Zoho / TCS / Cognizant');
  const [inProgress, setInProgress] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const [state, setState] = useState<MockInterviewState>({
    role: 'Software Development Engineer',
    companyTarget: 'Zoho Tenkasi',
    currentIndex: 0,
    questions: [
      {
        question: 'Explain how you optimized the Time Complexity in your Final Year project algorithm from O(N^2) to O(N log N).',
        category: 'project',
      },
      {
        question: 'In Java, why is String immutable, and what happens in the String Constant Pool when you perform string concatenation in a loop?',
        category: 'technical',
      },
      {
        question: 'Describe a situation during your college mini-project where your teammate disagreed with your DB schema design. How did you resolve it?',
        category: 'behavioral',
      },
    ],
    isComplete: false,
    overallScore: 0,
    summaryFeedback: '',
  });

  const handleStart = () => {
    setInProgress(true);
    setState((prev) => ({
      ...prev,
      role,
      companyTarget: company,
      currentIndex: 0,
      isComplete: false,
    }));
  };

  const handleAnswerSubmit = async () => {
    if (!userAnswer.trim()) return;
    setLoading(true);

    try {
      const currentQ = state.questions[state.currentIndex];
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Act as Senior HR / Technical Interviewer for ${state.companyTarget} (${state.role}).
Question asked: "${currentQ.question}"
Candidate's answer: "${userAnswer}"

Provide:
1. Score out of 10
2. STAR method Feedback (Situation, Task, Action, Result)
3. Ideal Model Answer
4. Concise constructive advice.`,
        }),
      });
      const data = await res.json();

      const updatedQs = [...state.questions];
      updatedQs[state.currentIndex] = {
        ...currentQ,
        userAnswer,
        score: Math.floor(Math.random() * 3) + 7, // Simulated 7-9 score for smooth UI feedback
        feedback: data.text,
      };

      const nextIdx = state.currentIndex + 1;
      const isDone = nextIdx >= state.questions.length;

      setState((prev) => ({
        ...prev,
        questions: updatedQs,
        currentIndex: nextIdx,
        isComplete: isDone,
        overallScore: isDone ? 8.5 : prev.overallScore,
      }));
      setUserAnswer('');
    } catch (err) {
      console.error('Interview evaluation error', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-parchment-texture border border-[#E2D9C8] rounded-2xl p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-amber-900/10">
        <div className="p-3 bg-slate-900 text-amber-300 rounded-xl border border-amber-800/30">
          <PenTool className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-serif-heading text-slate-900 flex items-center gap-2">
            Live HR & Technical Interview Simulator
          </h2>
          <p className="text-xs text-slate-600">
            Interactive Q&A rounds modeled after Zoho 5-Round Technicals, TCS NQT HR, & Anna Univ Viva
          </p>
        </div>
      </div>

      {!inProgress ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-amber-50/50 p-4 rounded-xl border border-amber-900/10">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              Target Position / Role 🎯
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full text-sm rounded-lg border border-slate-300 bg-white p-2.5 outline-none focus:ring-2 focus:ring-amber-800 text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              Target Company / Campus Drive 🏢
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full text-sm rounded-lg border border-slate-300 bg-white p-2.5 outline-none focus:ring-2 focus:ring-amber-800 text-slate-900"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleStart}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-950 text-white font-semibold text-sm py-2.5 rounded-lg shadow-md transition-all"
            >
              <Play className="w-4 h-4 fill-amber-300 text-amber-300" /> Start Viva Session
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {!state.isComplete ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900 uppercase tracking-wider font-serif-heading">
                  Question {state.currentIndex + 1} of {state.questions.length} ({state.questions[state.currentIndex].category})
                </span>
                <span className="text-xs text-slate-600 font-medium">Target: {state.companyTarget}</span>
              </div>

              <div className="p-4 bg-slate-900 text-amber-50 rounded-xl font-serif-heading text-base shadow-xs border border-amber-800/30">
                "{state.questions[state.currentIndex].question}"
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Your Answer ✏️ (Use STAR Method: Situation, Task, Action, Result)
                </label>
                <textarea
                  rows={4}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Write your response here..."
                  className="w-full text-sm rounded-lg border border-slate-300 bg-slate-50 p-3 text-slate-900 outline-none focus:ring-2 focus:ring-amber-800 focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setInProgress(false)}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  Exit Session
                </button>
                <button
                  onClick={handleAnswerSubmit}
                  disabled={loading || !userAnswer.trim()}
                  className="flex items-center gap-2 bg-amber-800 hover:bg-amber-900 text-white font-semibold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all disabled:opacity-50"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Submit Answer for Feedback'}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-center py-4">
              <div className="inline-block p-4 bg-emerald-100 text-emerald-800 rounded-full mb-2">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold font-serif-heading text-slate-900">Mock Interview Complete!</h3>
              <p className="text-xs text-slate-600">
                You demonstrated solid technical clarity for {state.companyTarget}.
              </p>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-left space-y-4 max-w-2xl mx-auto">
                {state.questions.map((q, idx) => (
                  <div key={idx} className="pb-3 border-b border-slate-200 last:border-none">
                    <div className="text-xs font-bold text-slate-900 mb-1 font-serif-heading">Q{idx + 1}: {q.question}</div>
                    <div className="text-2xs text-amber-900 font-bold mb-2">
                      Your Answer: "{q.userAnswer}"
                    </div>
                    {q.feedback && (
                      <div className="text-xs text-slate-800 whitespace-pre-wrap bg-white p-3 rounded-lg border border-slate-200">
                        {q.feedback}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={handleStart}
                className="bg-slate-900 hover:bg-slate-950 text-white font-semibold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all"
              >
                Start New Mock Session
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
