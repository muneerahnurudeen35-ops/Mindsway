import React, { useState } from 'react';
import { ReadingContent, Concept } from '../../types';
import { BookOpen, Sparkles, CheckCircle2, Bookmark, HelpCircle } from 'lucide-react';
import Markdown from 'react-markdown';

interface ReadingModeProps {
  content: ReadingContent;
  keyConcepts: Concept[];
  textSize: 'normal' | 'large' | 'xlarge';
  onAskTutorAboutTerm?: (term: string) => void;
}

export const ReadingMode: React.FC<ReadingModeProps> = ({
  content,
  keyConcepts,
  textSize,
  onAskTutorAboutTerm,
}) => {
  const [selectedTerm, setSelectedTerm] = useState<{ term: string; definition: string } | null>(null);

  const textSizeClass =
    textSize === 'xlarge'
      ? 'text-lg leading-relaxed'
      : textSize === 'large'
      ? 'text-base leading-relaxed'
      : 'text-sm leading-relaxed';

  return (
    <div id="reading-mode-container" className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Key Concepts Quick Bar */}
      {keyConcepts && keyConcepts.length > 0 && (
        <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
              Core Target Concepts
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {keyConcepts.map((c) => (
              <div
                key={c.id}
                className="p-2.5 rounded-xl bg-[#161618] border border-white/5 flex items-start gap-2.5"
              >
                <div className="w-2 h-2 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                <div>
                  <div className="font-semibold text-xs text-white">{c.name}</div>
                  <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">{c.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Structured Sections */}
      <div className="space-y-8">
        {content.sections.map((sec, idx) => (
          <section
            key={sec.id || idx}
            className="p-6 rounded-3xl bg-[#161618] border border-white/5 shadow-lg space-y-4"
          >
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <span className="text-indigo-400 font-mono text-sm font-semibold">#{idx + 1}</span>
              <span>{sec.heading}</span>
            </h2>

            {/* Main Section Content */}
            <div className={`prose prose-invert max-w-none text-zinc-300 ${textSizeClass}`}>
              <Markdown>{sec.content}</Markdown>
            </div>

            {/* Key Terms Glossary Pill Box */}
            {sec.keyTerms && sec.keyTerms.length > 0 && (
              <div className="pt-3 border-t border-white/5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block mb-2">
                  Key Terminology
                </span>
                <div className="flex flex-wrap gap-2">
                  {sec.keyTerms.map((kt, kIdx) => (
                    <button
                      key={kIdx}
                      onClick={() =>
                        setSelectedTerm(selectedTerm?.term === kt.term ? null : kt)
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                        selectedTerm?.term === kt.term
                          ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                          : 'bg-[#1E1E22] text-indigo-300 border-white/5 hover:border-indigo-500/40'
                      }`}
                    >
                      <Bookmark className="w-3 h-3 text-indigo-400" />
                      <span>{kt.term}</span>
                    </button>
                  ))}
                </div>

                {/* Term Explanation Card */}
                {selectedTerm && (
                  <div className="mt-3 p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 animate-fadeIn flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-indigo-200 block">
                        {selectedTerm.term}
                      </span>
                      <p className="text-xs text-zinc-300 mt-0.5">{selectedTerm.definition}</p>
                    </div>
                    {onAskTutorAboutTerm && (
                      <button
                        onClick={() => onAskTutorAboutTerm(selectedTerm.term)}
                        className="self-start sm:self-center shrink-0 px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/30 text-[11px] font-medium transition-colors flex items-center gap-1.5"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Ask AI Tutor</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Pro Tip / Mnemonic Callout */}
            {sec.callout && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <p className="text-xs font-medium text-amber-200/90 leading-relaxed">
                  {sec.callout}
                </p>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Practical Industry & Real-World Examples */}
      {content.practicalExamples && content.practicalExamples.length > 0 && (
        <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Practical & Clinical Applications</span>
          </h3>
          <ul className="space-y-2">
            {content.practicalExamples.map((ex, exIdx) => (
              <li key={exIdx} className="text-xs text-emerald-100/90 flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{ex}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Executive Summary */}
      {content.summary && (
        <div className="p-6 rounded-3xl bg-[#161618] border border-white/5 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Executive Summary & Key Takeaways
          </h3>
          <div className="prose prose-invert max-w-none text-xs text-zinc-300 leading-relaxed whitespace-pre-line">
            <Markdown>{content.summary}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
};
