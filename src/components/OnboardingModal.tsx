import React, { useState } from 'react';
import {
  Brain,
  BookOpen,
  Headphones,
  Eye,
  Zap,
  Film,
  MessageSquare,
  Sparkles,
  Award,
  Layers,
  ArrowRight,
  Check,
} from 'lucide-react';
import { LearnerLevel, LearningFormat, LearnerProfile } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (updatedData: {
    level: LearnerLevel;
    preferredFormats: LearningFormat[];
    dailyGoalMinutes: number;
    name: string;
  }) => void;
  initialProfile: LearnerProfile;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onComplete,
  initialProfile,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState(initialProfile.name || 'Learner');
  const [level, setLevel] = useState<LearnerLevel>(initialProfile.level || 'University / College');
  const [preferredFormats, setPreferredFormats] = useState<LearningFormat[]>(
    initialProfile.preferredFormats.length > 0
      ? initialProfile.preferredFormats
      : ['visual', 'interactive', 'audio', 'reading']
  );
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(
    initialProfile.dailyGoalMinutes || 20
  );

  if (!isOpen) return null;

  const toggleFormat = (fmt: LearningFormat) => {
    if (preferredFormats.includes(fmt)) {
      if (preferredFormats.length > 1) {
        setPreferredFormats(preferredFormats.filter((f) => f !== fmt));
      }
    } else {
      setPreferredFormats([...preferredFormats, fmt]);
    }
  };

  const levels: { label: LearnerLevel; desc: string }[] = [
    { label: 'Secondary School', desc: 'High school, GCSEs, A-Levels, AP subjects' },
    { label: 'University / College', desc: 'Undergraduate, Master’s, STEM, & Humanities' },
    { label: 'Medical & Professional', desc: 'Medicine, Clinical Boards, Law, Engineering, Certifications' },
    { label: 'Lifelong Learner', desc: 'Curiosity-driven, exploring science, history & arts' },
    { label: 'Beginner / Self-taught', desc: 'Learning new practical technical skills from scratch' },
  ];

  const formatOptions: { id: LearningFormat; label: string; icon: any; desc: string }[] = [
    {
      id: 'visual',
      label: 'Visual & Concept Maps',
      icon: Eye,
      desc: 'Interactive diagrams, process flows, SVG anatomical/molecular blueprints',
    },
    {
      id: 'interactive',
      label: 'Interactive Simulations',
      icon: Zap,
      desc: 'Hands-on decision trees, clickable explorers, drag-and-drop mechanics',
    },
    {
      id: 'audio',
      label: 'Audio Tutor Podcast',
      icon: Headphones,
      desc: 'Natural tutor voiceover with timestamps, speed control, and sync highlight',
    },
    {
      id: 'reading',
      label: 'Structured Reading',
      icon: BookOpen,
      desc: 'Clear headings, bold key concepts, glossary definitions & callout tips',
    },
    {
      id: 'video',
      label: 'Micro-Video Slides',
      icon: Film,
      desc: 'Bite-sized animated walkthroughs with visual cues and synced narration',
    },
    {
      id: 'tutor',
      label: 'Conversational AI Tutor',
      icon: MessageSquare,
      desc: 'Ask questions, detect misconceptions, and receive personalized analogies',
    },
    {
      id: 'flashcards',
      label: 'Spaced Flashcards',
      icon: Layers,
      desc: 'Leitner 5-box memory cards with mnemonics and retention scheduling',
    },
    {
      id: 'quiz',
      label: 'Adaptive Quizzes',
      icon: Award,
      desc: 'Scenario-based, multiple-choice, and short answer with instant remediation',
    },
  ];

  return (
    <div
      id="onboarding-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div
        id="onboarding-card"
        className="w-full max-w-2xl bg-[#161618] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header with progress */}
        <div className="p-6 bg-[#161618] border-b border-white/5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-lg font-bold text-white">Welcome to Mindsway</h2>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              Step {step} of 3
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-[#1E1E22] rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-zinc-100">
                  Tell us about your learning journey
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  We customize the depth, tone, and complexity of explanations to your background.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Maya, Jordan, Alex"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0B] border border-white/10 text-zinc-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-2">
                  Current Education or Learning Stage
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {levels.map((lvl) => (
                    <button
                      key={lvl.label}
                      onClick={() => setLevel(lvl.label)}
                      className={`p-3.5 rounded-2xl text-left border transition-all ${
                        level === lvl.label
                          ? 'bg-indigo-600/15 border-indigo-500 text-white shadow-sm'
                          : 'bg-[#0A0A0B] border-white/5 text-zinc-300 hover:border-white/20'
                      }`}
                    >
                      <div className="font-semibold text-xs text-zinc-100 flex items-center justify-between">
                        <span>{lvl.label}</span>
                        {level === lvl.label && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">{lvl.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-zinc-100">
                  How do you learn best?
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Select your favorite formats. <span className="text-indigo-300 font-medium">Mindsway never permanently locks you into one type</span> — you can switch freely at any second during any lesson!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {formatOptions.map((fmt) => {
                  const Icon = fmt.icon;
                  const isSelected = preferredFormats.includes(fmt.id);
                  return (
                    <button
                      key={fmt.id}
                      onClick={() => toggleFormat(fmt.id)}
                      className={`p-3.5 rounded-2xl text-left border transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'bg-indigo-600/15 border-indigo-500 text-white shadow-sm'
                          : 'bg-[#0A0A0B] border-white/5 text-zinc-300 hover:border-white/20'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-[#1E1E22] text-zinc-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-xs text-zinc-100 flex items-center justify-between">
                          <span>{fmt.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                        </div>
                        <p className="text-[11px] text-zinc-400 mt-0.5 leading-tight">{fmt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-zinc-100">
                  Set your daily learning goal
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Consistent micro-learning creates long-term conceptual retention.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[10, 15, 20, 30].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setDailyGoalMinutes(mins)}
                    className={`py-4 px-3 rounded-2xl border text-center transition-all ${
                      dailyGoalMinutes === mins
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                        : 'bg-[#0A0A0B] border-white/5 text-zinc-300 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xl font-bold block">{mins}m</span>
                    <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">
                      {mins <= 10 ? 'Casual' : mins <= 20 ? 'Standard' : 'Intensive'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-3 mt-4">
                <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div className="text-xs text-zinc-300">
                  <span className="font-semibold text-indigo-200 block mb-0.5">
                    Mindsway's Adaptive AI Core
                  </span>
                  As you interact with lessons and quizzes, Mindsway measures which formats give you the highest retention and automatically tailors future units to your strengths.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-6 bg-[#161618] border-t border-white/5 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep((step - 1) as any)}
              className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((step + 1) as any)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-colors border border-indigo-400/20"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() =>
                onComplete({
                  name: name.trim() || 'Learner',
                  level,
                  preferredFormats,
                  dailyGoalMinutes,
                })
              }
              className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all border border-indigo-400/20"
            >
              <span>Start Learning</span>
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
