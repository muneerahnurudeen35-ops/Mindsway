import React, { useState, useEffect, useRef } from 'react';
import { VideoContent, MicroSlide } from '../../types';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Film,
  Volume2,
  VolumeX,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';

interface VideoModeProps {
  content: VideoContent;
  title: string;
}

export const VideoMode: React.FC<VideoModeProps> = ({ content, title }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [slideProgress, setSlideProgress] = useState(0);

  const synthRef = useRef<SpeechSynthesis | null>(null);
  const timerRef = useRef<any>(null);

  const slides = content.microSlides || [];
  const currentSlide: MicroSlide = slides[currentSlideIndex] || {
    id: 's0',
    title: 'Overview',
    durationSec: 15,
    bulletPoints: ['Introduction to topic'],
    visualCue: 'Conceptual diagram',
    spokenText: 'Welcome to this lesson.',
    animationType: 'fade-up',
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      stopPlayback();
    };
  }, []);

  const stopPlayback = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsPlaying(false);
  };

  const playSlide = (index: number) => {
    stopPlayback();
    setCurrentSlideIndex(index);
    setSlideProgress(0);

    const slide = slides[index];
    if (!slide) return;

    if (isAudioEnabled && synthRef.current) {
      const utterance = new SpeechSynthesisUtterance(`${slide.title}. ${slide.spokenText}`);
      utterance.rate = 1.0;
      utterance.onend = () => {
        if (index + 1 < slides.length) {
          playSlide(index + 1);
        } else {
          setIsPlaying(false);
        }
      };
      synthRef.current.speak(utterance);
    }

    setIsPlaying(true);

    const durationMs = (slide.durationSec || 15) * 1000;
    const intervalMs = 100;
    const increment = (intervalMs / durationMs) * 100;

    timerRef.current = setInterval(() => {
      setSlideProgress((prev) => {
        if (prev >= 100) {
          if (!isAudioEnabled) {
            if (index + 1 < slides.length) {
              playSlide(index + 1);
            } else {
              setIsPlaying(false);
            }
          }
          return 100;
        }
        return prev + increment;
      });
    }, intervalMs);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      playSlide(currentSlideIndex);
    }
  };

  return (
    <div id="video-mode-container" className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Video Player Screen Canvas */}
      <div className="p-6 sm:p-10 rounded-3xl bg-[#161618] border border-white/5 shadow-2xl space-y-6 overflow-hidden relative">
        {/* Top Video Header */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/20 flex items-center gap-1.5">
              <Film className="w-3 h-3" />
              <span>Micro-Video Walkthrough</span>
            </span>
            <span className="text-xs text-zinc-400 font-mono">
              Slide {currentSlideIndex + 1} of {slides.length}
            </span>
          </div>

          <button
            onClick={() => {
              setIsAudioEnabled(!isAudioEnabled);
              if (isPlaying) stopPlayback();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E1E22] border border-white/10 text-xs text-zinc-300 hover:text-white transition-colors"
          >
            {isAudioEnabled ? <Volume2 className="w-3.5 h-3.5 text-indigo-400" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{isAudioEnabled ? 'Voiceover On' : 'Muted'}</span>
          </button>
        </div>

        {/* Dynamic Presentation Stage */}
        <div className="min-h-[260px] flex flex-col justify-between py-4 space-y-6">
          {/* Title & Visual Cue Badge */}
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {currentSlide.title}
            </h3>
            {currentSlide.visualCue && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A0A0B] border border-white/5 text-xs text-indigo-300">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Visual Focus: {currentSlide.visualCue}</span>
              </div>
            )}
          </div>

          {/* Animated Bullet Points */}
          <div className="space-y-3 pl-2">
            {currentSlide.bulletPoints.map((pt, pIdx) => (
              <div
                key={pIdx}
                className="flex items-start gap-3 text-sm sm:text-base text-zinc-200 font-medium animate-fadeIn"
                style={{ animationDelay: `${pIdx * 0.2}s` }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 mt-2 shrink-0 shadow-sm" />
                <p className="leading-relaxed">{pt}</p>
              </div>
            ))}
          </div>

          {/* Spoken Narrator Subtitle Pill */}
          <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 flex items-center gap-2.5">
            <span className="font-bold text-[10px] uppercase tracking-wider text-indigo-400 shrink-0">
              VOICEOVER:
            </span>
            <span className="italic truncate sm:whitespace-normal">"{currentSlide.spokenText}"</span>
          </div>
        </div>

        {/* Video Scrubber Timeline */}
        <div className="space-y-2">
          <div className="w-full h-1.5 bg-[#1E1E22] rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-rose-500 via-indigo-500 to-indigo-400 rounded-full transition-all duration-100"
              style={{ width: `${slideProgress}%` }}
            />
          </div>
        </div>

        {/* Video Control Bar */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            <button
              disabled={currentSlideIndex === 0}
              onClick={() => playSlide(Math.max(0, currentSlideIndex - 1))}
              className="p-2.5 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] disabled:opacity-30 text-zinc-300 hover:text-white border border-white/10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={togglePlay}
              className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-2 transition-all border border-indigo-400/20"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{isPlaying ? 'Pause' : 'Play Slide'}</span>
            </button>

            <button
              disabled={currentSlideIndex === slides.length - 1}
              onClick={() => playSlide(Math.min(slides.length - 1, currentSlideIndex + 1))}
              className="p-2.5 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] disabled:opacity-30 text-zinc-300 hover:text-white border border-white/10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Slide dots */}
          <div className="flex items-center gap-1.5">
            {slides.map((_, sIdx) => (
              <button
                key={sIdx}
                onClick={() => playSlide(sIdx)}
                className={`h-2 rounded-full transition-all ${
                  currentSlideIndex === sIdx
                    ? 'w-6 bg-indigo-500'
                    : 'w-2 bg-[#1E1E22] hover:bg-zinc-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
