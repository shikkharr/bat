'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
  musicData?: {
    query: string;
    videoId?: string;
    title?: string;
  };
}

interface ApiHistory {
  role: 'user' | 'model';
  parts: { text: string }[];
}

function PureAudioPlayerCard({ query, videoId, title }: { query: string; videoId?: string; title?: string }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [loadError, setLoadError] = useState(false);

  if (loadError || (!videoId && !query)) {
    return (
      <div className="mt-3 p-3 bg-kevlar-dark/90 border border-red-500/30 text-red-400 font-tactical text-xs rounded-sm">
        Couldn&apos;t find that track — try another song or artist.
      </div>
    );
  }

  const trackTitle = title || query;
  const youtubeLink = videoId
    ? `https://www.youtube.com/watch?v=${videoId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

  return (
    <div className="mt-3 p-3.5 bg-black/90 border border-terminal-green/40 rounded-sm flex flex-col gap-3 shadow-[0_0_15px_rgba(74,222,128,0.08)]">
      {/* Hidden iframe that streams YouTube audio with autoplay without rendering video */}
      {isPlaying && videoId && (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&playsinline=1`}
          title={`Audio stream ${trackTitle}`}
          allow="autoplay"
          className="w-0 h-0 opacity-0 absolute -top-9999px -left-9999px pointer-events-none border-0"
          onError={() => setLoadError(true)}
        />
      )}

      {/* Header bar */}
      <div className="flex items-center justify-between font-tactical text-xs text-terminal-green uppercase">
        <span className="flex items-center gap-2 font-bold tracking-wider">
          <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-terminal-green animate-ping' : 'bg-gray-500'} inline-block`} />
          🎵 Batcave Audio Stream
        </span>
        <span className="text-[10px] text-gray-400">AUDIO ONLY</span>
      </div>

      {/* Track info & Animated Equalizer */}
      <div className="flex items-center justify-between gap-3 bg-kevlar-dark/70 border border-kevlar-light/30 p-2.5 rounded-sm">
        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-tactical text-xs text-white font-medium truncate">
            {trackTitle}
          </span>
          <span className="font-tactical text-[10px] text-terminal-green/70">
            {isPlaying ? '▶ Playing high quality audio...' : '⏸ Audio paused'}
          </span>
        </div>

        {/* Animated Equalizer Bars */}
        <div className="flex items-end gap-1 h-6 shrink-0 px-1">
          {[0.4, 0.9, 0.6, 0.8, 0.5, 1.0].map((h, i) => (
            <motion.div
              key={i}
              animate={isPlaying ? { height: ['20%', `${h * 100}%`, '30%'] } : { height: '15%' }}
              transition={isPlaying ? { repeat: Infinity, duration: 0.6 + i * 0.15, ease: 'easeInOut' } : { duration: 0.2 }}
              className="w-1 bg-terminal-green rounded-t-xs"
            />
          ))}
        </div>
      </div>

      {/* Player Controls & Direct Link */}
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-kevlar-light/20">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="px-3 py-1.5 bg-deep-shadow border border-terminal-green/40 hover:bg-terminal-green hover:text-black font-tactical text-xs font-bold text-terminal-green transition-all duration-200 flex items-center gap-2"
        >
          {isPlaying ? '⏸ PAUSE AUDIO' : '▶ RESUME AUDIO'}
        </button>

        <a
          href={youtubeLink}
          target="_blank"
          rel="noreferrer"
          className="font-tactical text-[11px] text-bat-silver hover:text-terminal-green underline flex items-center gap-1"
        >
          Listen on YouTube ↗
        </a>
      </div>
    </div>
  );
}

export default function ChatbotPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Assistant online. Ask me anything about my boss, or ask me to play a song for you!',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Scroll ONLY the internal chatbot messages container without scrolling the main window page
  const scrollToBottom = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const generateId = () => `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  const buildHistory = (msgs: ChatMessage[]): ApiHistory[] => {
    return msgs
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));
  };

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Keep focus inside textarea without triggering page scroll
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus({ preventScroll: true });
      }
    }, 50);

    try {
      const history = buildHistory([...messages, userMessage]);

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: history.slice(0, -1), // Exclude current message from history
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: generateId(),
            role: 'model',
            text: data.error || 'Connection issue. Please try again.',
            isError: true,
          },
        ]);
      } else if (data.action === 'play_music') {
        setMessages((prev) => [
          ...prev,
          {
            id: generateId(),
            role: 'model',
            text: data.reply || `Playing "${data.title || data.query}" for you...`,
            musicData: {
              query: data.query,
              videoId: data.videoId,
              title: data.title,
            },
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: generateId(),
            role: 'model',
            text: data.reply,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          role: 'model',
          text: 'Transmission interrupted. Please try again.',
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.8, duration: 0.7, ease: 'easeOut' }}
      className="flex-1 flex flex-col h-[85vh] md:h-[90vh] w-full relative z-10 mt-8 md:mt-0"
    >
      {/* Outer shell — terminal window */}
      <div className="flex flex-col h-full bg-deep-shadow/80 border border-kevlar-light/30 backdrop-blur-sm overflow-hidden relative">
        {/* Ambient corner glow */}
        <div className="absolute top-0 left-0 w-24 h-24 bg-terminal-green/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-bat-silver/5 blur-3xl rounded-full pointer-events-none" />

        {/* Header bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-kevlar-light/30 bg-kevlar-dark/50 shrink-0">
          <div className="flex items-center gap-3">
            {/* Status dot */}
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-terminal-green" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-terminal-green animate-ping opacity-40" />
            </div>
            <span className="font-tactical text-xs text-terminal-green tracking-widest uppercase">
              // Batcave AI
            </span>
          </div>
          <span className="font-tactical text-[10px] text-kevlar-light tracking-widest uppercase">
            Gemini 2.0
          </span>
        </div>

        {/* Messages area — scroll container */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-4 py-4 space-y-4 chatbot-scrollbar"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 font-tactical text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-kevlar-dark border border-bat-silver/30 text-bat-silver'
                      : msg.isError
                        ? 'bg-red-950/30 border border-red-500/30 text-red-400'
                        : 'bg-kevlar-dark/60 border border-terminal-green/20 text-gray-300'
                  }`}
                >
                  {/* Role label */}
                  <div
                    className={`text-[10px] tracking-widest uppercase mb-1.5 ${
                      msg.role === 'user'
                        ? 'text-bat-silver/50'
                        : msg.isError
                          ? 'text-red-500/50'
                          : 'text-terminal-green/50'
                    }`}
                  >
                    {msg.role === 'user' ? '> You' : msg.isError ? '> System' : '> Batcave AI'}
                  </div>
                  {/* Message text */}
                  <div className="whitespace-pre-wrap break-words">{msg.text}</div>

                  {/* Pure Audio Player Card (No video displayed) */}
                  {msg.musicData && (
                    <PureAudioPlayerCard
                      query={msg.musicData.query}
                      videoId={msg.musicData.videoId}
                      title={msg.musicData.title}
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="px-4 py-3 bg-kevlar-dark/60 border border-terminal-green/20">
                <div className="text-[10px] tracking-widest uppercase mb-1.5 text-terminal-green/50 font-tactical">
                  {'>'} Batcave AI
                </div>
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.2,
                        delay: i * 0.3,
                        ease: 'easeInOut',
                      }}
                      className="w-1.5 h-1.5 rounded-full bg-terminal-green inline-block"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input area */}
        <div className="shrink-0 border-t border-kevlar-light/30 bg-kevlar-dark/30 p-3">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Interrogate the Batcave or ask to play a song..."
                rows={1}
                disabled={isLoading}
                className="w-full bg-deep-shadow border border-kevlar-light focus:border-terminal-green/50 text-white px-4 py-3 font-tactical text-sm outline-none transition-colors resize-none placeholder:text-kevlar-light/60 disabled:opacity-50"
                style={{ minHeight: '44px', maxHeight: '120px' }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = '44px';
                  target.style.height = `${Math.min(target.scrollHeight, 120)}px`;
                }}
              />
            </div>
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="shrink-0 w-11 h-11 flex items-center justify-center bg-deep-shadow border border-kevlar-light hover:border-terminal-green/50 text-bat-silver hover:text-terminal-green transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed group"
              aria-label="Send message"
            >
              {/* Send arrow icon */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <p className="font-tactical text-[10px] text-kevlar-light/40 tracking-widest mt-2 uppercase">
            Enter to send · Shift+Enter for new line
          </p>
        </div>
      </div>
    </motion.div>
  );
}
