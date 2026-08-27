import { LessonUnit, LearningFormat, LearnerLevel, RemedialAnalysis } from '../types';

export async function generateLessonApi(params: {
  topic?: string;
  preferences?: LearningFormat[];
  learnerLevel?: LearnerLevel;
  uploadedContext?: string;
}): Promise<LessonUnit> {
  const res = await fetch('/api/generate-lesson', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `Server responded with status ${res.status}`);
  }

  const data = await res.json();
  return {
    ...data,
    id: data.id || `custom-${Date.now()}`,
    isCustom: true,
    createdAt: new Date().toISOString(),
  };
}

export async function chatWithTutorApi(params: {
  topicTitle: string;
  history: { role: string; content: string }[];
  message: string;
  userWeakAreas?: string[];
  currentFormat?: string;
}): Promise<string> {
  const res = await fetch('/api/tutor-chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `Tutor service error ${res.status}`);
  }

  const data = await res.json();
  return data.reply || 'I am having trouble answering right now. Could you please rephrase?';
}

export async function getRemedialExplanationApi(params: {
  concept: string;
  question: string;
  wrongAnswer: string;
  correctAnswer: string;
  previousFormat?: LearningFormat;
}): Promise<RemedialAnalysis> {
  const res = await fetch('/api/remedial-explain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to generate remedial breakdown.');
  }

  return await res.json();
}

export async function parseStudyMaterialApi(params: {
  rawText?: string;
  fileBase64?: string;
  mimeType?: string;
  fileName?: string;
}): Promise<{
  suggestedTitle: string;
  detectedCategory: string;
  keyTopics: string[];
  summary: string;
  extractedKeyTerms?: { term: string; definition: string }[];
}> {
  const res = await fetch('/api/parse-material', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to parse study material.');
  }

  return await res.json();
}
