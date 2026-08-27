import React, { useState } from 'react';
import { RemedialAnalysis, LearningFormat } from '../../types';
import {
  Sparkles,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Eye,
  Zap,
  Headphones,
  Bot,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RemedialModalProps {
  analysis: RemedialAnalysis | null;
  isOpen: boolean;
  onClose: () => void;
  onSwitchFormat: (fmt: LearningFormat) => void;
}

export const RemedialModal: React.FC<RemedialModalProps> = ({
  analysis,
  isOpen,
  onClose,
  onSwitchFormat,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen || !analysis) return null;

  const isCorrect = selectedOption === analysis.microCheckQuestion.correctAnswer;

  const formatIcons: Record<string, any> = {
    visual: Eye,
    interactive: Zap,
    audio: Headphones,
    tutor: Bot,
  };

  const Icon = formatIcons[analysis.recommendedFormat] || Sparkles;

  return (
    <div
      id="remedial-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div
        id="remedial-card"
        className="w-full max-w-2xl bg-[#161618] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 bg-[#161618] border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Mindsway Adaptive Remediation
              </span>
              <h3 className="text-base font-bold text-white mt-0.5">
                Let's simplify this concept together
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-[#1E1E22] transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          {/* Root Misconception */}
          <div className="p-4 rounded-2xl bg-[#0A0A0B] border border-white/5 space-y-1.5">
            <div className="font-bold text-zinc-200 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>Root Misconception Identified:</span>
            </div>
            <p className="text-zinc-300">{analysis.misconceptionAnalysis}</p>
          </div>

          {/* New Intuitive Analogy */}
          <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-2">
            <div className="font-bold text-indigo-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>A Fresh, Intuitive Analogy:</span>
            </div>
            <p className="text-zinc-200">{analysis.newAnalogy}</p>
            <p className="text-zinc-300 pt-1">{analysis.simplifiedExplanation}</p>
          </div>

          {/* Golden Mental Check Rule */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
            <span className="font-bold text-emerald-300 uppercase tracking-wider text-[11px] block">
              Golden Mental Check Rule
            </span>
            <p className="text-emerald-100 font-semibold">{analysis.goldenRule}</p>
          </div>

          {/* Adaptive Format Recommendation */}
          <div className="p-5 rounded-2xl bg-[#0A0A0B] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-white">
                  Recommended Format: Switch to {analysis.recommendedFormat.toUpperCase()}
                </span>
                <p className="text-xs text-zinc-400 mt-0.5">{analysis.formatReasoning}</p>
              </div>
            </div>

            <button
              onClick={() => {
                onSwitchFormat(analysis.recommendedFormat);
                onClose();
              }}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs whitespace-nowrap shadow-md shadow-indigo-600/25 flex items-center justify-center gap-1.5 transition-colors border border-indigo-400/20"
            >
              <span>Switch to {analysis.recommendedFormat}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Micro Re-Test Question */}
          <div className="p-5 rounded-2xl bg-[#0A0A0B] border border-white/5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
              Instant Micro Re-Test:
            </span>
            <p className="font-medium text-zinc-100">{analysis.microCheckQuestion.question}</p>

            <div className="space-y-2">
              {analysis.microCheckQuestion.options.map((opt, oIdx) => {
                const isSelected = selectedOption === opt;
                return (
                  <button
                    key={oIdx}
                    disabled={isSubmitted}
                    onClick={() => setSelectedOption(opt)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-[#161618] border-white/5 text-zinc-300 hover:bg-[#1E1E22]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {!isSubmitted ? (
              <button
                disabled={!selectedOption}
                onClick={() => {
                  setIsSubmitted(true);
                  if (selectedOption === analysis.microCheckQuestion.correctAnswer) {
                    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold text-xs shadow-md shadow-indigo-600/25 transition-colors border border-indigo-400/20"
              >
                Submit Micro-Check
              </button>
            ) : (
              <div
                className={`p-4 rounded-xl border space-y-1 ${
                  isCorrect
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                }`}
              >
                <div className="font-bold flex items-center gap-2">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Awesome! You nailed the concept this time.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-400" />
                      <span>Not quite yet. Correct answer: {analysis.microCheckQuestion.correctAnswer}</span>
                    </>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-zinc-200">
                  {analysis.microCheckQuestion.explanation}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#161618] border-t border-white/5 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-200 font-semibold text-xs transition-colors border border-white/5"
          >
            Close Remediation
          </button>
        </div>
      </div>
    </div>
  );
};
