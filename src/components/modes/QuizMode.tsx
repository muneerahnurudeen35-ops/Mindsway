import React, { useState } from 'react';
import { QuizQuestion, LearningFormat, RemedialAnalysis } from '../../types';
import {
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  ShieldAlert,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getRemedialExplanationApi } from '../../services/api';
import { RemedialModal } from './RemedialModal';

interface QuizModeProps {
  quiz: QuizQuestion[];
  topicId: string;
  topicTitle: string;
  formatUsed: LearningFormat;
  onRecordResult: (
    scorePercent: number,
    testedConcepts: { name: string; correct: boolean; topicId: string; topicTitle: string }[]
  ) => void;
  onSwitchFormat: (fmt: LearningFormat) => void;
}

export const QuizMode: React.FC<QuizModeProps> = ({
  quiz,
  topicId,
  topicTitle,
  formatUsed,
  onRecordResult,
  onSwitchFormat,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: string }>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<{ [qId: string]: boolean }>({});
  const [showHint, setShowHint] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Short answer input state
  const [shortAnswerInput, setShortAnswerInput] = useState('');

  // Remediation modal state
  const [remedialData, setRemedialData] = useState<RemedialAnalysis | null>(null);
  const [isRemedialOpen, setIsRemedialOpen] = useState(false);
  const [isRemedialLoading, setIsRemedialLoading] = useState(false);

  const currentQ = quiz[currentIndex] || quiz[0];

  if (!currentQ) {
    return (
      <div className="p-8 text-center text-slate-400 bg-slate-900 rounded-2xl">
        No quiz questions configured for this lesson.
      </div>
    );
  }

  const selectedAns = userAnswers[currentQ.id];
  const isCurrentSubmitted = submittedQuestions[currentQ.id];

  const handleSelectOption = (option: string) => {
    if (isCurrentSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: option }));
  };

  const handleSubmitCurrent = () => {
    if (currentQ.type === 'short-answer') {
      if (!shortAnswerInput.trim()) return;
      setUserAnswers((prev) => ({ ...prev, [currentQ.id]: shortAnswerInput.trim() }));
    }
    setSubmittedQuestions((prev) => ({ ...prev, [currentQ.id]: true }));
    setShowHint(false);
  };

  const handleNextOrFinish = () => {
    if (currentIndex + 1 < quiz.length) {
      setCurrentIndex(currentIndex + 1);
      setShortAnswerInput('');
      setShowHint(false);
    } else {
      // Calculate final score
      let correctCount = 0;
      const testedConcepts = quiz.map((q) => {
        const userA = (userAnswers[q.id] || '').toLowerCase().trim();
        const correctA = String(q.correctAnswer).toLowerCase().trim();
        const isCorrect = userA === correctA;
        if (isCorrect) correctCount++;
        return {
          name: q.conceptTested || topicTitle,
          correct: isCorrect,
          topicId,
          topicTitle,
        };
      });

      const scorePercent = Math.round((correctCount / quiz.length) * 100);
      setQuizCompleted(true);
      onRecordResult(scorePercent, testedConcepts);

      if (scorePercent >= 75) {
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
      }
    }
  };

  const triggerRemediation = async (q: QuizQuestion, wrongAnswer: string) => {
    setIsRemedialLoading(true);
    try {
      const data = await getRemedialExplanationApi({
        concept: q.conceptTested || q.question,
        question: q.question,
        wrongAnswer: wrongAnswer || 'No answer provided',
        correctAnswer: String(q.correctAnswer),
        previousFormat: formatUsed,
      });
      setRemedialData(data);
      setIsRemedialOpen(true);
    } catch (e) {
      console.error('Error triggering remediation:', e);
    } finally {
      setIsRemedialLoading(false);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setUserAnswers({});
    setSubmittedQuestions({});
    setShowHint(false);
    setQuizCompleted(false);
    setShortAnswerInput('');
  };

  if (quizCompleted) {
    let correctCount = 0;
    quiz.forEach((q) => {
      if (
        (userAnswers[q.id] || '').toLowerCase().trim() ===
        String(q.correctAnswer).toLowerCase().trim()
      ) {
        correctCount++;
      }
    });
    const scorePercent = Math.round((correctCount / quiz.length) * 100);
    const missedQuestions = quiz.filter(
      (q) =>
        (userAnswers[q.id] || '').toLowerCase().trim() !==
        String(q.correctAnswer).toLowerCase().trim()
    );

    return (
      <div id="quiz-results-card" className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#161618] border border-white/5 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto">
            <Award className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Quiz Evaluation Complete
            </span>
            <h2 className="text-3xl font-bold text-white mt-1">
              Your Score: <span className="text-indigo-400">{scorePercent}%</span>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              You answered {correctCount} out of {quiz.length} questions correctly.
            </p>
          </div>

          {/* Adaptive Insight based on format */}
          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 text-left flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block mb-0.5">Adaptive Engine Tracking</span>
              Mindsway recorded your performance under the{' '}
              <span className="font-semibold text-indigo-300 capitalize">{formatUsed}</span> format.
              {scorePercent < 70
                ? ` When you struggle with text-heavy or fast audio lessons, switching to Visual Diagrams or Interactive Simulations often increases retention by 30-40%!`
                : ` Great retention! Your mastery for this module is steadily climbing.`}
            </div>
          </div>

          {/* Missed Questions & Remediation Triggers */}
          {missedQuestions.length > 0 && (
            <div className="text-left space-y-3 pt-4 border-t border-white/5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>Concepts Requiring Targeted Review ({missedQuestions.length})</span>
              </h4>

              <div className="space-y-2.5">
                {missedQuestions.map((mq) => (
                  <div
                    key={mq.id}
                    className="p-4 rounded-2xl bg-[#0A0A0B] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-bold text-xs text-zinc-200">{mq.question}</div>
                      <div className="text-[11px] text-zinc-400 mt-1">
                        Concept: <span className="text-indigo-300">{mq.conceptTested}</span> • Correct: <span className="text-emerald-400">{String(mq.correctAnswer)}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => triggerRemediation(mq, userAnswers[mq.id] || '')}
                      disabled={isRemedialLoading}
                      className="shrink-0 px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>{isRemedialLoading ? 'Analyzing...' : 'Simplify & Remediate'}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={resetQuiz}
              className="px-6 py-3 rounded-2xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-200 font-semibold text-xs border border-white/10 flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Quiz</span>
            </button>

            <button
              onClick={() => onSwitchFormat('visual')}
              className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-2 transition-colors border border-indigo-400/20"
            >
              <span>Explore Visual Diagram</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Remediation Modal */}
        <RemedialModal
          analysis={remedialData}
          isOpen={isRemedialOpen}
          onClose={() => setIsRemedialOpen(false)}
          onSwitchFormat={onSwitchFormat}
        />
      </div>
    );
  }

  const isAnswerCorrect =
    (userAnswers[currentQ.id] || '').toLowerCase().trim() ===
    String(currentQ.correctAnswer).toLowerCase().trim();

  return (
    <div id="quiz-mode-container" className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      {/* Quiz Progress Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Adaptive Knowledge Check
            </span>
            <span className="text-xs text-zinc-400 capitalize">
              {currentQ.type.replace('-', ' ')}
            </span>
          </div>
          <h2 className="text-lg font-bold text-white mt-1">
            Question {currentIndex + 1} of {quiz.length}
          </h2>
        </div>

        {/* Hint button */}
        {currentQ.hint && (
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-semibold transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
          </button>
        )}
      </div>

      {/* Hint Alert Card */}
      {showHint && currentQ.hint && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2.5 animate-fadeIn">
          <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p>{currentQ.hint}</p>
        </div>
      )}

      {/* Main Question Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#161618] border border-white/5 shadow-2xl space-y-6">
        <div className="space-y-2">
          {currentQ.conceptTested && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
              Testing: {currentQ.conceptTested}
            </span>
          )}
          <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
            {currentQ.question}
          </h3>
        </div>

        {/* Question Choices or Short Answer Input */}
        {currentQ.type === 'short-answer' ? (
          <div className="space-y-4">
            <input
              type="text"
              disabled={isCurrentSubmitted}
              value={shortAnswerInput}
              onChange={(e) => setShortAnswerInput(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full px-4 py-3 rounded-2xl bg-[#0A0A0B] border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        ) : (
          <div className="space-y-2.5">
            {(currentQ.options || ['True', 'False']).map((opt, oIdx) => {
              const isSelected = selectedAns === opt;
              const isCorrectOpt =
                opt.toLowerCase().trim() === String(currentQ.correctAnswer).toLowerCase().trim();

              let btnClasses =
                'bg-[#1E1E22] border-white/5 hover:bg-[#25252A] text-zinc-200';

              if (isCurrentSubmitted) {
                if (isCorrectOpt) {
                  btnClasses = 'bg-emerald-500/10 border-emerald-500 text-emerald-100 shadow-md';
                } else if (isSelected && !isCorrectOpt) {
                  btnClasses = 'bg-rose-500/10 border-rose-500 text-rose-100 shadow-md';
                } else {
                  btnClasses = 'bg-[#111112] border-white/5 text-zinc-600 opacity-50';
                }
              } else if (isSelected) {
                btnClasses = 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm';
              }

              return (
                <button
                  key={oIdx}
                  disabled={isCurrentSubmitted}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-4 ${btnClasses}`}
                >
                  <span>{opt}</span>
                  {isCurrentSubmitted && (
                    <div className="shrink-0">
                      {isCorrectOpt ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : isSelected ? (
                        <XCircle className="w-5 h-5 text-rose-400" />
                      ) : null}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Explanation & Remediation Drawer upon Submission */}
        {isCurrentSubmitted && (
          <div
            className={`p-5 rounded-2xl border animate-fadeIn space-y-3 ${
              isAnswerCorrect
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="font-bold text-xs flex items-center gap-2">
                {isAnswerCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Correct! Great understanding.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>Misconception Detected</span>
                  </>
                )}
              </div>

              {!isAnswerCorrect && (
                <button
                  onClick={() => triggerRemediation(currentQ, selectedAns || shortAnswerInput)}
                  disabled={isRemedialLoading}
                  className="px-3 py-1 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{isRemedialLoading ? 'Analyzing...' : 'Simplify Concept'}</span>
                </button>
              )}
            </div>

            <p className="text-xs leading-relaxed text-zinc-200">{currentQ.explanation}</p>
          </div>
        )}

        {/* Submit or Next Question Button */}
        <div className="pt-2 flex justify-end">
          {!isCurrentSubmitted ? (
            <button
              disabled={currentQ.type === 'short-answer' ? !shortAnswerInput.trim() : !selectedAns}
              onClick={handleSubmitCurrent}
              className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold text-xs shadow-lg shadow-indigo-600/25 transition-all border border-indigo-400/20"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNextOrFinish}
              className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/25 transition-all border border-indigo-400/20"
            >
              <span>{currentIndex + 1 < quiz.length ? 'Next Question' : 'View Results'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Remediation Modal */}
      <RemedialModal
        analysis={remedialData}
        isOpen={isRemedialOpen}
        onClose={() => setIsRemedialOpen(false)}
        onSwitchFormat={onSwitchFormat}
      />
    </div>
  );
};
