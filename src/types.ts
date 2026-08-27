export type LearningFormat =
  | 'reading'
  | 'audio'
  | 'visual'
  | 'interactive'
  | 'video'
  | 'tutor'
  | 'quiz'
  | 'flashcards';

export type LearnerLevel =
  | 'Secondary School'
  | 'University / College'
  | 'Medical & Professional'
  | 'Lifelong Learner'
  | 'Beginner / Self-taught';

export interface Concept {
  id: string;
  name: string;
  summary: string;
  isMastered?: boolean;
  needsRevision?: boolean;
  lastTestedScore?: number;
}

export interface ReadingSection {
  id: string;
  heading: string;
  content: string;
  keyTerms?: { term: string; definition: string }[];
  callout?: string;
}

export interface ReadingContent {
  sections: ReadingSection[];
  summary: string;
  practicalExamples: string[];
}

export interface AudioSection {
  timestamp: string;
  heading: string;
  narration: string;
}

export interface AudioContent {
  tutorPersona: string;
  fullScript: string;
  sections: AudioSection[];
}

export interface VisualDiagramNode {
  id: string;
  label: string;
  description: string;
  color?: string;
  x?: number;
  y?: number;
}

export interface VisualDiagramConnection {
  from: string;
  to: string;
  label?: string;
}

export interface VisualDiagramStep {
  step: number;
  title: string;
  description: string;
  visualIcon?: string;
}

export interface VisualDiagram {
  id: string;
  title: string;
  type: 'concept-map' | 'timeline' | 'process-flow' | 'comparison' | 'svg';
  takeaway: string;
  nodes?: VisualDiagramNode[];
  connections?: VisualDiagramConnection[];
  steps?: VisualDiagramStep[];
  svgIllustration?: string;
}

export interface VisualContent {
  diagrams: VisualDiagram[];
}

export interface ScenarioOption {
  text: string;
  feedback: string;
  isBest: boolean;
}

export interface InteractiveActivity {
  id: string;
  type: 'scenario-decision' | 'clickable-breakdown' | 'drag-drop-matching' | 'step-simulation';
  title: string;
  instruction: string;
  scenario?: {
    scenarioText: string;
    options: ScenarioOption[];
  };
  clickableParts?: {
    id: string;
    label: string;
    detail: string;
    icon?: string;
  }[];
  matchingPairs?: {
    left: string;
    right: string;
  }[];
  simulationData?: {
    initialState: string;
    steps: { action: string; result: string; visualChange: string }[];
  };
}

export interface InteractiveContent {
  activities: InteractiveActivity[];
}

export interface MicroSlide {
  id: string;
  title: string;
  durationSec: number;
  bulletPoints: string[];
  visualCue: string;
  spokenText: string;
  animationType: string;
}

export interface VideoContent {
  microSlides: MicroSlide[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  mnemonic?: string;
  conceptTag: string;
  leitnerBox: number; // 1 to 5
  lastReviewDate?: string;
  nextReviewDate?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'scenario' | 'short-answer' | 'matching';
  question: string;
  options?: string[];
  correctAnswer: string | number | string[];
  explanation: string;
  conceptTested: string;
  hint: string;
}

export interface LessonUnit {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  overview: string;
  description?: string;
  keyConcepts: Concept[];
  readingContent: ReadingContent;
  audioContent: AudioContent;
  visualContent: VisualContent;
  interactiveContent: InteractiveContent;
  videoContent: VideoContent;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  createdAt?: string;
  isCustom?: boolean;
}

export interface FormatPerformance {
  attempts: number;
  totalScore: number;
  averageScore: number;
  timeSpentSec: number;
}

export interface LearnerProfile {
  name: string;
  level: LearnerLevel;
  preferredFormats: LearningFormat[];
  formatStats: Record<LearningFormat, FormatPerformance>;
  streakDays: number;
  lastActiveDate: string;
  dailyGoalMinutes: number;
  todayMinutes: number;
  completedLessonsCount: number;
  masteredConcepts: string[];
  weakConcepts: {
    conceptName: string;
    topicTitle: string;
    topicId: string;
    failureCount: number;
    lastFailedDate: string;
    recommendedFormat: LearningFormat;
  }[];
  activeTopicId: string | null;
  savedTopicIds: string[];
  onboardingCompleted?: boolean;
}

export interface RemedialAnalysis {
  misconceptionAnalysis: string;
  simplifiedExplanation: string;
  newAnalogy: string;
  goldenRule: string;
  recommendedFormat: LearningFormat;
  formatReasoning: string;
  microCheckQuestion: {
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  };
}
