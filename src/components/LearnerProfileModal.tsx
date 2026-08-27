import React, { useState } from 'react';
import { LearnerProfile, LearnerLevel, LearningFormat } from '../types';
import {
  User,
  Sparkles,
  Flame,
  Award,
  BarChart3,
  Layers,
  Brain,
  ShieldAlert,
  CheckCircle2,
  Clock,
  RotateCcw,
  BookOpen,
  Headphones,
  Eye,
  Zap,
  Film,
  MessageSquare,
} from 'lucide-react';

interface LearnerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: LearnerProfile;
  onUpdateProfile: (updated: Partial<LearnerProfile>) => void;
  onRemediateConcept: (conceptName: string) => void;
}

export const LearnerProfileModal: React.FC<LearnerProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
  onRemediateConcept,
}) => {
  const [name, setName] = useState(profile.name);
  const [level, setLevel] = useState<LearnerLevel>(profile.level);
  const [dailyGoal, setDailyGoal] = useState(profile.dailyGoalMinutes);

  if (!isOpen) return null;

  const formatList: { id: LearningFormat; label: string; icon: any }[] = [
    { id: 'reading', label: 'Reading', icon: BookOpen },
    { id: 'visual', label: 'Visual', icon: Eye },
    { id: 'interactive', label: 'Interactive', icon: Zap },
    { id: 'audio', label: 'Audio', icon: Headphones },
    { id: 'video', label: 'Video', icon: Film },
    { id: 'tutor', label: 'AI Tutor', icon: MessageSquare },
  ];

  const handleSave = () => {
    onUpdateProfile({
      name: name.trim() || 'Learner',
      level,
      dailyGoalMinutes: dailyGoal,
    });
    onClose();
  };

  return (
    <div
      id="profile-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div
        id="profile-modal-card"
        className="w-full max-w-3xl bg-[#161618] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 bg-[#161618] border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Learner Profile & Adaptive Engine</h3>
              <p className="text-xs text-zinc-400">
                Continuous cognitive performance metrics & format personalization
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-[#1E1E22] transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#0A0A0B] border border-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">
                  Streak
                </span>
                <span className="text-lg font-bold text-white">{profile.streakDays} Days</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0A0A0B] border border-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">
                  Mastered
                </span>
                <span className="text-lg font-bold text-white">
                  {profile.masteredConcepts.length} Concepts
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0A0A0B] border border-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">
                  Needs Review
                </span>
                <span className="text-lg font-bold text-white">
                  {profile.weakConcepts.length} Areas
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0A0A0B] border border-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">
                  Daily Goal
                </span>
                <span className="text-lg font-bold text-white">{profile.dailyGoalMinutes} min</span>
              </div>
            </div>
          </div>

          {/* Format Efficacy & Cognitive Retention Analytics */}
          <div className="p-6 rounded-2xl bg-[#0A0A0B] border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-indigo-400" />
                <span>Format Retention & Comprehension Efficacy</span>
              </h4>
              <span className="text-[11px] text-indigo-300">
                Calculated from quiz scores & recall latency
              </span>
            </div>

            <div className="space-y-3">
              {formatList.map((fmt) => {
                const stat = profile.formatStats[fmt.id] || { attempts: 0, averageScore: 0 };
                const Icon = fmt.icon;
                const score = stat.averageScore || 0;

                return (
                  <div key={fmt.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-zinc-300 font-medium">
                        <Icon className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{fmt.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-zinc-500">{stat.attempts} trials</span>
                        <span className="font-bold text-white font-mono">{score}%</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-[#1E1E22] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          score >= 80
                            ? 'bg-emerald-400'
                            : score >= 60
                            ? 'bg-indigo-400'
                            : 'bg-amber-400'
                        }`}
                        style={{ width: `${score || 5}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weak Concepts Queue */}
          {profile.weakConcepts.length > 0 && (
            <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                <span>Targeted Remediation Queue</span>
              </h4>

              <div className="space-y-2">
                {profile.weakConcepts.map((wc, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#161618] border border-white/5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-bold text-xs text-zinc-200">{wc.conceptName}</div>
                      <div className="text-[11px] text-zinc-400">
                        Topic: {wc.topicTitle} • Missed: {wc.failureCount}x
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onRemediateConcept(wc.conceptName);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Launch Tutor Review</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Editable Settings: Level, Name, Goal */}
          <div className="p-6 rounded-2xl bg-[#0A0A0B] border border-white/5 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
              Personalized Learning Configurations
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161618] border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">
                  Academic / Professional Level
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as LearnerLevel)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161618] border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                >
                  <option value="Secondary School">Secondary School</option>
                  <option value="University / College">University / College</option>
                  <option value="Medical & Professional">Medical & Professional</option>
                  <option value="Lifelong Learner">Lifelong Learner</option>
                  <option value="Beginner / Self-taught">Beginner / Self-taught</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-[#161618] border-t border-white/5 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all border border-indigo-400/20"
          >
            Save Profile Settings
          </button>
        </div>
      </div>
    </div>
  );
};
