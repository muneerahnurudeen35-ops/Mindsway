import React, { useState } from 'react';
import { Flashcard } from '../../types';
import {
  Layers,
  RotateCw,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FlashcardModeProps {
  flashcards: Flashcard[];
  title: string;
}

export const FlashcardMode: React.FC<FlashcardModeProps> = ({ flashcards, title }) => {
  const [cards, setCards] = useState<Flashcard[]>(flashcards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  const currentCard = cards[currentIndex] || cards[0];

  if (!currentCard) {
    return (
      <div className="p-8 text-center text-zinc-400 bg-[#161618] rounded-3xl border border-white/5">
        No flashcards configured for this lesson.
      </div>
    );
  }

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = (remembered: boolean) => {
    // Update Leitner box
    const updatedCards = [...cards];
    const card = updatedCards[currentIndex];
    if (card) {
      if (remembered) {
        card.leitnerBox = Math.min(5, (card.leitnerBox || 1) + 1);
      } else {
        card.leitnerBox = 1;
      }
      card.lastReviewDate = new Date().toISOString();
    }
    setCards(updatedCards);
    setCompletedCount((prev) => prev + 1);
    setIsFlipped(false);

    if (currentIndex + 1 < cards.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      setCurrentIndex(0);
    }
  };

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div id="flashcard-mode-container" className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      {/* Header & Stats */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Spaced Repetition Mode
            </span>
            <span className="text-xs text-zinc-400">Leitner 5-Box Engine</span>
          </div>
          <h2 className="text-lg font-bold text-white mt-1">
            Card {currentIndex + 1} of {cards.length}
          </h2>
        </div>

        {/* Leitner Box Level Indicators */}
        <div className="flex items-center gap-1.5 bg-[#161618] p-2 rounded-2xl border border-white/5">
          <span className="text-[10px] text-zinc-400 font-mono mr-1">LEITNER BOX:</span>
          {[1, 2, 3, 4, 5].map((box) => (
            <div
              key={box}
              className={`w-4 h-4 rounded text-[10px] font-bold flex items-center justify-center ${
                (currentCard.leitnerBox || 1) >= box
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-[#1E1E22] text-zinc-600'
              }`}
            >
              {box}
            </div>
          ))}
        </div>
      </div>

      {/* 3D Flip Card Canvas */}
      <div
        onClick={handleFlip}
        className="w-full min-h-[320px] p-8 sm:p-12 rounded-3xl bg-[#161618] border border-white/10 shadow-2xl cursor-pointer select-none flex flex-col justify-between transition-all hover:border-indigo-500/40 group"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>{isFlipped ? 'Answer & Explanation' : 'Prompt / Concept Question'}</span>
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                speakText(isFlipped ? currentCard.back : currentCard.front);
              }}
              className="p-2 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-400 hover:text-white border border-white/5 transition-colors"
              title="Pronounce text"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <span className="text-xs text-zinc-500 group-hover:text-zinc-400 transition-colors flex items-center gap-1">
              <RotateCw className="w-3.5 h-3.5" />
              <span>Click card to flip</span>
            </span>
          </div>
        </div>

        {/* Card Main Body */}
        <div className="my-6 text-center space-y-4">
          <p className="text-base sm:text-xl font-medium text-zinc-100 leading-relaxed font-serif">
            {isFlipped ? currentCard.back : currentCard.front}
          </p>

          {/* Mnemonic Memory Hook on back */}
          {isFlipped && currentCard.mnemonic && (
            <div className="inline-flex items-center gap-2 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 font-sans animate-fadeIn">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{currentCard.mnemonic}</span>
            </div>
          )}
        </div>

        {/* Card Footer Hint */}
        <div className="text-center text-[11px] text-zinc-500">
          {isFlipped ? 'Evaluate your recall below:' : 'Try active recall before flipping!'}
        </div>
      </div>

      {/* Response Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleNext(false)}
          className="p-4 rounded-2xl bg-[#161618] hover:bg-rose-500/10 border border-white/5 hover:border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
        >
          <XCircle className="w-5 h-5 text-rose-400" />
          <span>Need Review (Box 1)</span>
        </button>

        <button
          onClick={() => handleNext(true)}
          className="p-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/20 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all"
        >
          <CheckCircle2 className="w-5 h-5 text-white" />
          <span>Remembered! (Box +1)</span>
        </button>
      </div>
    </div>
  );
};
