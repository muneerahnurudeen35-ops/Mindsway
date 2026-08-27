import React, { useState } from 'react';
import {
  Brain,
  Flame,
  Clock,
  Sparkles,
  Upload,
  BookOpen,
  User,
  Sliders,
  Type,
  Sun,
  Moon,
  Search,
} from 'lucide-react';
import { LearnerProfile } from '../types';

interface NavbarProps {
  profile: LearnerProfile;
  onOpenUpload: () => void;
  onOpenProfile: () => void;
  onOpenSearch?: () => void;
  textSize: 'normal' | 'large' | 'xlarge';
  onChangeTextSize?: (size: 'normal' | 'large' | 'xlarge') => void;
  onToggleTextSize?: () => void;
  onGoHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  onOpenUpload,
  onOpenProfile,
  onOpenSearch,
  textSize,
  onChangeTextSize,
  onToggleTextSize,
  onGoHome,
}) => {
  const [showAccessMenu, setShowAccessMenu] = useState(false);

  const goalPercent = Math.min(
    100,
    Math.round((profile.todayMinutes / (profile.dailyGoalMinutes || 20)) * 100)
  );

  return (
    <header
      id="app-header"
      className="sticky top-0 z-40 w-full bg-[#111112]/90 backdrop-blur-xl border-b border-white/5 text-[#EDEDED]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand & Logo */}
        <div
          id="brand-logo-btn"
          onClick={onGoHome}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:scale-105 transition-transform border border-indigo-400/20">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-white">
                Mindsway
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                Adaptive AI
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 hidden sm:block">
              Learn the same knowledge in the way that works best for you
            </p>
          </div>
        </div>

        {/* Center / Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            id="nav-search-btn"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#161618] hover:bg-[#1E1E22] text-zinc-300 hover:text-white text-xs font-medium border border-white/10 transition-colors shadow-sm"
          >
            <Search className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden md:inline">Search or prompt any topic</span>
            <span className="md:hidden">Search</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#0A0A0B] text-zinc-400 rounded border border-white/10">
              ⌘K
            </kbd>
          </button>

          <button
            id="nav-upload-material-btn"
            onClick={onOpenUpload}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#161618] hover:bg-[#1E1E22] text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-medium transition-colors shadow-sm"
          >
            <Upload className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Upload Notes / PDF</span>
          </button>
        </div>

        {/* Right Stats & Profile */}
        <div className="flex items-center gap-3">
          {/* Daily Streak */}
          <div
            id="nav-streak-indicator"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-medium"
            title={`${profile.streakDays} day learning streak!`}
          >
            <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>{profile.streakDays}d</span>
          </div>

          {/* Daily Goal Progress */}
          <div
            id="nav-goal-progress"
            className="hidden md:flex items-center gap-2 px-3 py-1 rounded-xl bg-[#161618] border border-white/5 text-xs text-zinc-300"
            title={`Today: ${profile.todayMinutes}m of ${profile.dailyGoalMinutes}m goal`}
          >
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <div className="flex flex-col gap-0.5">
              <div className="flex justify-between text-[10px] text-zinc-400 font-medium">
                <span>{profile.todayMinutes}m</span>
                <span>{profile.dailyGoalMinutes}m</span>
              </div>
              <div className="w-14 h-1.5 bg-[#0A0A0B] rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-500"
                  style={{ width: `${goalPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Accessibility Settings Dropdown */}
          <div className="relative">
            <button
              id="nav-accessibility-toggle-btn"
              onClick={() => setShowAccessMenu(!showAccessMenu)}
              className="p-2 rounded-xl bg-[#161618] hover:bg-[#1E1E22] text-zinc-300 hover:text-white border border-white/10 transition-colors"
              title="Accessibility & Font Size"
            >
              <Type className="w-4 h-4" />
            </button>

            {showAccessMenu && (
              <div
                id="accessibility-popup"
                className="absolute right-0 mt-2 w-56 p-3 bg-[#161618] border border-white/10 rounded-2xl shadow-2xl z-50 text-xs flex flex-col gap-3"
              >
                <div className="font-semibold text-zinc-200 flex items-center justify-between">
                  <span>Reading Text Size</span>
                  <span className="text-[10px] text-zinc-400 uppercase">{textSize}</span>
                </div>
                <div className="grid grid-cols-3 gap-1 bg-[#0A0A0B] p-1 rounded-xl border border-white/5">
                  <button
                    onClick={() => {
                      onChangeTextSize?.('normal');
                      setShowAccessMenu(false);
                    }}
                    className={`py-1 rounded-lg text-center font-medium transition-colors ${
                      textSize === 'normal'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    16px
                  </button>
                  <button
                    onClick={() => {
                      onChangeTextSize?.('large');
                      setShowAccessMenu(false);
                    }}
                    className={`py-1 rounded-lg text-center font-medium transition-colors ${
                      textSize === 'large'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    18px
                  </button>
                  <button
                    onClick={() => {
                      onChangeTextSize?.('xlarge');
                      setShowAccessMenu(false);
                    }}
                    className={`py-1 rounded-lg text-center font-medium transition-colors ${
                      textSize === 'xlarge'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    20px
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile & Efficacy Avatar */}
          <button
            id="nav-profile-btn"
            onClick={onOpenProfile}
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-[#161618] hover:bg-[#1E1E22] border border-white/10 text-zinc-200 text-xs font-medium transition-colors shadow-sm"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-[11px] font-bold text-white border border-white/10">
              {profile.name.charAt(0)}
            </div>
            <span className="hidden sm:inline">{profile.name}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
