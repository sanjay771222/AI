import React, { useState } from 'react';
import { Universal9Steps } from '../types';
import {
  Sparkles,
  BookOpen,
  Building,
  AlertTriangle,
  HelpCircle,
  Dumbbell,
  Lightbulb,
  FileCheck,
  Rocket,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react';

interface UniversalStepsRendererProps {
  content: string;
}

export const UniversalStepsRenderer: React.FC<UniversalStepsRendererProps> = ({ content }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'summary' | 'drills'>('all');

  // Copy raw content to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to parse content into 9 structured sections if present
  const parseSections = (rawText: string) => {
    const sectionRegex = /###\s*([🎯📚🌍⚠️🎤✍️💡📝🚀]\s*\d?\.\s*[^#\n]+)/g;
    const matches = Array.from(rawText.matchAll(sectionRegex));

    if (matches.length === 0) {
      return null;
    }

    const parsedBlocks: { title: string; iconKey: string; body: string }[] = [];
    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];
      const title = match[1].trim();
      const startIndex = match.index! + match[0].length;
      const endIndex = i + 1 < matches.length ? matches[i + 1].index! : rawText.length;
      const body = rawText.slice(startIndex, endIndex).trim();

      parsedBlocks.push({ title, iconKey: title[0], body });
    }

    return parsedBlocks;
  };

  const parsedBlocks = parseSections(content);

  if (!parsedBlocks) {
    // Standard markdown rendering if non-9-step formatted
    return (
      <div className="relative group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs">
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"
          title="Copy text"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
        </button>
        <div className="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" /> 9-Step Pedagogical Mentoring (TN SCERT / Anna Univ / Placement Standard)
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" /> Copy Response
            </>
          )}
        </button>
      </div>

      <div className="space-y-3">
        {parsedBlocks.map((block, idx) => {
          let badgeColor = 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200';
          let borderAccent = 'border-l-4 border-l-slate-400';

          if (block.title.includes('1. Simple') || block.title.includes('ELI5')) {
            borderAccent = 'border-l-4 border-l-amber-500';
            badgeColor = 'bg-amber-500/10 text-amber-700 dark:text-amber-400';
          } else if (block.title.includes('2. Detailed') || block.title.includes('Deep Dive')) {
            borderAccent = 'border-l-4 border-l-blue-500';
            badgeColor = 'bg-blue-500/10 text-blue-700 dark:text-blue-400';
          } else if (block.title.includes('3. Real-Life') || block.title.includes('Context')) {
            borderAccent = 'border-l-4 border-l-emerald-500';
            badgeColor = 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400';
          } else if (block.title.includes('4. Common Mistakes') || block.title.includes('Watch Out')) {
            borderAccent = 'border-l-4 border-l-rose-500';
            badgeColor = 'bg-rose-500/10 text-rose-700 dark:text-rose-400';
          } else if (block.title.includes('5. Predicted') || block.title.includes('Test')) {
            borderAccent = 'border-l-4 border-l-purple-500';
            badgeColor = 'bg-purple-500/10 text-purple-700 dark:text-purple-400';
          } else if (block.title.includes('6. Practice') || block.title.includes('Gym')) {
            borderAccent = 'border-l-4 border-l-teal-500';
            badgeColor = 'bg-teal-500/10 text-teal-700 dark:text-teal-400';
          } else if (block.title.includes('7. Pro Tips') || block.title.includes('Edge')) {
            borderAccent = 'border-l-4 border-l-yellow-500';
            badgeColor = 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400';
          } else if (block.title.includes('8. Summary') || block.title.includes('Cheat Sheet')) {
            borderAccent = 'border-l-4 border-l-indigo-500';
            badgeColor = 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400';
          } else if (block.title.includes('9. Your Next') || block.title.includes('Action')) {
            borderAccent = 'border-l-4 border-l-emerald-600';
            badgeColor = 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950 font-bold';
          }

          return (
            <div
              key={idx}
              className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-2xs ${borderAccent} transition-all`}
            >
              <h3 className={`inline-block px-3 py-1 rounded-lg text-xs font-bold mb-3 ${badgeColor}`}>
                {block.title}
              </h3>
              <div className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                {block.body}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
