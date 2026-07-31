import React, { useState } from 'react';
import { UserProfile, ChatMessage } from '../types';
import { Send, Sparkles, Code, FileText, RefreshCw, Bot, User, BookOpen, Pencil, Compass, Bookmark } from 'lucide-react';
import { UniversalStepsRenderer } from './UniversalStepsRenderer';

interface ChatInterfaceProps {
  userProfile: UserProfile;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ userProfile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'mentor',
      text: `👋 Vanakkam / Hello! I am your AI Student Success Mentor — built specifically for the Tamil Nadu Student Ecosystem.

Whether you are preparing for **10th/12th Public Exams (Samacheer/CBSE)**, cracking **Anna University Semesters (R2021/R2017)**, targeting **TCS/Zoho/Core Placements**, gearing up for **TANCET/GATE/UPSC**, building a **Hackathon Prototype (SIH/TN Innovation)**, or launching a **Startup** — I am your 24/7 Personal Academic Mentor.

📖 **I adapt to YOU.** Pick up your pencil ✏️ or book 📚 and tell me what you are studying today!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          userProfile,
        }),
      });

      const data = await res.json();
      const mentorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'mentor',
        text: data.text || 'Sorry, I could not process your request at this moment.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, mentorMsg]);
    } catch (err: any) {
      console.error('Chat send error:', err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'mentor',
        text: '⚠️ An error occurred while communicating with the AI Mentor. Please verify your GEMINI_API_KEY setting.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    handleSend(prompt);
  };

  return (
    <div className="flex flex-col h-[660px] bg-parchment-texture border border-[#E2D9C8] rounded-2xl shadow-sm overflow-hidden">
      {/* Academic Header */}
      <div className="p-4 bg-slate-900 text-amber-50 border-b border-amber-800/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-700 to-amber-900 p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-amber-300">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-base font-serif-heading text-white flex items-center gap-2">
              TN AI Academic Mentor Desk
              <span className="text-2xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-bold uppercase tracking-wide border border-amber-500/30">
                Active
              </span>
            </h3>
            <p className="text-xs text-amber-200/80">
              Adapted to: <strong className="text-amber-300">{userProfile.persona}</strong> •{' '}
              {userProfile.board_university} ({userProfile.language_pref})
            </p>
          </div>
        </div>

        {/* Quick Prompts */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={() => handleQuickPrompt('Explain 12th Physics Electrostatics 5-mark derivations step by step.')}
            className="text-2xs bg-amber-800/60 hover:bg-amber-700/80 text-amber-100 px-3 py-1.5 rounded-lg font-medium border border-amber-600/40 transition-all flex items-center gap-1"
          >
            12th Physics Derivations
          </button>
          <button
            onClick={() => handleQuickPrompt('How to clear Anna Univ R2021 Arrears in Data Structures Part B 13-mark?')}
            className="text-2xs bg-slate-800 hover:bg-slate-700 text-amber-200 px-3 py-1.5 rounded-lg font-medium border border-slate-700 transition-all flex items-center gap-1"
          >
            Anna Univ Arrear Tip
          </button>
          <button
            onClick={() => handleQuickPrompt('Give me a 5-round Zoho Tenkasi coding pattern teardown for array rotation.')}
            className="text-2xs bg-amber-900/80 hover:bg-amber-800 text-amber-100 px-3 py-1.5 rounded-lg font-medium border border-amber-700 transition-all flex items-center gap-1"
          >
            Zoho Coding Round
          </button>
        </div>
      </div>

      {/* Messages Scroll View - Notebook Style */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF8F5] bg-notebook-pattern">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-4xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-amber-800 text-amber-50 border border-amber-900'
                  : 'bg-emerald-800 text-emerald-50 border border-emerald-900'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
            </div>

            <div className={`space-y-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div className="flex items-center gap-2 text-2xs text-slate-500 font-semibold px-1">
                <span>{msg.sender === 'user' ? 'Student' : 'TN Academic Mentor'}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {msg.sender === 'user' ? (
                <div className="bg-amber-800 text-white font-medium text-sm p-4 rounded-2xl rounded-tr-none shadow-sm max-w-lg border border-amber-900">
                  {msg.text}
                </div>
              ) : (
                <UniversalStepsRenderer content={msg.text} />
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 max-w-md">
            <div className="w-8 h-8 rounded-full bg-amber-800 text-white flex items-center justify-center animate-pulse">
              <Pencil className="w-4 h-4" />
            </div>
            <div className="bg-white border border-amber-900/20 p-4 rounded-2xl text-xs text-slate-700 flex items-center gap-2 shadow-sm font-medium">
              <RefreshCw className="w-4 h-4 animate-spin text-amber-700" />
              <span>Sharpening thoughts & formulating 9-step academic response...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Box - Pen & Notebook Feel */}
      <div className="p-3 bg-white border-t border-amber-900/15">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <div className="relative flex-1">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">✏️</span>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Write your study query here (e.g. "Explain 12th Physics Cannizzaro derivation", "Zoho array rotation")...`}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-amber-700 focus:bg-white"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !inputMessage.trim()}
            className="bg-amber-800 hover:bg-amber-900 text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-md transition-all disabled:opacity-50 flex items-center gap-2"
          >
            <span>Ask Mentor</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
