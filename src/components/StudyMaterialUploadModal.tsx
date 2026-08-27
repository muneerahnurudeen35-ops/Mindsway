import React, { useState, useRef } from 'react';
import {
  Upload,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileCode,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { parseStudyMaterialApi, generateLessonApi } from '../services/api';
import { LessonUnit, LearnerProfile } from '../types';

interface StudyMaterialUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: LearnerProfile;
  onLessonCreated: (lesson: LessonUnit) => void;
}

export const StudyMaterialUploadModal: React.FC<StudyMaterialUploadModalProps> = ({
  isOpen,
  onClose,
  profile,
  onLessonCreated,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [pastedText, setPastedText] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStatus, setProcessingStatus] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setErrorMsg(null);
    }
  };

  const handleProcess = async () => {
    setIsProcessing(true);
    setErrorMsg(null);
    setProcessingStatus('Analyzing document structure and extracting key concepts...');

    try {
      let extractedTopic = '';
      let rawContent = '';

      if (activeTab === 'upload' && selectedFile) {
        // Read file as base64 or text
        const isPdfOrImage =
          selectedFile.type.includes('pdf') || selectedFile.type.includes('image');

        if (isPdfOrImage) {
          const reader = new FileReader();
          const base64Promise = new Promise<string>((resolve, reject) => {
            reader.onload = () => {
              const res = reader.result as string;
              const base64 = res.split(',')[1] || res;
              resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(selectedFile);
          });

          const fileBase64 = await base64Promise;
          const parsed = await parseStudyMaterialApi({
            fileBase64,
            mimeType: selectedFile.type,
            fileName: selectedFile.name,
          });

          extractedTopic = parsed.suggestedTitle || selectedFile.name;
          rawContent = `${parsed.summary}\nKey Topics: ${parsed.keyTopics?.join(', ')}`;
        } else {
          // Read as text
          const text = await selectedFile.text();
          rawContent = text;
          extractedTopic = selectedFile.name.replace(/\.[^/.]+$/, '');
        }
      } else if (activeTab === 'paste' && pastedText.trim()) {
        rawContent = pastedText.trim();
        extractedTopic = rawContent.slice(0, 50).split('\n')[0] || 'Study Notes Topic';
      } else {
        throw new Error('Please select a file or paste your study material.');
      }

      setProcessingStatus(
        'Synthesizing multi-format module (Reading, Audio Script, Visual Diagram, Simulations, Flashcards, Quiz)...'
      );

      const generatedLesson = await generateLessonApi({
        topic: extractedTopic,
        preferences: profile.preferredFormats,
        learnerLevel: profile.level,
        uploadedContext: rawContent,
      });

      onLessonCreated(generatedLesson);
      onClose();
    } catch (err: any) {
      console.error('Error processing material:', err);
      setErrorMsg(err.message || 'Failed to convert material into a lesson.');
    } finally {
      setIsProcessing(false);
      setProcessingStatus('');
    }
  };

  return (
    <div
      id="upload-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div
        id="upload-modal-card"
        className="w-full max-w-2xl bg-[#161618] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 bg-[#161618] border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Upload Notes & Study Material
              </h3>
              <p className="text-xs text-zinc-400">
                Mindsway AI turns your PDFs, notes, or slides into tailored multi-format lessons
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-[#1E1E22] transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="p-6 pb-0 flex items-center gap-2">
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
              activeTab === 'upload'
                ? 'bg-indigo-600 border-indigo-500/40 text-white shadow-md'
                : 'bg-[#1E1E22] border-white/5 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            File Upload (PDF, Word, Text, Image)
          </button>
          <button
            onClick={() => setActiveTab('paste')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
              activeTab === 'paste'
                ? 'bg-indigo-600 border-indigo-500/40 text-white shadow-md'
                : 'bg-[#1E1E22] border-white/5 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Paste Lecture Notes / Outline
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {errorMsg && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-start gap-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {activeTab === 'upload' ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border border-dashed border-white/15 hover:border-indigo-500/50 rounded-3xl p-8 sm:p-12 text-center cursor-pointer bg-[#0A0A0B] hover:bg-[#111113] transition-all flex flex-col items-center justify-center gap-3"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md,.doc,.docx,image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <FileText className="w-6 h-6" />
              </div>

              <div>
                {selectedFile ? (
                  <div className="space-y-1">
                    <span className="font-bold text-sm text-emerald-400 block">
                      {selectedFile.name}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {(selectedFile.size / 1024).toFixed(1)} KB • Ready to transform
                    </span>
                  </div>
                ) : (
                  <>
                    <span className="font-bold text-sm text-zinc-200 block">
                      Click or drag study file here
                    </span>
                    <span className="text-xs text-zinc-400 mt-1 block">
                      Supports PDF textbook excerpts, lecture slides, research papers & images
                    </span>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-zinc-300">
                Paste your notes or text below:
              </label>
              <textarea
                rows={8}
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder="Paste an article, study guide, formula sheet, or lecture transcript..."
                className="w-full p-4 rounded-2xl bg-[#0A0A0B] border border-white/10 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          )}

          {isProcessing && (
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 flex items-center gap-3 animate-fadeIn">
              <div className="w-4 h-4 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin shrink-0" />
              <span>{processingStatus}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-[#161618] border-t border-white/5 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            Cancel
          </button>

          <button
            disabled={
              isProcessing || (activeTab === 'upload' ? !selectedFile : !pastedText.trim())
            }
            onClick={handleProcess}
            className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all border border-indigo-400/20"
          >
            <span>{isProcessing ? 'Generating Module...' : 'Convert to Learning Module'}</span>
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
