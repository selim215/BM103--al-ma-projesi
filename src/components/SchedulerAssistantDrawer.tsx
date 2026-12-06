import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, Trash2, X } from 'lucide-react';

export interface AssistantCommandResult {
  success: boolean;
  count: number;
  message: string;
}

interface SchedulerAssistantDrawerProps {
  open: boolean;
  darkMode: boolean;
  bottomOffsetPx?: number;
  onToggle: () => void;
  onExecuteCommand: (query: string) => AssistantCommandResult;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

const QUICK_PROMPTS = [
  'Esra Hoca ve 08:30 olmasın',
  'Uzun ara olmasın',
  '16:20 sonrası ders olmasın',
  'BM101 Şube 2 olsun',
  'Cuma boş olsun',
  'Öğle molası ver',
  'Tüm filtreleri sıfırla',
];

export const SchedulerAssistantDrawer: React.FC<
  SchedulerAssistantDrawerProps
> = ({ open, darkMode, bottomOffsetPx = 16, onToggle, onExecuteCommand }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hoca tercihlerinizi ("Esra Hoca", "Kevser Hoca"), saat kısıtlarınızı ("sabah olmasın", "öğleden sonra"), gün tercihlerinizi ("Cuma boş olsun") veya şube atamalarını ("BM101 Şube 2 olsun") yazarak programları anında filtreleyebilirsiniz.',
      time: new Date().toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const send = (raw?: string) => {
    const text = (raw ?? inputValue).trim();
    if (!text) return;

    const nowTime = new Date().toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const result = onExecuteCommand(text);

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text, time: nowTime },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: result.message,
        time: nowTime,
      },
    ]);
    if (!raw) setInputValue('');
  };

  return (
    <div
      style={{ bottom: `${bottomOffsetPx}px` }}
      className="no-print fixed right-4 z-50 transition-[bottom] duration-150 sm:right-6"
    >
      {!open ? (
        <button
          type="button"
          onClick={onToggle}
          className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-extrabold transition-transform hover:-translate-y-0.5 ${
            darkMode
              ? 'border-amber-400/35 bg-[#1C1D22]/85 text-zinc-100 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.18)] hover:border-amber-400/60 hover:bg-zinc-800/90'
              : 'border-[#A55704]/45 bg-[#09251C] text-[#F8EADC] shadow-lg hover:bg-[#103b2d]'
          }`}
        >
          <MessageSquare
            className={`h-4 w-4 ${darkMode ? 'text-amber-400' : 'text-[#F3D2AF]'}`}
          />
          <span>Hızlı Komut Asistanı</span>
        </button>
      ) : (
        <div
          style={{ maxHeight: `calc(100dvh - ${bottomOffsetPx + 20}px)` }}
          className={`flex h-[480px] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border shadow-2xl ${
            darkMode
              ? 'border-white/15 bg-[#18191E]/86 text-zinc-100 backdrop-blur-2xl backdrop-saturate-150'
              : 'border-[#09251C]/20 bg-[#FAF6F0] text-[#09251C]'
          }`}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between border-b px-4 py-3 ${
              darkMode
                ? 'border-white/10 bg-white/[0.06]'
                : 'border-b-2 border-[#A55704] bg-[#09251C] text-[#F8EADC]'
            }`}
          >
            <div>
              <div className="text-sm font-extrabold">
                Doğal Dil Filtre Asistanı
              </div>
              <div
                className={`text-[11px] ${
                  darkMode ? 'opacity-70' : 'text-[#F3D2AF]'
                }`}
              >
                Türkçe komutlarla anında kural uygula
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                title="Sohbeti Temizle"
                onClick={() =>
                  setMessages([
                    {
                      id: `clean-${Date.now()}`,
                      sender: 'bot',
                      text: 'Sohbet temizlendi. Yeni bir filtre komutu yazabilirsiniz.',
                      time: new Date().toLocaleTimeString('tr-TR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      }),
                    },
                  ])
                }
                className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-current/10"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Kapat"
                onClick={onToggle}
                className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-current/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Suggestion Strip */}
          <div
            className={`flex gap-1.5 overflow-x-auto border-b px-3 py-2 ${
              darkMode
                ? 'border-white/10 bg-black/20'
                : 'border-[#09251C]/12 bg-[#F5ECE0]'
            }`}
          >
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className={`shrink-0 rounded-md border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  darkMode
                    ? 'border-white/12 bg-white/[0.06] text-zinc-200 hover:border-amber-400/50 hover:text-amber-300'
                    : 'border-[#09251C]/15 bg-white text-[#09251C] hover:border-[#A55704]/60 hover:bg-[#FAF6F0]'
                }`}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-3.5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    m.sender === 'user'
                      ? darkMode
                        ? 'bg-amber-500 font-semibold text-zinc-950'
                        : 'bg-[#09251C] font-semibold text-[#F8EADC]'
                      : darkMode
                      ? 'border border-white/12 bg-white/[0.07] text-zinc-200'
                      : 'border border-[#09251C]/12 bg-white text-[#09251C]'
                  }`}
                >
                  {m.text}
                </div>
                <span className="mt-1 font-mono text-[10px] opacity-55">
                  {m.time}
                </span>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className={`flex items-center gap-2 border-t p-3 ${
              darkMode
                ? 'border-white/10 bg-white/[0.05]'
                : 'border-[#09251C]/12 bg-white'
            }`}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Örn: Esra Hoca ve Cuma boş olsun..."
              className={`min-w-0 flex-1 rounded-lg border px-3 py-2 text-xs outline-none ${
                darkMode
                  ? 'border-white/15 bg-black/25 text-zinc-100 placeholder:text-zinc-500 focus:border-amber-400/70'
                  : 'border-[#09251C]/18 bg-[#FAF6F0] text-[#09251C] placeholder:text-slate-500 focus:border-[#09251C]'
              }`}
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              aria-label="Komutu Uygula"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors disabled:opacity-40 ${
                darkMode
                  ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                  : 'bg-[#A55704] text-[#F8EADC] hover:bg-[#894603]'
              }`}
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
