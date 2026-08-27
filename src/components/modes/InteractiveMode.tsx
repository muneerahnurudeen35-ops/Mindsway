import React, { useState } from 'react';
import { InteractiveContent, InteractiveActivity, ScenarioOption } from '../../types';
import {
  Zap,
  CheckCircle,
  XCircle,
  HelpCircle,
  Sparkles,
  Layers,
  Cpu,
  Activity,
  Shield,
  RotateCcw,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface InteractiveModeProps {
  content: InteractiveContent;
  title: string;
}

export const InteractiveMode: React.FC<InteractiveModeProps> = ({ content, title }) => {
  const [activeActivityIndex, setActiveActivityIndex] = useState(0);

  // Scenario state
  const [selectedOption, setSelectedOption] = useState<ScenarioOption | null>(null);

  // Clickable breakdown state
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);

  // Drag-and-drop matching state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<{ [left: string]: string }>({});
  const [wrongMatches, setWrongMatches] = useState<string[]>([]);

  const activities = content.activities || [];
  const currentActivity = activities[activeActivityIndex] || activities[0];

  if (!currentActivity) {
    return (
      <div className="p-8 text-center text-zinc-400 bg-[#161618] rounded-3xl border border-white/5">
        No interactive simulations configured for this lesson.
      </div>
    );
  }

  const handleMatchAttempt = (rightItem: string) => {
    if (!selectedLeft) return;
    if (!currentActivity.matchingPairs) return;

    const pair = currentActivity.matchingPairs.find((p) => p.left === selectedLeft);
    if (pair && pair.right === rightItem) {
      // Correct Match!
      const newMatches = { ...matchedPairs, [selectedLeft]: rightItem };
      setMatchedPairs(newMatches);
      setSelectedLeft(null);

      // Check if all matched
      if (Object.keys(newMatches).length === currentActivity.matchingPairs.length) {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }
    } else {
      // Wrong Match
      setWrongMatches((prev) => [...prev, selectedLeft]);
      setTimeout(() => {
        setWrongMatches((prev) => prev.filter((item) => item !== selectedLeft));
        setSelectedLeft(null);
      }, 700);
    }
  };

  const resetActivity = () => {
    setSelectedOption(null);
    setSelectedPartId(null);
    setSelectedLeft(null);
    setMatchedPairs({});
    setWrongMatches([]);
  };

  return (
    <div id="interactive-mode-container" className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Activity Switcher Tabs if multiple */}
      {activities.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {activities.map((act, idx) => (
            <button
              key={act.id || idx}
              onClick={() => {
                setActiveActivityIndex(idx);
                resetActivity();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                activeActivityIndex === idx
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                  : 'bg-[#161618] border-white/5 text-zinc-400 hover:border-white/10 hover:text-zinc-200'
              }`}
            >
              Activity {idx + 1}: {act.title}
            </button>
          ))}
        </div>
      )}

      {/* Main Interactive Stage */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#161618] border border-white/5 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Interactive Activity
              </span>
              <span className="text-xs text-zinc-400 capitalize">
                {currentActivity.type.replace('-', ' ')}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">{currentActivity.title}</h2>
          </div>

          <button
            onClick={resetActivity}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-300 hover:text-white border border-white/10 text-xs font-medium self-start sm:self-center transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Activity</span>
          </button>
        </div>

        {/* Instruction Header */}
        <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 flex items-start gap-3">
          <Zap className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white block mb-0.5">Instructions</span>
            <p className="text-zinc-300">{currentActivity.instruction}</p>
          </div>
        </div>

        {/* TYPE 1: Scenario Decision Simulator */}
        {currentActivity.type === 'scenario-decision' && currentActivity.scenario && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-[#0A0A0B] border border-white/5 text-xs sm:text-sm text-zinc-200 leading-relaxed font-serif">
              "{currentActivity.scenario.scenarioText}"
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                Choose the best action / analysis:
              </span>
              {currentActivity.scenario.options.map((opt, idx) => {
                const isSelected = selectedOption?.text === opt.text;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedOption(opt);
                      if (opt.isBest) {
                        confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
                      }
                    }}
                    className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-start justify-between gap-4 ${
                      isSelected
                        ? opt.isBest
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-100 shadow-md'
                          : 'bg-rose-500/10 border-rose-500 text-rose-100 shadow-md'
                        : 'bg-[#1E1E22] border-white/5 hover:bg-[#25252A] hover:border-white/10 text-zinc-200'
                    }`}
                  >
                    <span>{opt.text}</span>
                    {isSelected && (
                      <div className="shrink-0 mt-0.5">
                        {opt.isBest ? (
                          <CheckCircle className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400" />
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Scenario Live Feedback Banner */}
            {selectedOption && (
              <div
                className={`p-5 rounded-2xl border animate-fadeIn space-y-2 ${
                  selectedOption.isBest
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                }`}
              >
                <div className="font-bold text-xs flex items-center gap-2">
                  {selectedOption.isBest ? (
                    <>
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      <span>Optimal Decision Evaluated!</span>
                    </>
                  ) : (
                    <>
                      <HelpCircle className="w-4 h-4 text-rose-400" />
                      <span>Alternative Path Analysis:</span>
                    </>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-zinc-200">
                  {selectedOption.feedback}
                </p>
              </div>
            )}
          </div>
        )}

        {/* TYPE 2: Clickable Component Breakdown */}
        {currentActivity.type === 'clickable-breakdown' && currentActivity.clickableParts && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {currentActivity.clickableParts.map((part) => {
                const isSelected = selectedPartId === part.id;
                return (
                  <button
                    key={part.id}
                    onClick={() => setSelectedPartId(part.id)}
                    className={`p-4 rounded-2xl border text-center transition-all flex flex-col items-center gap-3 ${
                      isSelected
                        ? 'bg-indigo-500/10 border-indigo-500 text-white shadow-lg scale-105'
                        : 'bg-[#1E1E22] border-white/5 hover:border-white/10 hover:bg-[#25252A] text-zinc-300'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-[#0A0A0B] text-zinc-400 border border-white/5'
                      }`}
                    >
                      <Layers className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-xs">{part.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Component Deep Breakdown */}
            {selectedPartId && (
              <div className="p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 animate-fadeIn space-y-3">
                {(() => {
                  const part = currentActivity.clickableParts.find((p) => p.id === selectedPartId);
                  if (!part) return null;
                  return (
                    <>
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                        <h4 className="font-bold text-sm text-indigo-200">{part.label}</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                        {part.detail}
                      </p>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {/* TYPE 3: Drag & Drop / Tap Matching Activity */}
        {currentActivity.type === 'drag-drop-matching' && currentActivity.matchingPairs && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column Concepts */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-2">
                  1. Select a Concept:
                </span>
                {currentActivity.matchingPairs.map((pair, idx) => {
                  const isMatched = !!matchedPairs[pair.left];
                  const isSelected = selectedLeft === pair.left;
                  const isWrong = wrongMatches.includes(pair.left);
                  return (
                    <button
                      key={idx}
                      disabled={isMatched}
                      onClick={() => setSelectedLeft(pair.left)}
                      className={`w-full p-3.5 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between gap-3 ${
                        isMatched
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 opacity-60'
                          : isWrong
                          ? 'bg-rose-500/10 border-rose-500 text-rose-200 animate-shake'
                          : isSelected
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                          : 'bg-[#1E1E22] border-white/5 text-zinc-200 hover:border-white/10'
                      }`}
                    >
                      <span>{pair.left}</span>
                      {isMatched && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Right Column Definitions */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-2">
                  2. Match with its Definition:
                </span>
                {currentActivity.matchingPairs.map((pair, idx) => {
                  const isMatched = Object.values(matchedPairs).includes(pair.right);
                  return (
                    <button
                      key={idx}
                      disabled={isMatched || !selectedLeft}
                      onClick={() => handleMatchAttempt(pair.right)}
                      className={`w-full p-3.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between gap-3 ${
                        isMatched
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 opacity-60'
                          : selectedLeft
                          ? 'bg-[#1E1E22] border-indigo-500/60 hover:bg-indigo-500/10 text-zinc-200 cursor-pointer shadow-sm'
                          : 'bg-[#161618] border-white/5 text-zinc-600 cursor-not-allowed'
                      }`}
                    >
                      <span className="leading-relaxed">{pair.right}</span>
                      {isMatched && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Completion Banner */}
            {Object.keys(matchedPairs).length === currentActivity.matchingPairs.length && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-xs font-semibold text-center animate-fadeIn">
                🎉 All {currentActivity.matchingPairs.length} pairs successfully matched! Great conceptual association.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
