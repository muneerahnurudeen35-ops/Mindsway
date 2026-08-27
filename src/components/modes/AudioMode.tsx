import React, { useState, useEffect, useRef } from 'react';
import { AudioContent } from '../../types';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Gauge,
  Headphones,
  Sparkles,
  FileText,
  ListOrdered,
} from 'lucide-react';

interface AudioModeProps {
  content: AudioContent;
  title: string;
}

export const AudioMode: React.FC<AudioModeProps> = ({ content, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showFullScript, setShowFullScript] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);

  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const progressTimerRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      stopAudio();
    };
  }, []);

  const stopAudio = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
    }
    setIsPlaying(false);
  };

  const playSection = (index: number) => {
    if (!synthRef.current) return;
    synthRef.current.cancel();
    setCurrentSectionIndex(index);

    const section = content.sections[index];
    if (!section) return;

    const textToSpeak = `${section.heading}. ${section.narration}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = playbackSpeed;
    utterance.volume = isMuted ? 0 : 1;

    // Pick an English voice if available
    const voices = synthRef.current.getVoices();
    const englishVoice =
      voices.find((v) => v.lang.startsWith('en') && v.name.includes('Natural')) ||
      voices.find((v) => v.lang.startsWith('en')) ||
      null;
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onend = () => {
      if (index + 1 < content.sections.length) {
        playSection(index + 1);
      } else {
        setIsPlaying(false);
        setProgressPercent(100);
      }
    };

    utterance.onerror = () => {
      setIsPlaying(false);
    };

    utteranceRef.current = utterance;
    synthRef.current.speak(utterance);
    setIsPlaying(true);

    // Simple simulation of progress bar
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    const totalSections = content.sections.length;
    setProgressPercent(((index + 0.2) / totalSections) * 100);

    progressTimerRef.current = setInterval(() => {
      setProgressPercent((prev) => {
        const step = (1 / totalSections) * 5;
        const target = ((index + 1) / totalSections) * 100;
        return Math.min(target, prev + step);
      });
    }, 1000);
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      if (synthRef.current) {
        synthRef.current.pause();
      }
      setIsPlaying(false);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    } else {
      if (synthRef.current && synthRef.current.paused) {
        synthRef.current.resume();
        setIsPlaying(true);
      } else {
        playSection(currentSectionIndex);
      }
    }
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (isPlaying) {
      playSection(currentSectionIndex);
    }
  };

  return (
    <div id="audio-mode-container" className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Podcast Player Hero Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#161618] border border-white/5 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-inner">
              <Headphones className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  Audio Tutor Mode
                </span>
                <span className="text-xs text-zinc-400">
                  {content.sections.length} Chapters
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1">{title}</h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Narrated by: <span className="font-semibold text-zinc-300">{content.tutorPersona}</span>
              </p>
            </div>
          </div>

          {/* Animated Equalizer Visualizer when playing */}
          <div className="flex items-end gap-1.5 h-8 bg-[#0A0A0B] px-3 py-1.5 rounded-xl border border-white/5 self-start sm:self-center">
            {[12, 24, 16, 28, 20, 14, 26, 18].map((h, i) => (
              <div
                key={i}
                className={`w-1 bg-indigo-400 rounded-full transition-all duration-300 ${
                  isPlaying ? 'animate-bounce' : 'opacity-30'
                }`}
                style={{
                  height: isPlaying ? `${(h / 28) * 100}%` : '20%',
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Currently Active Section Banner */}
        <div className="p-4 rounded-2xl bg-[#0A0A0B] border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-indigo-300">
              Chapter {currentSectionIndex + 1}: {content.sections[currentSectionIndex]?.heading}
            </span>
            <span className="text-zinc-400 font-mono">
              {content.sections[currentSectionIndex]?.timestamp}
            </span>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed italic">
            "{content.sections[currentSectionIndex]?.narration}"
          </p>
        </div>

        {/* Timeline Progress Bar */}
        <div className="space-y-1.5">
          <div className="w-full h-2 bg-[#1E1E22] rounded-full overflow-hidden cursor-pointer border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-zinc-400 font-mono">
            <span>{content.sections[currentSectionIndex]?.timestamp || '0:00'}</span>
            <span>Estimated 4-5 min</span>
          </div>
        </div>

        {/* Controls: Play/Pause, Replay, Speed, Mute */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-3">
            <button
              onClick={() => playSection(0)}
              className="p-2.5 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-300 hover:text-white border border-white/10 transition-colors"
              title="Restart from beginning"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={togglePlayPause}
              className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 flex items-center gap-2 transition-all transform active:scale-95 border border-indigo-400/20"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{isPlaying ? 'Pause Narration' : 'Listen Now'}</span>
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2.5 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-300 hover:text-white border border-white/10 transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1.5 bg-[#0A0A0B] p-1 rounded-xl border border-white/5 text-xs">
            <span className="text-[10px] text-zinc-500 px-1 font-semibold">SPEED</span>
            {[0.75, 1, 1.25, 1.5, 2].map((spd) => (
              <button
                key={spd}
                onClick={() => changeSpeed(spd)}
                className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  playbackSpeed === spd
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chapters & Timestamps List */}
      <div className="p-6 rounded-3xl bg-[#161618] border border-white/5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
            <ListOrdered className="w-4 h-4 text-indigo-400" />
            <span>Interactive Chapters</span>
          </h3>
          <button
            onClick={() => setShowFullScript(!showFullScript)}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{showFullScript ? 'Hide Full Transcript' : 'View Full Transcript'}</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {content.sections.map((sec, idx) => {
            const isCurrent = currentSectionIndex === idx;
            return (
              <div
                key={idx}
                onClick={() => playSection(idx)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-4 ${
                  isCurrent
                    ? 'bg-indigo-500/10 border-indigo-500/40 shadow-sm'
                    : 'bg-[#1E1E22] border-white/5 hover:border-white/10 text-zinc-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      isCurrent
                        ? 'bg-indigo-600 text-white'
                        : 'bg-[#111112] text-zinc-400 border border-white/5'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <h4
                      className={`text-xs sm:text-sm font-bold ${
                        isCurrent ? 'text-indigo-200' : 'text-zinc-200'
                      }`}
                    >
                      {sec.heading}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed line-clamp-2">
                      {sec.narration}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-lg bg-[#111112] text-zinc-400 border border-white/5">
                    {sec.timestamp}
                  </span>
                  {isCurrent && isPlaying && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Script Drawer */}
        {showFullScript && (
          <div className="mt-4 p-5 rounded-2xl bg-[#0A0A0B] border border-white/5 text-xs text-zinc-300 leading-relaxed space-y-3 animate-fadeIn">
            <h4 className="font-bold text-zinc-200 uppercase tracking-wider text-[11px]">
              Full Narrator Transcript
            </h4>
            <p className="whitespace-pre-line text-zinc-300">{content.fullScript}</p>
          </div>
        )}
      </div>
    </div>
  );
};
