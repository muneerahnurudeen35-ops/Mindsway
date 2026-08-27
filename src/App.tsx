import React, { useState, useEffect } from 'react';
import {
  LessonUnit,
  LearnerProfile,
  LearningFormat,
} from './types';
import {
  loadLearnerProfile,
  saveLearnerProfile,
  loadAllLessons,
  saveCustomLesson,
  updateFormatPerformance,
  recordConceptAttempt,
} from './services/storage';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { LessonView } from './components/LessonView';
import { OnboardingModal } from './components/OnboardingModal';
import { StudyMaterialUploadModal } from './components/StudyMaterialUploadModal';
import { LearnerProfileModal } from './components/LearnerProfileModal';

export default function App() {
  const [profile, setProfile] = useState<LearnerProfile>(loadLearnerProfile());
  const [lessons, setLessons] = useState<LessonUnit[]>(loadAllLessons());
  const [activeLesson, setActiveLesson] = useState<LessonUnit | null>(null);
  const [activeLessonInitialFormat, setActiveLessonInitialFormat] = useState<LearningFormat>('reading');

  // Modals
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(!profile.onboardingCompleted);
  const [isUploadOpen, setIsUploadOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  // Accessibility & UI settings
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xlarge'>('normal');

  useEffect(() => {
    // Reload lessons and profile on mount
    setProfile(loadLearnerProfile());
    setLessons(loadAllLessons());
  }, []);

  const handleCompleteOnboarding = (data: {
    level: any;
    preferredFormats: LearningFormat[];
    dailyGoalMinutes: number;
    name: string;
  }) => {
    const updated: LearnerProfile = {
      ...profile,
      name: data.name,
      level: data.level,
      preferredFormats: data.preferredFormats,
      dailyGoalMinutes: data.dailyGoalMinutes,
      onboardingCompleted: true,
    };
    saveLearnerProfile(updated);
    setProfile(updated);
    setIsOnboardingOpen(false);
  };

  const handleUpdateProfile = (updatedFields: Partial<LearnerProfile>) => {
    const updated: LearnerProfile = {
      ...profile,
      ...updatedFields,
    };
    saveLearnerProfile(updated);
    setProfile(updated);
  };

  const handleLessonCreated = (newLesson: LessonUnit) => {
    saveCustomLesson(newLesson);
    setLessons(loadAllLessons());
  };

  const handleSelectLesson = (lesson: LessonUnit, preferredFormat?: LearningFormat) => {
    setActiveLesson(lesson);
    if (preferredFormat) {
      setActiveLessonInitialFormat(preferredFormat);
    } else {
      // Pick user's top preferred format or reading
      const firstPref = profile.preferredFormats[0] || 'reading';
      setActiveLessonInitialFormat(firstPref);
    }
  };

  const handleRecordQuizResult = (
    scorePercent: number,
    testedConcepts: { name: string; correct: boolean; topicId: string; topicTitle: string }[]
  ) => {
    // Update format stats
    let currentUpdated = updateFormatPerformance(activeLessonInitialFormat, scorePercent);

    // Update concepts
    testedConcepts.forEach((c) => {
      currentUpdated = recordConceptAttempt(c.name, c.correct, c.topicId, c.topicTitle);
    });

    setProfile({ ...currentUpdated });
  };

  const handleRemediateConcept = (conceptName: string) => {
    // Find lesson that has this concept or current active lesson
    const targetLesson =
      lessons.find(
        (l) =>
          l.keyConcepts?.some((kc) =>
            kc.name.toLowerCase().includes(conceptName.toLowerCase())
          ) || l.title.toLowerCase().includes(conceptName.toLowerCase())
      ) || lessons[0];

    if (targetLesson) {
      setActiveLesson(targetLesson);
      setActiveLessonInitialFormat('tutor');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDED] flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Main Navigation */}
      <Navbar
        profile={profile}
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onGoHome={() => setActiveLesson(null)}
        textSize={textSize}
        onToggleTextSize={() => {
          setTextSize((prev) =>
            prev === 'normal' ? 'large' : prev === 'large' ? 'xlarge' : 'normal'
          );
        }}
      />

      {/* Primary Workspace View */}
      <div className="flex-1">
        {activeLesson ? (
          <LessonView
            lesson={activeLesson}
            initialFormat={activeLessonInitialFormat}
            profile={profile}
            textSize={textSize}
            onBackToDashboard={() => setActiveLesson(null)}
            onRecordQuizResult={handleRecordQuizResult}
          />
        ) : (
          <Dashboard
            lessons={lessons}
            profile={profile}
            onSelectLesson={handleSelectLesson}
            onOpenUpload={() => setIsUploadOpen(true)}
            onOpenProfile={() => setIsProfileOpen(true)}
            onLessonCreated={handleLessonCreated}
            onRemediateConcept={handleRemediateConcept}
          />
        )}
      </div>

      {/* Onboarding Flow Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        initialProfile={profile}
        onComplete={handleCompleteOnboarding}
      />

      {/* Notes & Material Upload Modal */}
      <StudyMaterialUploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        profile={profile}
        onLessonCreated={(newLesson) => {
          handleLessonCreated(newLesson);
          handleSelectLesson(newLesson);
        }}
      />

      {/* Learner Profile & Adaptive Insights Modal */}
      <LearnerProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        onRemediateConcept={handleRemediateConcept}
      />
    </div>
  );
}
