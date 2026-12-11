import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { MathText } from './MathText';
import { useWeeklyProgress } from '../utils/weeklyProgress';

/* ============================================================================
   1. InteractiveCardStack — Yan yana yatay kaydırmalı interaktif kart gezgini
   ============================================================================ */

export interface InteractiveStackCard {
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  headerRight?: React.ReactNode;
  content: React.ReactNode;
}

interface InteractiveCardStackProps {
  cards: InteractiveStackCard[];
  resetKey?: string | number;
  initialIndex?: number;
}

export const InteractiveCardStack: React.FC<InteractiveCardStackProps> = ({
  cards,
  resetKey,
  initialIndex = 0,
}) => {
  const weeklyProgress = useWeeklyProgress();
  const clampInitial = Math.min(Math.max(0, initialIndex), Math.max(0, cards.length - 1));
  const [activeIndex, setActiveIndex] = useState(clampInitial);
  const [heightIndex, setHeightIndex] = useState(clampInitial);
  const [trackHeight, setTrackHeight] = useState<number | undefined>(undefined);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const programmaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const nextIdx = Math.min(Math.max(0, initialIndex), Math.max(0, cards.length - 1));
    setActiveIndex(nextIdx);
    setHeightIndex(nextIdx);
    const track = trackRef.current;
    if (track) {
      const targetLeft = nextIdx * track.clientWidth;
      track.scrollTo({ left: targetLeft, behavior: 'auto' });
    }
  }, [resetKey, initialIndex, cards.length]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const safeIndex = cards.length > 0 ? Math.min(activeIndex, cards.length - 1) : 0;
  const safeHeightIndex = cards.length > 0 ? Math.min(heightIndex, cards.length - 1) : 0;
  const activeCardId = cards[safeIndex]?.id;

  useEffect(() => {
    if (cards.length > 0 && activeCardId) {
      weeklyProgress?.reportInteractiveCard(cards.length, activeCardId);
    }
  }, [cards.length, activeCardId, weeklyProgress]);

  useEffect(() => {
    const el = cardRefs.current[safeHeightIndex];
    if (!el) return;

    const measure = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) {
        setTrackHeight(h + 6);
      }
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(el);
    }
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [safeHeightIndex, cards.length, resetKey]);

  if (cards.length === 0) return null;

  const hasPrev = safeIndex > 0;
  const hasNext = safeIndex < cards.length - 1;

  const goToCard = (idx: number) => {
    const clamped = Math.min(Math.max(0, idx), cards.length - 1);
    setActiveIndex(clamped);
    setHeightIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    programmaticScrollRef.current = true;
    track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' });
    window.setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 340);
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || programmaticScrollRef.current) return;
    const width = track.clientWidth;
    if (width <= 0) return;

    const liveIdx = Math.min(Math.max(0, Math.round(track.scrollLeft / width)), cards.length - 1);
    if (liveIdx !== heightIndex) {
      setHeightIndex(liveIdx);
    }

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      const idx = Math.round(track.scrollLeft / width);
      const clamped = Math.min(Math.max(0, idx), cards.length - 1);
      if (clamped !== safeIndex) {
        setActiveIndex(clamped);
      }
      if (clamped !== heightIndex) {
        setHeightIndex(clamped);
      }
    }, 90);
  };

  return (
    <div className="w-full max-w-full min-w-0 space-y-3" data-no-drawer-swipe="true">
      {/* Deck header: position, segment progress, arrows */}
      {cards.length > 1 && (
        <div className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 gap-1" role="tablist" aria-label="Kartlar">
            {cards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={card.badge || `${idx + 1}. kart`}
                title={card.badge || card.title}
                onClick={() => goToCard(idx)}
                className="group flex h-6 min-w-0 flex-1 items-center"
              >
                <span
                  className={`block h-1.5 w-full rounded-full transition-colors ${
                    idx === safeIndex ? 'bg-ink' : idx < safeIndex ? 'bg-accent-400' : 'bg-line group-hover:bg-ink/30'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={() => goToCard(safeIndex - 1)}
              disabled={!hasPrev}
              aria-label="Önceki kart"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-paper-2 disabled:cursor-not-allowed disabled:border-line disabled:text-line"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToCard(safeIndex + 1)}
              disabled={!hasNext}
              aria-label="Sonraki kart"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-ink-2 disabled:cursor-not-allowed disabled:bg-line"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Horizontal snap pager */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        style={trackHeight !== undefined ? { height: `${trackHeight}px` } : undefined}
        className="no-scrollbar flex w-full max-w-full min-w-0 snap-x snap-mandatory items-start gap-4 overflow-x-auto overflow-y-hidden pb-1.5 transition-[height] duration-200 ease-out"
      >
        {cards.map((card, idx) => (
          <div key={card.id} className="w-full max-w-full min-w-0 shrink-0 snap-center">
            <article
              ref={(el) => {
                cardRefs.current[idx] = el as HTMLDivElement | null;
              }}
              className="overflow-hidden rounded-[20px] border border-ink bg-paper"
            >
              <header className="flex flex-wrap items-start justify-between gap-3 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
                <div className="min-w-0 space-y-2">
                  {card.badge && (
                    <span className="inline-flex items-center rounded-full bg-mint px-2.5 py-0.5 text-[12px] font-medium text-ink">
                      {card.badge}
                    </span>
                  )}
                  <h3 className="font-display text-[28px] leading-[1.08] text-ink [overflow-wrap:anywhere] sm:text-[34px]">
                    {card.title}
                  </h3>
                  {card.subtitle && (
                    <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink/70 [overflow-wrap:anywhere]">
                      {card.subtitle}
                    </p>
                  )}
                </div>
                {card.headerRight && (
                  <div className="flex shrink-0 flex-wrap items-center justify-center gap-2">{card.headerRight}</div>
                )}
              </header>

              <div className="min-w-0 border-t border-line px-5 py-5 sm:px-7 sm:py-6">{card.content}</div>

              {idx < cards.length - 1 && (
                <button
                  type="button"
                  onClick={() => goToCard(idx + 1)}
                  className="group flex w-full items-center justify-between gap-3 border-t border-ink bg-paper-2 px-5 py-3.5 text-left transition-colors hover:bg-mint sm:px-7"
                >
                  <span className="min-w-0 truncate text-[14px] text-ink">
                    <span className="text-muted">Sonraki kart · </span>
                    <span className="font-semibold">{cards[idx + 1].badge || cards[idx + 1].title}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-ink transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </article>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   2. SingleQuestionCarouselNav — Tek bir soru no & konusu gösteren kaydırmalı gezgin
   ============================================================================ */

export interface QuestionNavItem {
  id: string | number;
  label: string;
  title?: string;
  topic?: string;
  meta?: string;
  tone?: 'default' | 'active' | 'correct' | 'wrong' | 'classical' | 'answered';
}

interface SingleQuestionCarouselNavProps {
  items: QuestionNavItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  heading?: string;
  statusRow?: React.ReactNode;
}

export const SingleQuestionCarouselNav: React.FC<SingleQuestionCarouselNavProps> = ({
  items,
  activeIndex,
  onSelectIndex,
  heading,
  statusRow,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const programmaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  const safeIndex = Math.min(Math.max(0, activeIndex), Math.max(0, items.length - 1));

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;
    const cell = track.children[safeIndex] as HTMLElement | undefined;
    if (!cell) return;
    const left = cell.offsetLeft - track.clientWidth / 2 + cell.clientWidth / 2;
    track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [safeIndex, items.length]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  if (items.length === 0) return null;

  const activeItem = items[safeIndex];

  const cellTone = (tone: QuestionNavItem['tone'], isActive: boolean) => {
    if (isActive) return 'bg-ink text-mint ring-2 ring-mint ring-offset-2 ring-offset-paper';
    if (tone === 'correct') return 'bg-mint text-ink ring-1 ring-ink';
    if (tone === 'wrong') return 'bg-signal text-white';
    if (tone === 'classical') return 'bg-accent-50 text-accent-deeper ring-1 ring-accent';
    if (tone === 'answered') return 'bg-paper-2 text-ink ring-1 ring-ink';
    return 'bg-paper text-ink ring-1 ring-line hover:ring-ink';
  };

  const bottomTopic = activeItem?.topic || activeItem?.meta;

  return (
    <div data-no-drawer-swipe="true" className="w-full max-w-full min-w-0 space-y-3">
      {(heading || statusRow) && (
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          {heading && <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">{heading}</div>}
          {statusRow && <div className="flex flex-wrap items-center gap-4 text-[13px] font-medium tabular-nums">{statusRow}</div>}
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectIndex(Math.max(0, safeIndex - 1))}
          disabled={safeIndex <= 0}
          aria-label="Önceki soru"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink text-ink hover:bg-paper-2 disabled:cursor-not-allowed disabled:border-line disabled:text-line"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div ref={trackRef} className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 py-2">
          {items.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-current={isActive ? 'step' : undefined}
                title={item.topic || item.title || item.label}
                className={`inline-flex h-10 min-w-10 shrink-0 items-center justify-center rounded-xl px-2.5 font-mono text-[13px] font-medium tabular-nums transition-all ${cellTone(item.tone, isActive)}`}
              >
                {item.tone === 'correct' && !isActive ? <Check className="h-4 w-4" strokeWidth={2.5} /> : (item.label.match(/\d+/)?.[0] ?? item.label)}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => onSelectIndex(Math.min(items.length - 1, safeIndex + 1))}
          disabled={safeIndex >= items.length - 1}
          aria-label="Sonraki soru"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper hover:bg-ink-2 disabled:cursor-not-allowed disabled:bg-line"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {(activeItem?.title || bottomTopic) && (
        <div className="border-l-0 text-[14px] text-ink/75 [overflow-wrap:anywhere]">
          <span className="font-semibold text-ink">{activeItem?.label}</span>
          {activeItem?.title && (
            <>
              {' · '}
              <MathText text={activeItem.title} />
            </>
          )}
          {bottomTopic && !activeItem?.title && <> · {bottomTopic}</>}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   3. HorizontalA4Pager — Yan yana kaydırmalı A4 sayfaları
   ============================================================================ */

export interface HorizontalA4Page {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface HorizontalA4PagerProps {
  pages: HorizontalA4Page[];
  resetKey?: string | number;
}

export const HorizontalA4Pager: React.FC<HorizontalA4PagerProps> = ({ pages, resetKey }) => {
  const [activePage, setActivePage] = useState(0);
  const [heightPage, setHeightPage] = useState(0);
  const [trackHeight, setTrackHeight] = useState<number | undefined>(undefined);
  const trackRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const programmaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setActivePage(0);
    setHeightPage(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [resetKey, pages.length]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const safeIndex = pages.length > 0 ? Math.min(activePage, pages.length - 1) : 0;
  const safeHeightIndex = pages.length > 0 ? Math.min(heightPage, pages.length - 1) : 0;

  useEffect(() => {
    if (pages.length === 0) return;
    const el = pageRefs.current[safeHeightIndex];
    if (!el) return;

    const measure = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) {
        setTrackHeight(h + 8);
      }
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(el);
    }
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [safeHeightIndex, pages.length, resetKey]);

  if (pages.length === 0) return null;

  const goToPage = (idx: number) => {
    const clamped = Math.min(Math.max(0, idx), pages.length - 1);
    setActivePage(clamped);
    setHeightPage(clamped);
    const track = trackRef.current;
    if (!track) return;
    programmaticScrollRef.current = true;
    track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' });
    window.setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 340);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || programmaticScrollRef.current) return;
    const width = track.clientWidth;
    if (width <= 0) return;

    const liveIdx = Math.min(Math.max(0, Math.round(track.scrollLeft / width)), pages.length - 1);
    if (liveIdx !== heightPage) {
      setHeightPage(liveIdx);
    }

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      const idx = Math.round(track.scrollLeft / width);
      const clamped = Math.min(Math.max(0, idx), pages.length - 1);
      if (clamped !== safeIndex) {
        setActivePage(clamped);
      }
      if (clamped !== heightPage) {
        setHeightPage(clamped);
      }
    }, 90);
  };

  return (
    <div className="w-full max-w-full min-w-0 overflow-hidden space-y-4 no-print" data-no-drawer-swipe="true">
      {/* Symmetrical Page Navigator: Önceki (left) · Bölüm (center) · Sonraki (right) */}
      {pages.length > 1 && (
        <div className="grid w-full max-w-full min-w-0 grid-cols-[auto_1fr_auto] items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2.5 shadow-sm sm:px-3.5">
          <button
            type="button"
            onClick={() => goToPage(safeIndex - 1)}
            disabled={safeIndex <= 0}
            className="inline-flex min-h-[40px] min-w-[82px] sm:min-w-[96px] items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span>Önceki</span>
          </button>

          <div className="min-w-0 px-1 text-center leading-tight">
            <div className="text-xs font-extrabold text-slate-900 tabular-nums">
              Sayfa {safeIndex + 1} / {pages.length}
            </div>
            <div className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
              {pages[safeIndex].label}
            </div>
          </div>

          <button
            type="button"
            onClick={() => goToPage(safeIndex + 1)}
            disabled={safeIndex >= pages.length - 1}
            className="inline-flex min-h-[40px] min-w-[82px] sm:min-w-[96px] items-center justify-center gap-1 rounded-lg bg-ink px-2.5 py-1.5 text-xs font-bold text-white hover:bg-ink-3 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <span>Sonraki</span>
            <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      )}

      {/* Horizontal side-by-side snap pager */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        style={trackHeight !== undefined ? { height: `${trackHeight}px` } : undefined}
        className="a4-horizontal-track flex w-full max-w-full min-w-0 items-start overflow-x-auto overflow-y-hidden snap-x snap-mandatory gap-4 no-scrollbar pb-2 transition-[height] duration-200 ease-out"
      >
        {pages.map((page, idx) => (
          <div key={page.id} className="w-full max-w-full min-w-0 shrink-0 snap-center">
            <div
              ref={(el) => {
                pageRefs.current[idx] = el;
              }}
              className="w-full max-w-full min-w-0"
            >
              {page.content}
            </div>
          </div>
        ))}
      </div>

      {/* Centered page dots */}
      {pages.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {pages.map((page, idx) => (
            <button
              key={page.id}
              type="button"
              onClick={() => goToPage(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === safeIndex
                  ? 'w-7 bg-ink'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Sayfa ${idx + 1}: ${page.label}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   4. ModuleEdgeNav — Kenarlara yaslı dikey dikdörtgen Önceki / Sonraki modül gezgini
   ============================================================================ */

interface ModuleEdgeNavProps {
  currentTag: string;
  currentTitle: string;
  prevLabel?: string;
  prevSubLabel?: string;
  onPrev?: () => void;
  nextLabel?: string;
  nextSubLabel?: string;
  onNext?: () => void;
}

export const ModuleEdgeNav: React.FC<ModuleEdgeNavProps> = ({
  currentTag,
  currentTitle,
  prevLabel,
  prevSubLabel,
  onPrev,
  nextLabel,
  nextSubLabel,
  onNext,
}) => {
  if (!onPrev && !onNext) return null;

  return (
    <div className="no-print flex items-stretch justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      {onPrev && prevLabel ? (
        <button
          type="button"
          onClick={onPrev}
          className="flex min-h-[104px] w-[84px] shrink-0 flex-col items-center justify-center gap-1 border-r border-slate-200 bg-paper px-2 py-3 text-center text-ink transition-colors hover:bg-paper-2 active:bg-line sm:w-[112px]"
        >
          <ChevronLeft className="h-5 w-5 shrink-0" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Önceki
          </span>
          <span className="text-xs font-extrabold leading-tight">{prevLabel}</span>
          {prevSubLabel && (
            <span className="text-[9px] font-semibold text-slate-500 leading-tight">
              {prevSubLabel}
            </span>
          )}
        </button>
      ) : (
        <div className="w-[84px] shrink-0 sm:w-[112px]" aria-hidden="true" />
      )}

      <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-3 py-3 text-center">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Aktif Bölüm
        </span>
        <span className="mt-0.5 text-xs font-extrabold text-ink sm:text-sm">
          {currentTag}
        </span>
        <span className="mt-0.5 line-clamp-2 text-[11px] font-medium text-slate-500 leading-snug">
          {currentTitle}
        </span>
      </div>

      {onNext && nextLabel ? (
        <button
          type="button"
          onClick={onNext}
          className="flex min-h-[104px] w-[84px] shrink-0 flex-col items-center justify-center gap-1 border-l border-ink bg-ink px-2 py-3 text-center text-paper transition-colors hover:bg-ink-2 active:bg-[#071c15] sm:w-[112px]"
        >
          <ChevronRight className="h-5 w-5 shrink-0" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-mint">
            Sonraki
          </span>
          <span className="text-xs font-extrabold leading-tight">{nextLabel}</span>
          {nextSubLabel && (
            <span className="text-[9px] font-semibold text-mint/85 leading-tight">
              {nextSubLabel}
            </span>
          )}
        </button>
      ) : (
        <div className="w-[84px] shrink-0 sm:w-[112px]" aria-hidden="true" />
      )}
    </div>
  );
};
