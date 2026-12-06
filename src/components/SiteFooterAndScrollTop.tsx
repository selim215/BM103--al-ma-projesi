import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, Mail, Copy, Check, X, Sparkles } from 'lucide-react';
import { handleR2ImageError } from '../utils/pdfLoader';

const FEEDBACK_EMAIL = 'selimh.aytekin@gmail.com';

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [bottomPx, setBottomPx] = useState(20);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 180);
      const remainingToBottom =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);
      setBottomPx(remainingToBottom < 76 ? Math.round(76 - remainingToBottom + 14) : 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="En üste çık"
      title="En üste çık"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{ bottom: `${bottomPx}px` }}
      className={`no-print fixed right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#A55704]/30 bg-[#F8EADC]/90 text-[#09251C] shadow-sm backdrop-blur-sm transition-all duration-200 focus:outline-none ${
        visible
          ? 'translate-y-0 opacity-50 hover:scale-105 hover:border-[#A55704]/60 hover:bg-white hover:opacity-95 hover:shadow-md focus:opacity-100'
          : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
};

interface SehaFooterProps {
  variant?: 'light' | 'dark' | 'espresso' | 'glass-dark' | 'glass-light';
  compact?: boolean;
  backdropImageUrl?: string;
}

export const SehaFooter: React.FC<SehaFooterProps> = ({
  variant = 'light',
  compact = false,
  backdropImageUrl,
}) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(FEEDBACK_EMAIL).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const isEspresso = variant === 'espresso';
  const isDark = variant === 'dark';
  const isGlassDark = variant === 'glass-dark';
  const isGlassLight = variant === 'glass-light';

  return (
    <div
      ref={containerRef}
      className={`no-print relative flex flex-col items-center justify-center text-center ${
        backdropImageUrl ? 'overflow-visible pt-10 pb-6' : compact ? 'pt-1 pb-0.5' : 'py-5'
      }`}
    >
      {backdropImageUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={backdropImageUrl}
            alt=""
            referrerPolicy="no-referrer"
            onError={(e) => handleR2ImageError(e.currentTarget, backdropImageUrl)}
            className={`h-full w-full object-cover object-center ${
              isEspresso || isDark || isGlassDark ? 'opacity-[0.22]' : 'opacity-[0.26]'
            }`}
          />
          <div
            className={`absolute inset-0 ${
              isGlassDark
                ? 'bg-gradient-to-b from-[#111216] via-[#111216]/50 to-[#111216]/85'
                : isGlassLight
                ? 'bg-gradient-to-b from-[#E7E9EE] via-[#E7E9EE]/40 to-[#E7E9EE]/78'
                : isEspresso
                ? 'bg-gradient-to-b from-[#0B111E] via-[#0B111E]/45 to-[#0B111E]/75'
                : isDark
                ? 'bg-gradient-to-b from-[#09251C] via-[#09251C]/45 to-[#09251C]/75'
                : 'bg-gradient-to-b from-[#FAF7F2] via-[#FAF7F2]/30 to-[#FAF7F2]/65'
            }`}
          />
        </div>
      )}

      <div
        className="seha-morph-shell w-[min(20rem,calc(100vw-2rem))]"
        data-open={open ? 'true' : 'false'}
        aria-hidden={!open}
      >
        <div
          className={`seha-morph-card w-full border p-4 text-left shadow-2xl ${
            isGlassDark
              ? 'border-white/15 bg-zinc-900/82 text-zinc-100 backdrop-blur-2xl'
              : isGlassLight
              ? 'border-white/90 bg-white/82 text-zinc-900 ring-1 ring-zinc-900/[0.08] backdrop-blur-2xl'
              : isEspresso
              ? 'border-[#F2765E]/40 bg-[#413333] text-[#F5EBDD]'
              : isDark
              ? 'border-[#F3D2AF]/30 bg-[#09251C] text-[#F8EADC]'
              : 'border-[#A55704]/25 bg-white text-[#09251C]'
          }`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-tight">
              <Sparkles
                className={`h-3.5 w-3.5 ${
                  isGlassDark || isGlassLight
                    ? 'text-[#D97706]'
                    : isEspresso
                    ? 'text-[#F2765E]'
                    : isDark
                    ? 'text-[#F3D2AF]'
                    : 'text-[#A55704]'
                }`}
              />
              <span
                className={
                  isGlassDark
                    ? 'text-zinc-100'
                    : isGlassLight
                    ? 'text-zinc-900'
                    : isEspresso
                    ? 'text-[#F5EBDD]'
                    : isDark
                    ? 'text-[#F3D2AF]'
                    : 'text-[#09251C]'
                }
              >
                <span className="font-highest-praise text-[18px] leading-none font-normal tracking-normal">
                  seha design
                </span>{' '}
                · İletişim
              </span>
            </div>
            <button
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              aria-label="Paneli kapat"
              className={`rounded p-1 transition-colors ${
                isGlassDark
                  ? 'text-zinc-400 hover:bg-white/10 hover:text-white'
                  : isGlassLight
                  ? 'text-zinc-500 hover:bg-zinc-900/10 hover:text-zinc-900'
                  : isEspresso
                  ? 'text-[#F5EBDD]/65 hover:bg-[#F5EBDD]/10 hover:text-[#F5EBDD]'
                  : isDark
                  ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p
            className={`text-xs leading-relaxed ${
              isGlassDark
                ? 'text-zinc-300'
                : isGlassLight
                ? 'text-zinc-600'
                : isEspresso
                ? 'text-[#F5EBDD]/85'
                : isDark
                ? 'text-slate-300'
                : 'text-slate-600'
            }`}
          >
            Görüş, öneri ve geri bildirimlerin benim için çok değerli.
          </p>

          <div
            className={`mt-2.5 flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 ${
              isGlassDark
                ? 'border-white/12 bg-white/[0.06]'
                : isGlassLight
                ? 'border-zinc-900/10 bg-zinc-100/80'
                : isEspresso
                ? 'border-[#F5EBDD]/20 bg-[#332727]'
                : isDark
                ? 'border-[#F3D2AF]/20 bg-[#061812]'
                : 'border-[#A55704]/20 bg-[#FAF6F0]'
            }`}
          >
            <a
              href={`mailto:${FEEDBACK_EMAIL}?subject=BİR%20YOLDAŞIN%20NAÇİZANE%20GÖRÜŞÜ`}
              tabIndex={open ? 0 : -1}
              className={`inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[11px] font-semibold underline-offset-2 hover:underline ${
                isGlassDark
                  ? 'text-zinc-100'
                  : isGlassLight
                  ? 'text-zinc-900'
                  : isEspresso
                  ? 'text-[#F5EBDD]'
                  : isDark
                  ? 'text-[#F3D2AF]'
                  : 'text-[#09251C]'
              }`}
            >
              <Mail
                className={`h-3.5 w-3.5 shrink-0 ${
                  isGlassDark || isGlassLight
                    ? 'text-[#D97706]'
                    : isEspresso
                    ? 'text-[#F2765E]'
                    : isDark
                    ? 'text-[#F3D2AF]'
                    : 'text-[#A55704]'
                }`}
              />
              <span className="truncate">{FEEDBACK_EMAIL}</span>
            </a>

            <button
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={handleCopy}
              className={`inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 text-[10px] font-bold transition-colors ${
                copied
                  ? 'bg-emerald-700 text-white'
                  : isGlassDark || isGlassLight
                  ? 'bg-[#B45309] text-white hover:bg-[#9A4204]'
                  : isEspresso
                  ? 'bg-[#F2765E] text-white hover:bg-[#e1644b]'
                  : isDark
                  ? 'bg-[#A55704] text-[#F8EADC] hover:bg-[#894603]'
                  : 'border border-[#09251C]/20 bg-white text-[#09251C] hover:bg-[#F8EADC]'
              }`}
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? 'Kopyalandı' : 'Kopyala'}
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        title="Görüş, öneri ve geri bildirim için tıklayın"
        className={`font-highest-praise relative z-10 cursor-pointer select-none rounded-full px-3.5 py-1 text-[20px] leading-none tracking-wide transition-all duration-300 focus:outline-none ${
          isGlassDark
            ? 'text-zinc-200/90 hover:bg-white/10 hover:text-amber-300'
            : isGlassLight
            ? 'text-zinc-800/90 hover:bg-white/65 hover:text-[#9A4804]'
            : isEspresso
            ? 'text-[#F5EBDD]/90 hover:bg-white/10 hover:text-[#F2765E] hover:[text-shadow:0_0_12px_rgba(242,118,94,0.65)]'
            : isDark
            ? 'text-[#F8EADC]/80 opacity-85 hover:bg-white/5 hover:text-[#F3D2AF] hover:opacity-100 hover:[text-shadow:0_0_12px_rgba(243,210,175,0.8)]'
            : 'text-[#09251C]/80 opacity-90 hover:bg-[#F8EADC]/80 hover:text-[#09251C] hover:opacity-100 hover:[text-shadow:0_0_10px_rgba(165,87,4,0.35)]'
        }`}
      >
        seha design
      </button>
    </div>
  );
};
