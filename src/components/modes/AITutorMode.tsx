import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  Bot,
  User,
  Lightbulb,
  HelpCircle,
  Volume2,
  VolumeX,
  RotateCcw,
} from 'lucide-react';
import { chatWithTutorApi } from '../../services/api';
import Markdown from 'react-markdown';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface AITutorModeProps {
  topicTitle: string;
  userWeakAreas?: string[];
  initialQuestion?: string;
}

export const AITutorMode: React.FC<AITutorModeProps> = ({
  topicTitle,
  userWeakAreas,
  initialQuestion,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: `Hello! I am your Mindsway AI Tutor for **${topicTitle}**. 

Whether you want me to simplify a tricky mechanism, provide a real-world analogy, or test you with an active recall challenge — just ask! What would you like to explore first?`,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (initialQuestion) {
      handleSendMessage(`Can you explain the term or concept: "${initialQuestion}" in detail with an intuitive analogy?`);
    }
  }, [initialQuestion]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText.trim();
    if (!query || isLoading) return;

    const newHistory: Message[] = [...messages, { role: 'user', content: query }];
    setMessages(newHistory);
    setInputText('');
    setIsLoading(true);

    try {
      const reply = await chatWithTutorApi({
        topicTitle,
        history: newHistory,
        message: query,
        userWeakAreas,
        currentFormat: 'AI Tutor Mode',
      });

      setMessages((prev) => [...prev, { role: 'model', content: reply }]);

      if (isVoiceActive && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const cleanText = reply.replace(/[#*_`]/g, '');
        const utterance = new SpeechSynthesisUtterance(cleanText);
        window.speechSynthesis.speak(utterance);
      }
    } catch (err: any) {
      console.error('Tutor chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          content: 'I ran into a temporary connection issue. Please feel free to re-ask or try another query.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'Explain with a simple, memorable analogy',
    'Give me a high-yield clinical or industry scenario',
    'Test my knowledge with an active recall question',
    'What common misconceptions do people have here?',
  ];

  return (
    <div id="ai-tutor-container" className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Tutor Canvas Header Card */}
      <div className="p-6 rounded-3xl bg-[#161618] border border-white/5 shadow-2xl flex flex-col h-[650px]">
        <div className="flex items-center justify-between pb-4 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-sm">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">Mindsway AI Tutor</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Online
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Tailored to your comprehension for <span className="text-indigo-300 font-medium">{topicTitle}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsVoiceActive(!isVoiceActive)}
              className={`p-2 rounded-xl border text-xs transition-colors flex items-center gap-1.5 ${
                isVoiceActive
                  ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300'
                  : 'bg-[#1E1E22] border-white/10 text-zinc-400 hover:text-zinc-200'
              }`}
              title="Toggle text-to-speech for tutor answers"
            >
              {isVoiceActive ? <Volume2 className="w-4 h-4 text-indigo-400" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{isVoiceActive ? 'Voice On' : 'Voice Off'}</span>
            </button>

            <button
              onClick={() => {
                if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
                setMessages([
                  {
                    role: 'model',
                    content: `Conversation reset! What aspect of **${topicTitle}** would you like to explore next?`,
                  },
                ]);
              }}
              className="p-2 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] text-zinc-400 hover:text-white border border-white/10 transition-colors"
              title="Reset conversation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={idx}
                className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-300 shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-md border border-indigo-500/30'
                      : 'bg-[#1E1E22] border border-white/5 text-zinc-200 rounded-tl-none prose prose-invert max-w-none shadow-sm'
                  }`}
                >
                  <Markdown>{msg.content}</Markdown>
                </div>
                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 mt-1 shadow-sm">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-300 shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl bg-[#1E1E22] border border-white/5 text-xs text-zinc-400 flex items-center gap-2 rounded-tl-none">
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                <span>Formulating personalized pedagogical response...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-2 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0 ml-1" />
          {quickPrompts.map((qp, qIdx) => (
            <button
              key={qIdx}
              onClick={() => handleSendMessage(qp)}
              className="px-3 py-1 rounded-lg bg-[#1E1E22] hover:bg-[#25252A] border border-white/5 text-[11px] text-zinc-300 hover:text-white whitespace-nowrap transition-colors"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="pt-2 flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Ask anything about ${topicTitle}...`}
            className="flex-1 px-4 py-3 rounded-2xl bg-[#0A0A0B] border border-white/10 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white shadow-md shadow-indigo-600/25 transition-all border border-indigo-400/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
