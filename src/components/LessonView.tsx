import React, { useState } from 'react';
import { LessonUnit, LearningFormat, LearnerProfile } from '../types';
import {
  BookOpen,
  Headphones,
  Eye,
  Zap,
  Film,
  MessageSquare,
  Layers,
  Award,
  ArrowLeft,
  Sparkles,
  Share2,
  Clock,
  BarChart2,
  CheckCircle2,
} from 'lucide-react';
import { ReadingMode } from './modes/ReadingMode';
import { AudioMode } from './modes/AudioMode';
import { VisualMode } from './modes/VisualMode';
import { InteractiveMode } from './modes/InteractiveMode';
import { VideoMode } from './modes/VideoMode';
import { AITutorMode } from './modes/AITutorMode';
import { FlashcardMode } from './modes/FlashcardMode';
import { QuizMode } from './modes/QuizMode';

interface LessonViewProps {
  lesson: LessonUnit;
  initialFormat?: LearningFormat;
  profile: LearnerProfile;
  textSize: 'normal' | 'large' | 'xlarge';
  onBackToDashboard: () => void;
  onRecordQuizResult: (
    scorePercent: number,
    testedConcepts: { name: string; correct: boolean; topicId: string; topicTitle: string }[]
  ) => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  initialFormat = 'reading',
  profile,
  textSize,
  onBackToDashboard,
  onRecordQuizResult,
}) => {
  const [activeFormat, setActiveFormat] = useState<LearningFormat>(initialFormat);
  const [tutorQueryTerm, setTutorQueryTerm] = useState<string | undefined>(undefined);

  const formatTabs: { id: LearningFormat; label: string; icon: any; color: string }[] = [
    { id: 'reading', label: 'Reading', icon: BookOpen, color: 'text-sky-400' },
    { id: 'audio', label: 'Audio Tutor', icon: Headphones, color: 'text-indigo-400' },
    { id: 'visual', label: 'Visual Diagram', icon: Eye, color: 'text-emerald-400' },
    { id: 'interactive', label: 'Interactive', icon: Zap, color: 'text-amber-400' },
    { id: 'video', label: 'Video Walkthrough', icon: Film, color: 'text-rose-400' },
    { id: 'tutor', label: 'AI Tutor Chat', icon: MessageSquare, color: 'text-purple-400' },
    { id: 'flashcards', label: 'Flashcards', icon: Layers, color: 'text-teal-400' },
    { id: 'quiz', label: 'Quiz', icon: Award, color: 'text-yellow-400' },
  ];

  // Best recommended format according to stats
  let recommendedFormat: LearningFormat = 'visual';
  let bestScore = -1;
  Object.entries(profile.formatStats || {}).forEach(([fmt, stats]) => {
    if (stats.attempts > 0 && stats.averageScore > bestScore && fmt !== 'quiz') {
      bestScore = stats.averageScore;
      recommendedFormat = fmt as LearningFormat;
    }
  });

  const handleAskTutor = (term: string) => {
    setTutorQueryTerm(term);
    setActiveFormat('tutor');
  };

  return (
    <div id="lesson-view-wrapper" className="min-h-screen bg-[#0A0A0B] text-[#EDEDED] pb-20">
      {/* Top Sticky Navigation Bar */}
      <div className="sticky top-16 z-30 bg-[#111112]/95 backdrop-blur-md border-b border-white/5 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Back Button & Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBackToDashboard}
              className="p-2 rounded-xl bg-[#161618] hover:bg-[#1E1E22] text-zinc-300 hover:text-white border border-white/10 transition-colors shrink-0"
              title="Return to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="truncate">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#1E1E22] text-zinc-300 border border-white/5">
                  {lesson.category}
                </span>
                <span className="text-[10px] font-semibold text-zinc-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-zinc-400" />
                  <span>{lesson.estimatedMinutes} min</span>
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-bold text-white truncate mt-0.5">
                {lesson.title}
              </h1>
            </div>
          </div>

          {/* Recommended format indicator badge */}
          {recommendedFormat && recommendedFormat !== activeFormat && (
            <button
              onClick={() => setActiveFormat(recommendedFormat)}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-300 text-xs font-semibold transition-colors shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Recommended for you: Switch to {recommendedFormat.toUpperCase()}</span>
            </button>
          )}
        </div>

        {/* Format Switcher Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 overflow-x-auto pb-2.5 pt-1 scrollbar-none">
          {formatTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFormat === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveFormat(tab.id);
                  if (tab.id !== 'tutor') setTutorQueryTerm(undefined);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                  isActive
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/25 scale-[1.02]'
                    : 'bg-[#161618] border-white/5 text-zinc-400 hover:bg-[#1E1E22] hover:border-white/10 hover:text-zinc-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : tab.color}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeFormat === 'reading' && (
          <ReadingMode
            content={lesson.readingContent}
            keyConcepts={lesson.keyConcepts}
            textSize={textSize}
            onAskTutorAboutTerm={handleAskTutor}
          />
        )}

        {activeFormat === 'audio' && (
          <AudioMode content={lesson.audioContent} title={lesson.title} />
        )}

        {activeFormat === 'visual' && (
          <VisualMode content={lesson.visualContent} title={lesson.title} />
        )}

        {activeFormat === 'interactive' && (
          <InteractiveMode content={lesson.interactiveContent} title={lesson.title} />
        )}

        {activeFormat === 'video' && (
          <VideoMode content={lesson.videoContent} title={lesson.title} />
        )}

        {activeFormat === 'tutor' && (
          <AITutorMode
            topicTitle={lesson.title}
            userWeakAreas={profile.weakConcepts.map((w) => w.conceptName)}
            initialQuestion={tutorQueryTerm}
          />
        )}

        {activeFormat === 'flashcards' && (
          <FlashcardMode flashcards={lesson.flashcards} title={lesson.title} />
        )}

        {activeFormat === 'quiz' && (
          <QuizMode
            quiz={lesson.quiz}
            topicId={lesson.id}
            topicTitle={lesson.title}
            formatUsed={activeFormat}
            onRecordResult={onRecordQuizResult}
            onSwitchFormat={(fmt) => setActiveFormat(fmt)}
          />
        )}
      </main>
    </div>
  );
};
