import React, { useState } from 'react';
import { LessonUnit, LearnerProfile, LearningFormat } from '../types';
import {
  Sparkles,
  Search,
  BookOpen,
  Headphones,
  Eye,
  Zap,
  Film,
  MessageSquare,
  Layers,
  Award,
  Upload,
  ArrowRight,
  Flame,
  CheckCircle2,
  Clock,
  PlusCircle,
  Brain,
  ShieldAlert,
  Compass,
} from 'lucide-react';
import { generateLessonApi } from '../services/api';

interface DashboardProps {
  lessons: LessonUnit[];
  profile: LearnerProfile;
  onSelectLesson: (lesson: LessonUnit, preferredFormat?: LearningFormat) => void;
  onOpenUpload: () => void;
  onOpenProfile: () => void;
  onLessonCreated: (newLesson: LessonUnit) => void;
  onRemediateConcept: (conceptName: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  lessons,
  profile,
  onSelectLesson,
  onOpenUpload,
  onOpenProfile,
  onLessonCreated,
  onRemediateConcept,
}) => {
  const [topicInput, setTopicInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Biology & Medicine',
    'Computer Science',
    'Physics & Chemistry',
    'Engineering & Math',
  ];

  const suggestedTopics = [
    'Quantum Computing Superposition & Entanglement',
    'Neural Synapse Neurotransmitter Reuptake',
    'CRISPR-Cas9 Gene Editing Mechanism',
    'Kubernetes Pod Scheduling Architecture',
  ];

  const handleGenerateTopic = async (topicToBuild?: string) => {
    const topic = topicToBuild || topicInput.trim();
    if (!topic || isGenerating) return;

    setIsGenerating(true);
    setGenerationStep('Breaking down educational concepts & extracting key mechanisms...');

    try {
      setTimeout(() => {
        setGenerationStep('Synthesizing reading text, voiceover script & SVG visual diagram...');
      }, 1500);

      setTimeout(() => {
        setGenerationStep('Generating hands-on simulations, spaced flashcards & adaptive quiz...');
      }, 3000);

      const newLesson = await generateLessonApi({
        topic,
        preferences: profile.preferredFormats,
        learnerLevel: profile.level,
      });

      onLessonCreated(newLesson);
      setTopicInput('');
      onSelectLesson(newLesson);
    } catch (err) {
      console.error('Lesson generation error:', err);
    } finally {
      setIsGenerating(false);
      setGenerationStep('');
    }
  };

  const filteredLessons = lessons.filter((l) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      l.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      (selectedCategory === 'Biology & Medicine' &&
        (l.category.includes('Biology') || l.category.includes('Medicine'))) ||
      (selectedCategory === 'Physics & Chemistry' &&
        (l.category.includes('Physics') || l.category.includes('Chemistry')));

    const matchesSearch =
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.overview || l.description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Calculate user's best learning format
  let bestFormatName = 'Visual Diagrams';
  let highestScore = 0;
  Object.entries(profile.formatStats || {}).forEach(([fmt, stat]) => {
    if (stat.attempts > 0 && stat.averageScore > highestScore) {
      highestScore = stat.averageScore;
      bestFormatName = fmt.charAt(0).toUpperCase() + fmt.slice(1);
    }
  });

  return (
    <div id="dashboard-container" className="min-h-screen bg-[#0A0A0B] text-[#EDEDED] pb-20">
      {/* Top Banner: Greeting & Adaptive Intelligence Insight */}
      <section className="bg-gradient-to-b from-[#111112] via-[#111112]/60 to-transparent border-b border-white/5 pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {profile.level}
                </span>
                <span className="text-xs text-zinc-400">Personalized Learning Hub</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Welcome back, <span className="text-indigo-400">{profile.name}</span>
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl">
                Mindsway breaks any subject into multiple formats: reading, audio, visual schematics, interactive simulations, and adaptive quizzes.
              </p>
            </div>

            {/* Daily Stats Pill Box */}
            <div className="flex items-center gap-3 bg-[#161618] border border-white/5 p-2 sm:p-3 rounded-2xl self-start md:self-center shadow-lg">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <Flame className="w-4 h-4 text-amber-400" />
                <div className="text-left">
                  <span className="text-[10px] font-bold text-amber-300 block leading-none">STREAK</span>
                  <span className="text-xs font-black text-white">{profile.streakDays} Days</span>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <div className="text-left">
                  <span className="text-[10px] font-bold text-emerald-300 block leading-none">MASTERED</span>
                  <span className="text-xs font-black text-white">{profile.masteredConcepts.length} Topics</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Generator Search Bar */}
          <div className="p-2 sm:p-3 rounded-3xl bg-[#161618] border border-white/10 shadow-2xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGenerateTopic();
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
            >
              <div className="flex-1 flex items-center gap-3 px-4 py-2">
                <Brain className="w-5 h-5 text-indigo-400 shrink-0" />
                <input
                  type="text"
                  value={topicInput}
                  disabled={isGenerating}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder="What would you like to master? (e.g. 'Action Potentials in Neurons', 'React Fiber Architecture')..."
                  className="w-full bg-transparent text-sm sm:text-base text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 px-2 pb-2 sm:pb-0">
                <button
                  type="button"
                  onClick={onOpenUpload}
                  className="px-4 py-3 rounded-2xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-300 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
                  title="Upload PDF or notes"
                >
                  <Upload className="w-4 h-4 text-indigo-400" />
                  <span className="hidden sm:inline">Upload Notes / PDF</span>
                </button>

                <button
                  type="submit"
                  disabled={!topicInput.trim() || isGenerating}
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all shrink-0 border border-indigo-400/20"
                >
                  <span>{isGenerating ? 'Generating...' : 'Transform Subject'}</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Generation Progress Bar */}
            {isGenerating && (
              <div className="mt-3 p-4 rounded-2xl bg-[#111112] border border-indigo-500/30 animate-fadeIn space-y-2">
                <div className="flex items-center justify-between text-xs text-indigo-200">
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
                    <span className="font-semibold">{generationStep}</span>
                  </div>
                  <span className="font-mono text-[11px] text-indigo-400">AI Architect at work</span>
                </div>
                <div className="w-full h-1.5 bg-[#0A0A0B] rounded-full overflow-hidden border border-white/5">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 animate-pulse w-3/4 rounded-full" />
                </div>
              </div>
            )}

            {/* Quick Suggestions Chips */}
            <div className="pt-3 px-3 flex items-center gap-2 overflow-x-auto text-xs">
              <span className="text-[11px] font-semibold text-zinc-500 shrink-0">Explore ideas:</span>
              {suggestedTopics.map((top, idx) => (
                <button
                  key={idx}
                  onClick={() => handleGenerateTopic(top)}
                  className="px-3 py-1 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-300 hover:text-white border border-white/5 whitespace-nowrap text-[11px] transition-colors"
                >
                  {top}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Targeted Weak Concepts Callout Banner (if user has missed items) */}
        {profile.weakConcepts.length > 0 && (
          <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-950/20 via-[#161618] to-[#161618] border border-rose-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/20">
                  Adaptive Remediation Queue ({profile.weakConcepts.length})
                </span>
                <h3 className="text-base font-bold text-white mt-1">
                  Reinforce:{' '}
                  <span className="text-rose-300">
                    {profile.weakConcepts.map((w) => w.conceptName).slice(0, 3).join(', ')}
                  </span>
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Our system detected slight misconceptions in these concepts during your previous quiz sessions.
                </p>
              </div>
            </div>

            <button
              onClick={() => onRemediateConcept(profile.weakConcepts[0].conceptName)}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs shadow-md shadow-rose-600/20 flex items-center gap-1.5 transition-colors self-start md:self-center"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Remediation Tutor</span>
            </button>
          </div>
        )}

        {/* Explore Lessons Section with Filter & Search */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-indigo-400" />
                <span>Available Curated & Custom Modules</span>
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Select any module below. You can freely switch across all 8 formats at any time.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#161618] border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : 'bg-[#161618] border-white/5 text-zinc-400 hover:border-white/10 hover:text-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Lessons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="p-6 rounded-3xl bg-[#161618] border border-white/5 hover:border-indigo-500/40 shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Category & Time */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold px-2.5 py-0.5 rounded-full bg-[#1E1E22] text-zinc-300 border border-white/5">
                      {lesson.category}
                    </span>
                    <span className="text-zinc-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{lesson.estimatedMinutes} min</span>
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed line-clamp-3">
                      {lesson.overview || lesson.description || 'Comprehensive learning module.'}
                    </p>
                  </div>

                  {/* Key Concepts Preview */}
                  {lesson.keyConcepts && lesson.keyConcepts.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-white/5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        Concepts Covered:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {lesson.keyConcepts.slice(0, 3).map((kc) => (
                          <span
                            key={kc.id}
                            className="px-2 py-0.5 rounded-lg bg-[#111112] border border-white/5 text-[10px] text-indigo-300"
                          >
                            {kc.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Multi-Format Launchers */}
                <div className="pt-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400 font-medium">
                    <span>Available Formats:</span>
                    <div className="flex items-center gap-1.5 text-indigo-400">
                      <span title="Reading"><BookOpen className="w-3.5 h-3.5" /></span>
                      <span title="Audio"><Headphones className="w-3.5 h-3.5" /></span>
                      <span title="Visual"><Eye className="w-3.5 h-3.5" /></span>
                      <span title="Interactive"><Zap className="w-3.5 h-3.5" /></span>
                      <span title="Video"><Film className="w-3.5 h-3.5" /></span>
                      <span title="AI Tutor"><MessageSquare className="w-3.5 h-3.5" /></span>
                      <span title="Flashcards"><Layers className="w-3.5 h-3.5" /></span>
                      <span title="Quiz"><Award className="w-3.5 h-3.5" /></span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectLesson(lesson)}
                    className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition-colors border border-indigo-400/20"
                  >
                    <span>Start Learning</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
