import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Eye, RotateCcw, Sparkles, X } from 'lucide-react';
import { useWeeklyProgress } from '../utils/weeklyProgress';

export interface HapDeckCardItem {
  id: string | number;
  badge: string;
  sourceLabel?: string;
  question: React.ReactNode;
  answer: React.ReactNode;
  onPeekSource?: () => void;
  peekSourceLabel?: string;
}

interface HapCardSwipeDeckProps {
  items: HapDeckCardItem[];
  resetKey?: string | number;
  emptyMessage?: string;
}

interface OutgoingCardState {
  item: HapDeckCardItem;
  direction: 'left' | 'right';
  throwDist: number;
  wasFlipped: boolean;
  tucked: boolean;
}

export const HapCardSwipeDeck: React.FC<HapCardSwipeDeckProps> = ({
  items,
  resetKey,
  emptyMessage = 'Bu bölümde henüz hap bilgi kartı bulunmuyor.',
}) => {
  const weeklyProgress = useWeeklyProgress();
  const itemMap = useMemo(() => {
    const map = new Map<string | number, HapDeckCardItem>();
    items.forEach((item) => map.set(item.id, item));
    return map;
  }, [items]);

  const [deckIds, setDeckIds] = useState<Array<string | number>>(() => items.map((i) => i.id));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [wrongIds, setWrongIds] = useState<Array<string | number>>([]);
  const [knownCount, setKnownCount] = useState(0);
  const [roundNumber, setRoundNumber] = useState(1);
  const [flipped, setFlipped] = useState(false);
  const [deferredToLater, setDeferredToLater] = useState(false);

  // Drag & throw-to-back animation state
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [throwDirection, setThrowDirection] = useState<'left' | 'right' | null>(null);
  const [outgoingCard, setOutgoingCard] = useState<OutgoingCardState | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    startTime: number;
    liveDx: number;
    moved: boolean;
    axisLocked: 'x' | 'y' | null;
    captured: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    startTime: 0,
    liveDx: 0,
    moved: false,
    axisLocked: null,
    captured: false,
  });

  const phase1TimerRef = useRef<number | null>(null);
  const phase2TimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (phase1TimerRef.current !== null) {
      window.clearTimeout(phase1TimerRef.current);
      phase1TimerRef.current = null;
    }
    if (phase2TimerRef.current !== null) {
      window.clearTimeout(phase2TimerRef.current);
      phase2TimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const resetAll = (clearSavedProgress = false) => {
    clearTimers();
    setDeckIds(items.map((i) => i.id));
    setCurrentIndex(0);
    setWrongIds([]);
    setKnownCount(0);
    setRoundNumber(1);
    setFlipped(false);
    setDeferredToLater(false);
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(false);
    setThrowDirection(null);
    setOutgoingCard(null);
    if (clearSavedProgress) {
      weeklyProgress?.resetHapProgress();
    }
  };

  useEffect(() => {
    resetAll(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, items.length]);

  useEffect(() => {
    if (items.length > 0) {
      weeklyProgress?.reportHapTotal(items.length);
    }
  }, [items.length, weeklyProgress]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600 shadow-sm">
        {emptyMessage}
      </div>
    );
  }

  const isRoundFinished = currentIndex >= deckIds.length;
  const activeId = !isRoundFinished ? deckIds[currentIndex] : undefined;
  const activeItem = activeId !== undefined ? itemMap.get(activeId) : undefined;
  const nextItem1 = currentIndex + 1 < deckIds.length ? itemMap.get(deckIds[currentIndex + 1]) : undefined;
  const nextItem2 = currentIndex + 2 < deckIds.length ? itemMap.get(deckIds[currentIndex + 2]) : undefined;

  const commitSwipe = (direction: 'left' | 'right') => {
    if (throwDirection || !activeItem) return;
    clearTimers();
    const containerW = stageRef.current?.clientWidth || 360;
    const throwDist = Math.round(Math.max(330, Math.min(460, containerW * 0.98)));

    setThrowDirection(direction);
    setIsDragging(false);
    setDragOffset({
      x: direction === 'right' ? throwDist : -throwDist,
      y: 10,
    });

    const swipedItem = activeItem;
    const swipedId = activeItem.id;
    const swipedWasFlipped = flipped;

    // Phase 1 (185ms): Active card clears the deck edge cleanly while next card unblurs and rises forward.
    // Phase 2 (260ms): Card drops behind stack (z-[3]) and tucks smoothly into the back.
    phase1TimerRef.current = window.setTimeout(() => {
      if (direction === 'left') {
        setWrongIds((prev) => (prev.includes(swipedId) ? prev : [...prev, swipedId]));
      } else {
        setKnownCount((prev) => prev + 1);
        weeklyProgress?.reportHapMastered(String(swipedId), items.length);
      }

      setOutgoingCard({
        item: swipedItem,
        direction,
        throwDist,
        wasFlipped: swipedWasFlipped,
        tucked: false,
      });

      setCurrentIndex((prev) => prev + 1);
      setFlipped(false);
      setDragOffset({ x: 0, y: 0 });
      setThrowDirection(null);
      phase1TimerRef.current = null;

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setOutgoingCard((curr) => (curr ? { ...curr, tucked: true } : null));
        });
      });

      phase2TimerRef.current = window.setTimeout(() => {
        setOutgoingCard(null);
        phase2TimerRef.current = null;
      }, 265);
    }, 185);
  };

  const handleRepeatWrong = () => {
    if (wrongIds.length === 0) return;
    clearTimers();
    setDeckIds([...wrongIds]);
    setWrongIds([]);
    setCurrentIndex(0);
    setKnownCount(0);
    setRoundNumber((r) => r + 1);
    setFlipped(false);
    setDeferredToLater(false);
    setDragOffset({ x: 0, y: 0 });
    setThrowDirection(null);
    setOutgoingCard(null);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (throwDirection || isRoundFinished) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, textarea')) return;

    pointerStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: Date.now(),
      liveDx: 0,
      moved: false,
      axisLocked: null,
      captured: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    if (!isDragging || state.pointerId !== e.pointerId || throwDirection) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.axisLocked) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      state.axisLocked = Math.abs(dx) >= Math.abs(dy) * 1.05 ? 'x' : 'y';
      if (state.axisLocked === 'x' && !state.captured) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
          state.captured = true;
        } catch {
          // ignore if pointer capture fails
        }
      }
    }

    if (state.axisLocked === 'x') {
      state.moved = true;
      state.liveDx = dx;
      setDragOffset({ x: dx, y: Math.max(-18, Math.min(18, dy * 0.16)) });
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    if (state.pointerId !== e.pointerId) return;

    if (state.captured) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
    }

    const dx = state.moved ? e.clientX - state.startX : 0;
    const dt = Date.now() - state.startTime;
    const wasHorizontalSwipe = state.axisLocked === 'x' && state.moved;

    pointerStateRef.current = {
      pointerId: null,
      startX: 0,
      startY: 0,
      startTime: 0,
      liveDx: 0,
      moved: false,
      axisLocked: null,
      captured: false,
    };
    setIsDragging(false);

    if (wasHorizontalSwipe) {
      const isQuickFlick = dt < 280 && Math.abs(dx) >= 38;
      if (dx >= 68 || (isQuickFlick && dx > 0)) {
        commitSwipe('right');
        return;
      }
      if (dx <= -68 || (isQuickFlick && dx < 0)) {
        commitSwipe('left');
        return;
      }
      setDragOffset({ x: 0, y: 0 });
      return;
    }

    // Short tap -> 3D flip card
    const target = e.target as HTMLElement | null;
    if (!target?.closest('button, a')) {
      setFlipped((f) => !f);
    }
    setDragOffset({ x: 0, y: 0 });
  };

  // Drag intensity helpers (0..1)
  const dragProgress = Math.min(1, Math.abs(dragOffset.x) / 140);
  const rightIntensity = Math.max(0, Math.min(1, dragOffset.x / 120));
  const leftIntensity = Math.max(0, Math.min(1, -dragOffset.x / 120));

  const cardShadowColor =
    rightIntensity > 0.06
      ? `0 18px 36px -10px rgba(16, 185, 129, ${0.22 + rightIntensity * 0.38})`
      : leftIntensity > 0.06
        ? `0 18px 36px -10px rgba(239, 68, 68, ${0.22 + leftIntensity * 0.38})`
        : '0 14px 30px -12px rgba(15, 23, 42, 0.16)';

  const cardGlowBorder =
    rightIntensity > 0.06
      ? `rgba(16, 185, 129, ${0.4 + rightIntensity * 0.6})`
      : leftIntensity > 0.06
        ? `rgba(239, 68, 68, ${0.4 + leftIntensity * 0.6})`
        : flipped
          ? '#09251C'
          : '#CBD5E1';

  // Next card rises and unblurs smoothly as front card is dragged or thrown
  const behindPromote = throwDirection ? 1 : dragProgress;
  const next1Scale = 0.955 + behindPromote * 0.045;
  const next1TranslateY = 10 - behindPromote * 10;
  const next1BlurPx = Math.max(0, (1 - behindPromote) * 3.5);
  const next1Opacity = 0.78 + behindPromote * 0.22;

  return (
    <div className="w-full max-w-full min-w-0 space-y-4 overflow-x-clip" data-no-drawer-swipe="true">
      {/* Compact centered status row */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-sm">
        <span className="tabular-nums font-bold text-slate-900">
          {roundNumber > 1 ? `Tekrar Turu ${roundNumber} · ` : ''}
          Kart {Math.min(currentIndex + 1, deckIds.length)} / {deckIds.length}
        </span>
        <span className="text-slate-300">•</span>
        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold tabular-nums">
          <Check className="h-3.5 w-3.5" /> Bilinen: {knownCount}
        </span>
        <span className="inline-flex items-center gap-1 text-red-600 font-semibold tabular-nums">
          <X className="h-3.5 w-3.5" /> Tekrar: {wrongIds.length}
        </span>
      </div>

      {/* Main stacked card area or end-of-round prompt */}
      {!isRoundFinished && activeItem ? (
        <div ref={stageRef} className="mx-auto w-full max-w-xl">
          <div className="relative pt-1 pb-6 px-1 sm:px-2 overflow-visible">
            {/* Outgoing thrown card gliding cleanly behind the stack */}
            {outgoingCard && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-1 sm:inset-x-2 top-1 bottom-6 z-[3] rounded-2xl border-2 p-5 sm:p-6 shadow-md flex flex-col justify-between ${
                  outgoingCard.wasFlipped
                    ? 'border-[#09251C] bg-[#09251C] text-white'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
                style={{
                  transform: outgoingCard.tucked
                    ? 'translate3d(0px, 18px, 0) rotate(0deg) scale(0.86)'
                    : `translate3d(${
                        outgoingCard.direction === 'right'
                          ? outgoingCard.throwDist
                          : -outgoingCard.throwDist
                      }px, 10px, 0) rotate(${
                        outgoingCard.direction === 'right' ? 14 : -14
                      }deg) scale(0.92)`,
                  opacity: outgoingCard.tucked ? 0 : 0.9,
                  filter: outgoingCard.tucked ? 'blur(2.5px)' : 'blur(0px)',
                  transition:
                    'transform 255ms cubic-bezier(0.22, 1, 0.36, 1), opacity 255ms ease, filter 255ms ease',
                }}
              >
                <div className="flex items-center justify-between gap-3 opacity-60">
                  <span
                    className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                      outgoingCard.wasFlipped
                        ? 'bg-amber-400/20 text-amber-300'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {outgoingCard.item.badge}
                  </span>
                </div>
                <div className="my-4 text-center sm:text-left text-base font-bold opacity-55 line-clamp-3">
                  {outgoingCard.wasFlipped
                    ? outgoingCard.item.answer
                    : outgoingCard.item.question}
                </div>
                <div className="h-4" />
              </div>
            )}

            {/* Back card 2 (deepest peek, subtly blurred at rest) */}
            {nextItem2 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-3 bottom-3 z-[6] rounded-2xl border border-slate-200 bg-slate-100/95 shadow-xs"
                style={{
                  transform: 'scale(0.91) translateY(16px)',
                  filter: 'blur(3.5px)',
                  opacity: 0.65,
                }}
              />
            )}

            {/* Back card 1 (actual next card: subtly blurred while waiting, clears smoothly as it moves forward) */}
            {nextItem1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1 sm:inset-x-2 top-1 bottom-6 z-[10] rounded-2xl border-2 border-slate-200 bg-[#FAF6F0] p-5 sm:p-6 shadow-sm flex flex-col justify-between overflow-hidden"
                style={{
                  transform: `scale(${next1Scale}) translateY(${next1TranslateY}px)`,
                  filter: `blur(${next1BlurPx.toFixed(2)}px)`,
                  opacity: next1Opacity,
                  transition: isDragging
                    ? 'none'
                    : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), filter 200ms ease, opacity 200ms ease',
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-900">
                    {nextItem1.badge}
                  </span>
                  {nextItem1.sourceLabel && (
                    <span className="text-[11px] font-medium text-slate-400 truncate">
                      {nextItem1.sourceLabel}
                    </span>
                  )}
                </div>

                <div className="my-4 flex-1 flex flex-col justify-center text-center sm:text-left">
                  <div className="text-base sm:text-lg font-bold leading-snug text-slate-800 line-clamp-4">
                    {nextItem1.question}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 text-[11px] font-medium text-slate-400">
                  Sıradaki kart
                </div>
              </div>
            )}

            {/* Active Top Swipeable + 3D Flippable Card */}
            <div
              key={activeItem.id}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
              style={{
                transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${(
                  dragOffset.x * 0.042
                ).toFixed(2)}deg) scale(${throwDirection ? 0.94 : 1})`,
                opacity: throwDirection ? 0.9 : 1,
                transition: isDragging
                  ? 'none'
                  : 'transform 190ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
                perspective: '1200px',
                touchAction: 'pan-y',
              }}
              className="relative z-[20] select-none cursor-grab active:cursor-grabbing"
            >
              {/* Directional Glow & Check / Cross Feedback Overlay (stays upright, never mirrored by flip) */}
              {rightIntensity > 0.03 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 flex items-center justify-end rounded-2xl pr-6 sm:pr-8"
                  style={{
                    background: `radial-gradient(circle at 82% 50%, rgba(16, 185, 129, ${rightIntensity * 0.3}) 0%, rgba(16, 185, 129, ${rightIntensity * 0.08}) 65%, transparent 100%)`,
                    opacity: Math.min(1, rightIntensity * 1.15),
                  }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <Check
                      className="h-24 w-24 sm:h-28 sm:w-28 text-emerald-500"
                      strokeWidth={2.5}
                      style={{
                        opacity: 0.24 + rightIntensity * 0.32,
                        transform: `scale(${0.75 + rightIntensity * 0.3})`,
                      }}
                    />
                    <span
                      className="text-xs font-extrabold uppercase tracking-wider text-emerald-600"
                      style={{ opacity: 0.4 + rightIntensity * 0.45 }}
                    >
                      Biliyorum
                    </span>
                  </div>
                </div>
              )}

              {leftIntensity > 0.03 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 flex items-center justify-start rounded-2xl pl-6 sm:pl-8"
                  style={{
                    background: `radial-gradient(circle at 18% 50%, rgba(239, 68, 68, ${leftIntensity * 0.3}) 0%, rgba(239, 68, 68, ${leftIntensity * 0.08}) 65%, transparent 100%)`,
                    opacity: Math.min(1, leftIntensity * 1.15),
                  }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <X
                      className="h-24 w-24 sm:h-28 sm:w-28 text-red-500"
                      strokeWidth={2.5}
                      style={{
                        opacity: 0.24 + leftIntensity * 0.32,
                        transform: `scale(${0.75 + leftIntensity * 0.3})`,
                      }}
                    />
                    <span
                      className="text-xs font-extrabold uppercase tracking-wider text-red-600"
                      style={{ opacity: 0.4 + leftIntensity * 0.45 }}
                    >
                      Bilmiyorum
                    </span>
                  </div>
                </div>
              )}

              {/* 3D Flipping Inner Container (Grid stack ensures front & back share identical height) */}
              <div
                className="grid grid-cols-1 grid-rows-1"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* FRONT FACE (Question) */}
                <div
                  className={`col-start-1 row-start-1 min-h-[260px] sm:min-h-[280px] rounded-2xl border-2 bg-white text-slate-800 p-5 sm:p-6 flex flex-col justify-between ${
                    flipped ? 'pointer-events-none' : 'pointer-events-auto'
                  }`}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    borderColor: cardGlowBorder,
                    boxShadow: cardShadowColor,
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-900">
                      {activeItem.badge}
                    </span>
                    {activeItem.sourceLabel && (
                      <span className="text-[11px] font-medium text-slate-400 truncate">
                        {activeItem.sourceLabel}
                      </span>
                    )}
                  </div>

                  <div className="my-4 flex-1 flex flex-col justify-center">
                    <div className="space-y-2 text-center sm:text-left">
                      <div className="text-base sm:text-lg font-bold leading-snug text-slate-900 [overflow-wrap:anywhere]">
                        {activeItem.question}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center sm:justify-between gap-2 pt-3 border-t border-slate-100">
                    <span className="text-[11px] font-medium text-slate-400 text-center">
                      Cevabı görmek için karta dokun · Sağa/sola kaydır
                    </span>
                  </div>
                </div>

                {/* BACK FACE (Answer) */}
                <div
                  className={`col-start-1 row-start-1 min-h-[260px] sm:min-h-[280px] rounded-2xl border-2 bg-[#09251C] text-white p-5 sm:p-6 flex flex-col justify-between ${
                    !flipped ? 'pointer-events-none' : 'pointer-events-auto'
                  }`}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderColor: cardGlowBorder,
                    boxShadow: cardShadowColor,
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      {activeItem.badge}
                    </span>
                    {activeItem.sourceLabel && (
                      <span className="text-[11px] font-medium text-emerald-200/80 truncate">
                        {activeItem.sourceLabel}
                      </span>
                    )}
                  </div>

                  <div className="my-4 flex-1 flex flex-col justify-center">
                    <div className="space-y-2 text-center sm:text-left">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                        Cevap &amp; Açıklama
                      </div>
                      <div className="text-sm sm:text-base leading-relaxed text-emerald-50 [overflow-wrap:anywhere]">
                        {activeItem.answer}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 pt-3 border-t border-white/10">
                    <span className="text-[11px] font-medium text-emerald-200/80">
                      ← Bilmiyorum · Biliyorum →
                    </span>

                    {activeItem.onPeekSource && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          activeItem.onPeekSource?.();
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {activeItem.peekSourceLabel || 'Kaynağı Gör'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* End of Round Screen */
        <div className="mx-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center shadow-sm space-y-4">
          {wrongIds.length > 0 && !deferredToLater ? (
            <>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <RotateCcw className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Tur {roundNumber} Tamamlandı · {knownCount} Bilindi, {wrongIds.length} Tekrar
                </p>
                <h4 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Hataları tekrar etmek ister misin?
                </h4>
                <p className="text-xs sm:text-sm text-slate-600">
                  Sola kaydırdığın {wrongIds.length} kart yalnızca kendi içinde yeniden sorulur.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRepeatWrong}
                  className="inline-flex min-h-[44px] min-w-[120px] items-center justify-center gap-2 rounded-xl bg-[#09251C] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0d3528] transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                  Olur
                </button>
                <button
                  type="button"
                  onClick={() => setDeferredToLater(true)}
                  className="inline-flex min-h-[44px] min-w-[120px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Sonra
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {wrongIds.length === 0
                    ? 'Harika! Tüm Kartlar Bilindi'
                    : 'Tekrar Sonraya Bırakıldı'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600">
                  {wrongIds.length === 0
                    ? 'Bu bölümdeki tüm hap bilgiler sağa kaydırılarak tamamlandı.'
                    : `${wrongIds.length} kart tekrar listesinde kaldı. İstediğinde baştan veya kaldığın hatalardan devam edebilirsin.`}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {wrongIds.length > 0 && (
                  <button
                    type="button"
                    onClick={handleRepeatWrong}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-700 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Hataları Şimdi Tekrar Et ({wrongIds.length})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => resetAll(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                  Desteyi Baştan Başlat
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
