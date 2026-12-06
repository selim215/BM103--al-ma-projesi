import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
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
    <div className="w-full max-w-full min-w-0 space-y-4" data-no-drawer-swipe="true">
      {/* Symmetrical card selector bar */}
      {cards.length > 1 && (
        <div className="grid w-full max-w-full min-w-0 grid-cols-[auto_1fr_auto] items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2.5 shadow-sm sm:px-3">
          <button
            type="button"
            onClick={() => goToCard(safeIndex - 1)}
            disabled={!hasPrev}
            aria-label="Önceki kart"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex min-w-0 flex-wrap items-center justify-center gap-1.5 px-1">
            {cards.map((card, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => goToCard(idx)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#09251C] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {card.badge || `${idx + 1}. Kart`}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goToCard(safeIndex + 1)}
            disabled={!hasNext}
            aria-label="Sonraki kart"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Horizontal side-by-side snap pager (matches A4 Özetler) */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        style={trackHeight !== undefined ? { height: `${trackHeight}px` } : undefined}
        className="flex w-full max-w-full min-w-0 items-start overflow-x-auto overflow-y-hidden snap-x snap-mandatory gap-4 no-scrollbar pb-1.5 transition-[height] duration-200 ease-out"
      >
        {cards.map((card, idx) => (
          <div key={card.id} className="w-full max-w-full min-w-0 shrink-0 snap-center">
            <div
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-4"
            >
              {/* Card header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {card.badge && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                        <Layers className="h-3 w-3" />
                        {card.badge}
                      </span>
                    )}
                    {cards.length > 1 && (
                      <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                        Kart {idx + 1} / {cards.length}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug [overflow-wrap:anywhere]">
                    {card.title}
                  </h3>
                  {card.subtitle && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed [overflow-wrap:anywhere]">
                      {card.subtitle}
                    </p>
                  )}
                </div>
                {card.headerRight && (
                  <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                    {card.headerRight}
                  </div>
                )}
              </div>

              {/* Card body */}
              <div className="min-w-0">{card.content}</div>

              {/* Symmetrical bottom step controls for multi-card */}
              {cards.length > 1 && (
                <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => goToCard(idx - 1)}
                    disabled={idx <= 0}
                    className="inline-flex min-h-[40px] min-w-[96px] sm:min-w-[116px] items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" />
                    <span>Önceki Kart</span>
                  </button>
                  <span className="text-center text-xs font-extrabold text-slate-600 tabular-nums">
                    {idx + 1} / {cards.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => goToCard(idx + 1)}
                    disabled={idx >= cards.length - 1}
                    className="inline-flex min-h-[40px] min-w-[96px] sm:min-w-[116px] items-center justify-center gap-1 rounded-xl bg-[#09251C] px-3 py-2 text-xs font-bold text-white hover:bg-[#0d3528] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    <span>Sonraki Kart</span>
                    <ChevronRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              )}
            </div>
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
    const width = track.clientWidth;
    if (width <= 0) return;

    const targetLeft = safeIndex * width;
    if (Math.abs(track.scrollLeft - targetLeft) > 4) {
      programmaticScrollRef.current = true;
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
      window.setTimeout(() => {
        programmaticScrollRef.current = false;
      }, 320);
    }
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

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || programmaticScrollRef.current) return;
    const width = track.clientWidth;
    if (width <= 0) return;

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      const idx = Math.round(track.scrollLeft / width);
      const clamped = Math.min(Math.max(0, idx), items.length - 1);
      if (clamped !== safeIndex) {
        onSelectIndex(clamped);
      }
    }, 90);
  };

  const badgeToneClasses = (tone: QuestionNavItem['tone'], isActive: boolean) => {
    if (tone === 'correct') return 'bg-emerald-600 text-white';
    if (tone === 'wrong') return 'bg-red-600 text-white';
    if (tone === 'classical') return 'bg-violet-600 text-white';
    if (tone === 'answered') return 'bg-amber-600 text-white';
    if (isActive || tone === 'active') return 'bg-[#A55704] text-[#F8EADC]';
    return 'bg-[#A55704]/90 text-[#F8EADC]';
  };

  const bottomTopic = activeItem?.topic || activeItem?.meta;

  return (
    <div
      data-no-drawer-swipe="true"
      className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm space-y-2.5"
    >
      {(heading || statusRow) && (
        <div className="space-y-1 text-center">
          {heading && (
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
              {heading}
            </div>
          )}
          {statusRow && (
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-extrabold tabular-nums">
              {statusRow}
            </div>
          )}
        </div>
      )}

      {/* Horizontal single-item snap carousel */}
      <div className="flex w-full max-w-full min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectIndex(Math.max(0, safeIndex - 1))}
          disabled={safeIndex <= 0}
          aria-label="Önceki soru"
          className="inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="flex flex-1 min-w-0 max-w-full overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-xl border border-slate-200 bg-[#09251C] text-white"
        >
          {items.map((item, idx) => {
            const isActive = idx === safeIndex;
            const hasExtra = Boolean(item.title || item.meta);
            return (
              <div
                key={item.id}
                className={`w-full max-w-full min-w-0 shrink-0 snap-center px-3.5 py-2.5 flex items-center gap-2.5 ${
                  hasExtra ? 'justify-between' : 'justify-center'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`inline-flex shrink-0 items-center justify-center rounded-lg px-3 py-1 text-xs font-extrabold tabular-nums ${badgeToneClasses(
                      item.tone,
                      isActive
                    )}`}
                  >
                    {item.label}
                  </span>
                  {item.title && (
                    <span className="min-w-0 line-clamp-1 text-xs sm:text-sm font-semibold text-white">
                      <MathText text={item.title} />
                    </span>
                  )}
                </div>

                {hasExtra && (
                  <div className="flex items-center gap-2 shrink-0">
                    {item.tone === 'correct' && (
                      <Check className="h-4 w-4 text-emerald-400" />
                    )}
                    {item.meta && (
                      <span className="text-[11px] font-medium text-emerald-200/90 tabular-nums">
                        {item.meta}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onSelectIndex(Math.min(items.length - 1, safeIndex + 1))}
          disabled={safeIndex >= items.length - 1}
          aria-label="Sonraki soru"
          className="inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom description shows only the active question's topic (question number is already shown above) */}
      {bottomTopic && (
        <div className="text-center text-xs font-semibold text-slate-600 [overflow-wrap:anywhere]">
          {bottomTopic}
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
            className="inline-flex min-h-[40px] min-w-[82px] sm:min-w-[96px] items-center justify-center gap-1 rounded-lg bg-[#09251C] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#0d3528] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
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
                  ? 'w-7 bg-[#09251C]'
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
          className="flex min-h-[104px] w-[84px] shrink-0 flex-col items-center justify-center gap-1 border-r border-slate-200 bg-[#FAF6F0] px-2 py-3 text-center text-[#09251C] transition-colors hover:bg-[#F3E9DB] active:bg-[#EADBC7] sm:w-[112px]"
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
        <span className="mt-0.5 text-xs font-extrabold text-[#09251C] sm:text-sm">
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
          className="flex min-h-[104px] w-[84px] shrink-0 flex-col items-center justify-center gap-1 border-l border-[#09251C] bg-[#09251C] px-2 py-3 text-center text-[#F8EADC] transition-colors hover:bg-[#0f3a2c] active:bg-[#071c15] sm:w-[112px]"
        >
          <ChevronRight className="h-5 w-5 shrink-0" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#F3D2AF]">
            Sonraki
          </span>
          <span className="text-xs font-extrabold leading-tight">{nextLabel}</span>
          {nextSubLabel && (
            <span className="text-[9px] font-semibold text-[#F3D2AF]/85 leading-tight">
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
