import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

/* ──────────────────────────────────────────────────────────────────────────
   Course deck · the swipeable card stack for phones.
   Swipe the front card left or right to send it to the back; tap it to open.
   ────────────────────────────────────────────────────────────────────────── */

export interface DeckCourse {
  id: string;
  code: string;
  title: string;
  people: string;
  scope: string;
  points: string[];
  progress: number;
  unitCount: number;
  unitLabel: string;
}

interface CourseDeckProps {
  courses: DeckCourse[];
  currentId: string | null;
  onSelect: (id: string) => void;
}

const buildOrder = (courses: DeckCourse[], currentId: string | null) => {
  const ids = courses.map((c) => c.id);
  if (!currentId || !ids.includes(currentId)) return ids;
  return [currentId, ...ids.filter((id) => id !== currentId)];
};

export const CourseDeck: React.FC<CourseDeckProps> = ({ courses, currentId, onSelect }) => {
  const [order, setOrder] = useState<string[]>(() => buildOrder(courses, currentId));
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [peeling, setPeeling] = useState<{ id: string; dir: 1 | -1 } | null>(null);
  const flipTimer = useRef<number | null>(null);
  const didDrag = useRef(false);
  const gesture = useRef({ active: false, id: -1, x: 0, y: 0, t: 0, axis: null as 'x' | 'y' | null });

  useEffect(() => () => {
    if (flipTimer.current) window.clearTimeout(flipTimer.current);
  }, []);

  const byId = (id: string) => courses.find((c) => c.id === id)!;

  const flip = (dir: 1 | -1) => {
    if (peeling) return;
    const front = order[0];
    setDragging(false);
    setDragX(0);
    setPeeling({ id: front, dir });
    if (flipTimer.current) window.clearTimeout(flipTimer.current);
    flipTimer.current = window.setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setPeeling(null);
    }, 220);
  };

  const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (peeling || (e.pointerType === 'mouse' && e.button !== 0)) return;
    didDrag.current = false;
    gesture.current = { active: true, id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), axis: null };
  };

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const g = gesture.current;
    if (!g.active || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (g.axis === null) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        g.axis = 'y';
        g.active = false;
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) >= Math.abs(dy) * 0.9) {
        g.axis = 'x';
        didDrag.current = true;
        setDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* pointer capture unavailable */
        }
      }
    }
    if (g.axis === 'x') setDragX(dx);
  };

  const onUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const g = gesture.current;
    if (!g.active || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    const velocity = dx / Math.max(1, performance.now() - g.t);
    const horizontal = g.axis === 'x';
    g.active = false;
    g.axis = null;
    if (horizontal) {
      const go = Math.abs(dx) > 52 || (Math.abs(dx) > 24 && Math.abs(velocity) > 0.35);
      if (go) flip(dx >= 0 ? 1 : -1);
      else {
        setDragging(false);
        setDragX(0);
      }
      window.setTimeout(() => (didDrag.current = false), 60);
    } else {
      setDragging(false);
      setDragX(0);
    }
  };

  const progress = Math.min(1, Math.abs(dragX) / 145);
  const frontId = order[0];

  return (
    <div className="pb-2">
      <div className="relative grid px-1 pb-8 pt-1" data-no-drawer-swipe="true">
        {courses.map((course) => {
          const pos = order.indexOf(course.id);
          const isFront = pos === 0;
          const isPeeling = peeling?.id === course.id;

          let z = 10;
          let transform = 'translate3d(0, 28px, 0) scale(0.9)';
          let opacity = 1;

          if (isPeeling && peeling) {
            z = 40;
            transform = `translate3d(${peeling.dir * 112}%, -10px, 0) rotate(${peeling.dir * 9}deg) scale(0.94)`;
            opacity = 0.8;
          } else if (isFront) {
            z = 30;
            transform =
              dragging || dragX !== 0
                ? `translate3d(${dragX}px, ${-Math.abs(dragX) * 0.04}px, 0) rotate(${dragX * 0.045}deg)`
                : 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
          } else if (pos === 1) {
            const lift = peeling ? 1 : progress * 0.55;
            z = 20;
            transform = `translate3d(0, ${14 * (1 - lift)}px, 0) scale(${0.95 + 0.05 * lift})`;
          } else if (pos === 2) {
            const lift = peeling ? 0.5 : progress * 0.25;
            z = 10;
            transform = `translate3d(0, ${28 - 14 * lift}px, 0) scale(${0.9 + 0.05 * lift})`;
          } else {
            z = 5;
            opacity = peeling ? 0.85 : 0;
            transform = 'translate3d(0, 28px, 0) scale(0.88)';
          }

          return (
            <button
              key={course.id}
              type="button"
              tabIndex={isFront ? 0 : -1}
              aria-hidden={!isFront}
              onPointerDown={isFront ? onDown : undefined}
              onPointerMove={isFront ? onMove : undefined}
              onPointerUp={isFront ? onUp : undefined}
              onPointerCancel={isFront ? onUp : undefined}
              onClick={() => {
                if (!isFront || peeling || didDrag.current) return;
                onSelect(course.id);
              }}
              style={{
                zIndex: z,
                transform,
                opacity,
                touchAction: isFront ? 'pan-y' : 'none',
                transition:
                  isFront && dragging ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease',
              }}
              className={`col-start-1 row-start-1 flex min-h-[420px] w-full select-none flex-col justify-between rounded-[24px] border border-ink bg-paper p-6 text-left will-change-transform ${
                isFront ? 'cursor-grab shadow-[0_24px_48px_-20px_rgba(18,18,18,0.35)] active:cursor-grabbing' : 'pointer-events-none'
              }`}
            >
              <span className="block">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[12px] text-paper">{course.code}</span>
                  <span className="text-[13px] text-muted">{course.scope}</span>
                  {currentId === course.id && (
                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-[12px] font-medium text-ink">açık ders</span>
                  )}
                </span>
                <span className="font-display mt-4 block text-[34px] leading-[1.02] text-ink">{course.title}</span>
                <span className="mt-2 block text-[14px] leading-snug text-ink/60">{course.people}</span>
                <span className="mt-5 block space-y-1.5 text-[14px] leading-snug text-ink/75">
                  {course.points.map((p) => (
                    <span key={p} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
                      <span>{p}</span>
                    </span>
                  ))}
                </span>
              </span>

              <span className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4">
                <span className="block">
                  <span className="font-display block text-[30px] leading-none text-ink">%{course.progress}</span>
                  <span className="mt-1 block text-[12px] text-muted">
                    {course.unitCount} {course.unitLabel}
                  </span>
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-mint">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Position dots + swipe hint */}
      <div className="flex items-center justify-center gap-3">
        <div className="flex gap-1.5" aria-hidden="true">
          {courses.map((c) => (
            <span
              key={c.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${c.id === frontId ? 'w-5 bg-ink' : 'w-1.5 bg-line'}`}
            />
          ))}
        </div>
        <span className="text-[12px] text-muted">Kaydır · seçmek için dokun</span>
      </div>
    </div>
  );
};

/* ── Line icons: deck and list views ───────────────────────────────────── */

export const DeckViewIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="8.5" width="12.5" height="12.5" rx="2.2" />
    <path d="M6 5.75h9.25a2 2 0 0 1 2 2V18" />
    <path d="M9 3h9a2 2 0 0 1 2 2v10.25" />
  </svg>
);

export const ListViewIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="8" rx="2.2" />
    <path d="M3.5 15.5h17" />
    <path d="M3.5 19.5h11" />
  </svg>
);
