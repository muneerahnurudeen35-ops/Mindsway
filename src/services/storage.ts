import { LearnerProfile, LessonUnit, LearningFormat, LearnerLevel } from '../types';
import { SAMPLE_LESSONS } from '../data/sampleLessons';

const PROFILE_STORAGE_KEY = 'mindsway_learner_profile_v1';
const LESSONS_STORAGE_KEY = 'mindsway_custom_lessons_v1';

export const DEFAULT_PROFILE: LearnerProfile = {
  name: 'Alex Learner',
  level: 'University / College',
  preferredFormats: ['visual', 'interactive', 'audio', 'reading'],
  formatStats: {
    reading: { attempts: 3, totalScore: 190, averageScore: 63, timeSpentSec: 720 },
    visual: { attempts: 4, totalScore: 352, averageScore: 88, timeSpentSec: 840 },
    interactive: { attempts: 3, totalScore: 270, averageScore: 90, timeSpentSec: 900 },
    audio: { attempts: 2, totalScore: 156, averageScore: 78, timeSpentSec: 600 },
    video: { attempts: 2, totalScore: 164, averageScore: 82, timeSpentSec: 450 },
    tutor: { attempts: 3, totalScore: 276, averageScore: 92, timeSpentSec: 1100 },
    flashcards: { attempts: 5, totalScore: 450, averageScore: 90, timeSpentSec: 540 },
    quiz: { attempts: 6, totalScore: 504, averageScore: 84, timeSpentSec: 780 },
  },
  streakDays: 4,
  lastActiveDate: new Date().toISOString(),
  dailyGoalMinutes: 20,
  todayMinutes: 12,
  completedLessonsCount: 3,
  masteredConcepts: [
    'Pulmonary vs. Systemic Circuit',
    'Light Reactions & Photolysis',
    'Cooperative Multitasking vs Preemptive Threads',
  ],
  weakConcepts: [
    {
      conceptName: 'Cardiac Electrical Conduction (AV Node Delay)',
      topicTitle: 'The Human Heart & Cardiovascular Circulation',
      topicId: 'human-heart-circulation',
      failureCount: 2,
      lastFailedDate: new Date(Date.now() - 86400000).toISOString(),
      recommendedFormat: 'visual',
    },
  ],
  activeTopicId: 'human-heart-circulation',
  savedTopicIds: ['human-heart-circulation', 'photosynthesis-cellular-energy', 'python-async-event-loop'],
};

export function loadLearnerProfile(): LearnerProfile {
  try {
    const data = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (data) {
      return { ...DEFAULT_PROFILE, ...JSON.parse(data) };
    }
  } catch (e) {
    console.error('Error loading profile from localStorage:', e);
  }
  return DEFAULT_PROFILE;
}

export function saveLearnerProfile(profile: LearnerProfile): void {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Error saving profile:', e);
  }
}

export function loadAllLessons(): LessonUnit[] {
  try {
    const data = localStorage.getItem(LESSONS_STORAGE_KEY);
    const custom: LessonUnit[] = data ? JSON.parse(data) : [];
    // Combine sample lessons with custom created lessons, avoiding duplicates by id
    const map = new Map<string, LessonUnit>();
    SAMPLE_LESSONS.forEach((l) => map.set(l.id, l));
    custom.forEach((l) => map.set(l.id, l));
    return Array.from(map.values());
  } catch (e) {
    console.error('Error loading lessons:', e);
    return SAMPLE_LESSONS;
  }
}

export function saveCustomLesson(lesson: LessonUnit): void {
  try {
    const existing = loadAllLessons();
    const filtered = existing.filter((l) => l.id !== lesson.id);
    const updated = [lesson, ...filtered];
    const customOnly = updated.filter((l) => l.isCustom);
    localStorage.setItem(LESSONS_STORAGE_KEY, JSON.stringify(customOnly));
  } catch (e) {
    console.error('Error saving custom lesson:', e);
  }
}

export function updateFormatPerformance(
  format: LearningFormat,
  scorePercent: number,
  timeSpentSec: number = 180
): LearnerProfile {
  const profile = loadLearnerProfile();
  const currentFormatStat = profile.formatStats[format] || {
    attempts: 0,
    totalScore: 0,
    averageScore: 0,
    timeSpentSec: 0,
  };

  const newAttempts = currentFormatStat.attempts + 1;
  const newTotal = currentFormatStat.totalScore + scorePercent;
  const newAvg = Math.round(newTotal / newAttempts);
  const newTime = currentFormatStat.timeSpentSec + timeSpentSec;

  const updatedFormatStats = {
    ...profile.formatStats,
    [format]: {
      attempts: newAttempts,
      totalScore: newTotal,
      averageScore: newAvg,
      timeSpentSec: newTime,
    },
  };

  const updatedMinutes = profile.todayMinutes + Math.ceil(timeSpentSec / 60);

  const updatedProfile: LearnerProfile = {
    ...profile,
    formatStats: updatedFormatStats,
    todayMinutes: updatedMinutes,
    lastActiveDate: new Date().toISOString(),
  };

  saveLearnerProfile(updatedProfile);
  return updatedProfile;
}

export function recordConceptAttempt(
  conceptName: string,
  isCorrect: boolean,
  topicId: string,
  topicTitle: string
): LearnerProfile {
  const profile = loadLearnerProfile();
  let mastered = [...profile.masteredConcepts];
  let weak = [...profile.weakConcepts];

  // Best format based on statistics
  let bestFormat: LearningFormat = 'visual';
  let bestScore = -1;
  Object.entries(profile.formatStats || {}).forEach(([fmt, stats]) => {
    if (stats.attempts > 0 && stats.averageScore > bestScore && fmt !== 'quiz') {
      bestScore = stats.averageScore;
      bestFormat = fmt as LearningFormat;
    }
  });

  if (isCorrect) {
    if (!mastered.includes(conceptName)) {
      mastered.push(conceptName);
    }
    weak = weak.filter((w) => w.conceptName !== conceptName);
  } else {
    mastered = mastered.filter((m) => m !== conceptName);
    const existingWeak = weak.find((w) => w.conceptName === conceptName);
    if (existingWeak) {
      existingWeak.failureCount += 1;
      existingWeak.lastFailedDate = new Date().toISOString();
      existingWeak.recommendedFormat = bestFormat;
    } else {
      weak.push({
        conceptName,
        topicTitle,
        topicId,
        failureCount: 1,
        lastFailedDate: new Date().toISOString(),
        recommendedFormat: bestFormat,
      });
    }
  }

  const updatedProfile: LearnerProfile = {
    ...profile,
    masteredConcepts: mastered,
    weakConcepts: weak,
    lastActiveDate: new Date().toISOString(),
  };

  saveLearnerProfile(updatedProfile);
  return updatedProfile;
}

