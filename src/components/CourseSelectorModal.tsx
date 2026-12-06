import React, { useEffect, useRef, useState } from 'react';
import {
  Cpu,
  Code2,
  ArrowRight,
  Layers,
  Terminal,
  Sigma,
  Award,
  Atom,
} from 'lucide-react';
import { Calendar, Layers as LayersIcon } from 'lucide-react';
import { AppModeChoice, CourseChoice } from '../types/bm101';
import { SehaFooter } from './SiteFooterAndScrollTop';
import {
  GAZI_LOGO_FILE,
  GAZI_LOGO_URL,
  handleR2ImageError,
} from '../utils/pdfLoader';

interface CourseSelectorModalProps {
  open: boolean;
  currentCourse: AppModeChoice | null;
  onSelectCourse: (course: AppModeChoice) => void;
  onClose?: () => void;
}

interface CourseCardConfig {
  id: CourseChoice;
  code: string;
  badgeMeta: string;
  title: string;
  subtitle: string;
  bullets: string[];
  cta: string;
  icon: 'cpu' | 'code' | 'sigma' | 'atom';
  bulletIcon: 'layers' | 'terminal' | 'award';
  theme: {
    activeCard: string;
    idleCard: string;
    badge: string;
    titleHover: string;
    bulletIcon: string;
    ctaColor: string;
  };
}

const DEFAULT_ORDER: CourseChoice[] = ['bm103', 'bm101', 'mat101', 'fiz103'];

const COURSE_CARDS: Record<CourseChoice, CourseCardConfig> = {
  bm103: {
    id: 'bm103',
    code: 'BM103',
    badgeMeta: '9 Haftalık Müfredat',
    title: 'Bilgisayar Mühendisliğinin Temelleri',
    subtitle: 'Doç. Dr. Feyza YILDIRIM OKAY',
    bullets: [
      'Donanım, Boole & Lojik, Algoritmalar, İS, Mikroişlemciler, Bilgisayar Ağları, Sayı Sistemleri',
      'D/Y + Test + Klasik formatında 3 özel Vize Senaryosu',
      'İnteraktif taban dönüşümü, lojik kapı, ağ & CPU laboratuvarları',
    ],
    cta: 'BM103 ile Devam Et',
    icon: 'cpu',
    bulletIcon: 'layers',
    theme: {
      activeCard: 'border-[#F2765E] bg-[#FFFDF9] ring-2 ring-[#F2765E]/35',
      idleCard: 'border-[#F2765E]/60 bg-[#FFFDF9] hover:border-[#F2765E] hover:bg-white',
      badge: 'border-[#F2765E]/45 bg-[#F2765E]/15 text-[#B94630]',
      titleHover: 'group-hover:text-[#B94630]',
      bulletIcon: 'text-[#F2765E]',
      ctaColor: 'text-[#B94630] group-hover:text-[#F2765E]',
    },
  },
  bm101: {
    id: 'bm101',
    code: 'BM101',
    badgeMeta: '10 Ders + 7 Lab PDF (17 Kaynak)',
    title: 'Bilgisayar Programlama I (C Dili)',
    subtitle: 'Teorik: Dr. Hüseyin TEMUÇİN · Lab: Arş. Gör. Kevser Özdem KARACA',
    bullets: [
      'Slayt görselleriyle birebir yan yana açıklama (Diziler, Sıralama, Arama & İşaretçiler/Pointers dahil)',
      'Adım adım Call Stack, Bellek, Pointers & Dinamik Bellek (malloc/free) simülatörleri',
      '130 Videoluk C Programlama Video Dersleri, çözümlü örnekler & 3 soruluk Vize Merkezi',
    ],
    cta: 'BM101 ile Devam Et',
    icon: 'code',
    bulletIcon: 'terminal',
    theme: {
      activeCard: 'border-[#315B8C] bg-[#FFFDF9] ring-2 ring-[#315B8C]/35',
      idleCard: 'border-[#315B8C]/55 bg-[#FFFDF9] hover:border-[#315B8C] hover:bg-white',
      badge: 'border-[#315B8C]/40 bg-[#315B8C]/12 text-[#315B8C]',
      titleHover: 'group-hover:text-[#315B8C]',
      bulletIcon: 'text-[#315B8C]',
      ctaColor: 'text-[#315B8C]',
    },
  },
  mat101: {
    id: 'mat101',
    code: 'MAT101',
    badgeMeta: 'Lecture Notes (210 s.) + 8 Vize',
    title: 'Matematik I (Calculus)',
    subtitle: 'Lecture Notes (Chapter 0–6) & 2022–2026 Çıkmış Vize Çözümleri',
    bullets: [
      'Vize kapsamı: Yüksek Mertebeden Türevlere kadar (s. 1–118) + Sonrası (Final)',
      '8 Geçmiş Vize (132 Soru): Önce şıkkı işaretle, sonra adım adım çözümü & el yazısı key gör',
      'Bölüm tamamlama takibi, ilerleme çubuğu, interaktif lablar ve A4 özetler',
    ],
    cta: 'MAT101 ile Devam Et',
    icon: 'sigma',
    bulletIcon: 'award',
    theme: {
      activeCard: 'border-[#2E6F52] bg-[#FFFDF9] ring-2 ring-[#2E6F52]/35',
      idleCard: 'border-[#2E6F52]/55 bg-[#FFFDF9] hover:border-[#2E6F52] hover:bg-white',
      badge: 'border-[#2E6F52]/40 bg-[#2E6F52]/12 text-[#235740]',
      titleHover: 'group-hover:text-[#235740]',
      bulletIcon: 'text-[#2E6F52]',
      ctaColor: 'text-[#235740] group-hover:text-[#2E6F52]',
    },
  },
  fiz103: {
    id: 'fiz103',
    code: 'FIZ103',
    badgeMeta: 'Serway Ch. 1–7 + Çıkmışlar',
    title: 'Fizik I (Physics I · TR / EN)',
    subtitle: 'Serway Vize Konuları (Ch. 1–7), İnteraktif Lablar & Hilal Küçük',
    bullets: [
      'Ölçme & Vektörler, 1D/2D Hareket, Newton Yasaları, Dairesel Hareket, İş & Potansiyel Enerji',
      '2022–2025 Çıkmış Vizeler (TR/EN çift dil) + Başkent & Klasik Çözümlü Sorular',
      'Canlı kuvvet/eğik düzlem/atış/yay simülasyonları, Hap Kartlar, A4 özetler & 2 YouTube listesi',
    ],
    cta: 'FIZ103 ile Devam Et',
    icon: 'atom',
    bulletIcon: 'award',
    theme: {
      activeCard: 'border-[#B45309] bg-[#FFFDF9] ring-2 ring-[#B45309]/35',
      idleCard: 'border-[#B45309]/55 bg-[#FFFDF9] hover:border-[#B45309] hover:bg-white',
      badge: 'border-[#B45309]/40 bg-[#B45309]/12 text-[#92400E]',
      titleHover: 'group-hover:text-[#92400E]',
      bulletIcon: 'text-[#B45309]',
      ctaColor: 'text-[#92400E] group-hover:text-[#B45309]',
    },
  },
};

const renderBadgeIcon = (icon: CourseCardConfig['icon']) => {
  if (icon === 'cpu') return <Cpu className="h-4 w-4" />;
  if (icon === 'code') return <Code2 className="h-4 w-4" />;
  if (icon === 'atom') return <Atom className="h-4 w-4" />;
  return <Sigma className="h-4 w-4" />;
};

const renderBulletIcon = (icon: CourseCardConfig['bulletIcon'], colorClass: string) => {
  if (icon === 'layers') return <Layers className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
  if (icon === 'terminal') return <Terminal className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
  return <Award className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
};

const buildInitialOrder = (currentCourse: AppModeChoice | null): CourseChoice[] => {
  if (!currentCourse || currentCourse === 'scheduler') return DEFAULT_ORDER;
  return [currentCourse, ...DEFAULT_ORDER.filter((id) => id !== currentCourse)];
};

export const CourseSelectorModal: React.FC<CourseSelectorModalProps> = ({
  open,
  currentCourse,
  onSelectCourse,
}) => {
  const [deckOrder, setDeckOrder] = useState<CourseChoice[]>(() => buildInitialOrder(currentCourse));
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [peelingCard, setPeelingCard] = useState<{
    id: CourseChoice;
    direction: 'left' | 'right';
  } | null>(null);

  const flipTimerRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const gestureRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    startTime: number;
    lockedAxis: 'x' | 'y' | null;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    startTime: 0,
    lockedAxis: null,
  });

  useEffect(() => {
    if (!open) return;

    setDeckOrder(buildInitialOrder(currentCourse));
    setDragX(0);
    setIsDragging(false);
    setPeelingCard(null);

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
        flipTimerRef.current = null;
      }
    };
  }, [open, currentCourse]);

  if (!open) return null;

  const triggerFlip = (direction: 'left' | 'right') => {
    if (peelingCard) return;
    const frontId = deckOrder[0];
    setIsDragging(false);
    setDragX(0);
    setPeelingCard({ id: frontId, direction });

    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
    }

    flipTimerRef.current = window.setTimeout(() => {
      setDeckOrder((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
      setPeelingCard(null);
      flipTimerRef.current = null;
    }, 195);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (peelingCard) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    didDragRef.current = false;
    gestureRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      lockedAxis: null,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const g = gestureRef.current;
    if (!g.active || g.pointerId !== e.pointerId) return;

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;

    if (g.lockedAxis === null) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        g.lockedAxis = 'y';
        g.active = false;
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) >= Math.abs(dy) * 0.9) {
        g.lockedAxis = 'x';
        didDragRef.current = true;
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
      }
    }

    if (g.lockedAxis === 'x') {
      setDragX(dx);
    }
  };

  const finishPointerGesture = (e: React.PointerEvent<HTMLButtonElement>) => {
    const g = gestureRef.current;
    if (!g.active || g.pointerId !== e.pointerId) return;

    const dx = e.clientX - g.startX;
    const elapsed = Math.max(1, performance.now() - g.startTime);
    const velocity = dx / elapsed;
    const wasHorizontal = g.lockedAxis === 'x';

    g.active = false;
    g.lockedAxis = null;

    if (wasHorizontal) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }

      const shouldFlip = Math.abs(dx) > 52 || (Math.abs(dx) > 24 && Math.abs(velocity) > 0.35);
      if (shouldFlip) {
        triggerFlip(dx >= 0 ? 'right' : 'left');
      } else {
        setIsDragging(false);
        setDragX(0);
      }
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    } else {
      setIsDragging(false);
      setDragX(0);
    }
  };

  const renderCardBody = (course: CourseCardConfig) => (
    <>
      <div>
        <div className="entry-card-badge-row mb-3.5 flex items-center justify-between gap-2 md:mb-4">
          <span
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-extrabold ${course.theme.badge}`}
          >
            {renderBadgeIcon(course.icon)}
            {course.code}
          </span>
          <span className="text-right text-xs font-semibold text-[#413333]/75">
            {course.badgeMeta}
          </span>
        </div>

        <h2
          className={`entry-card-title text-lg font-extrabold leading-snug text-[#413333] ${course.theme.titleHover}`}
        >
          {course.title}
        </h2>
        <p className="mt-1 text-xs font-medium text-[#413333]/75">{course.subtitle}</p>

        <ul className="entry-card-bullets mt-3.5 space-y-2 text-[12.5px] leading-relaxed text-[#413333]/90 md:mt-4 md:text-xs">
          {course.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2">
              {renderBulletIcon(course.bulletIcon, course.theme.bulletIcon)}
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`entry-card-cta mt-5 flex items-center justify-between border-t border-[#413333]/15 pt-3.5 text-sm font-bold md:mt-6 md:pt-4 ${course.theme.ctaColor}`}
      >
        <span>{course.cta}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </>
  );

  const dragProgress = Math.min(1, Math.abs(dragX) / 145);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F5EBDD] p-0 md:overflow-y-auto md:bg-[#413333]/80 md:p-6 md:backdrop-blur-3xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-selector-title"
    >
      <div className="entry-modal-shell flex h-[100dvh] w-full flex-col md:my-auto md:h-auto md:max-w-[1340px]">
        <div className="flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5EBDD] text-[#413333] md:h-auto md:overflow-visible md:rounded-2xl md:border md:border-[#413333]/25 md:shadow-2xl">
          {/* Top Accent Header — Centered Editorial Lockup */}
          <div className="entry-header relative z-20 shrink-0 border-b-2 border-[#F2765E]/75 bg-[#413333] px-4 py-4 md:rounded-t-2xl md:px-8 md:py-6">
            <h1
              id="course-selector-title"
              className="entry-slogan mx-auto flex items-start justify-center gap-[0.38em] text-center text-[clamp(22px,6.1vw,29px)] uppercase text-[#F5EBDD] sm:text-[34px] md:text-[38px]"
            >
              <span className="sr-only">HER MODÜLDE BİR ADIM, HER ADIMDA YOLDAŞIN</span>
              <span
                aria-hidden="true"
                className="font-headline-condensed inline-block shrink-0 text-[2.40em] font-extrabold leading-[0.742] tracking-[0.01em] text-[#F2765E]"
              >
                HER
              </span>
              <span
                aria-hidden="true"
                className="my-[0.18em] w-[3px] shrink-0 self-stretch rounded-full bg-[#F2765E]/65"
              />
              <span
                aria-hidden="true"
                className="font-headline-condensed flex min-w-0 flex-col items-start gap-[0.04em] text-left text-[1em] font-bold leading-[0.94] tracking-[0.03em] [word-spacing:0.06em]"
              >
                <span>MODÜLDE BİR ADIM,</span>
                <span>
                  ADIMDA{' '}
                  <span className="underline decoration-[#EF4444] decoration-[3px] underline-offset-[5px]">
                    YOLDAŞIN
                  </span>
                </span>
              </span>
            </h1>
          </div>

          {/* Mobile Only: Bounded Scroll-Safe Middle Deck Pane */}
          <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto md:hidden">
            <div className="my-auto flex w-full flex-col overflow-x-clip px-4 py-2">
              <p className="entry-swipe-hint mb-3 text-center text-sm font-bold tracking-wide text-[#413333]/85">
                Seçmek için kaydır
              </p>

              <div className="entry-stack-pad relative px-0.5 pt-0.5 pb-7">
                <div className="grid">
                {DEFAULT_ORDER.map((courseId) => {
                  const course = COURSE_CARDS[courseId];
                  const stackPos = deckOrder.indexOf(courseId);
                  const isFront = stackPos === 0;
                  const isPeeling = peelingCard?.id === courseId;
                  const isSelected = currentCourse === courseId;

                  let zIndex = 10;
                  let transform = 'translate3d(0px, 24px, 0) scale(0.91)';
                  let opacity = 1;
                  let boxShadow = '0 10px 24px -10px rgba(65, 51, 51, 0.22)';

                  if (isPeeling && peelingCard) {
                    const dirSign = peelingCard.direction === 'right' ? 1 : -1;
                    zIndex = 35;
                    transform = `translate3d(${dirSign * 108}%, -12px, 0) rotate(${dirSign * 10}deg) scale(0.92)`;
                    opacity = 0.85;
                    boxShadow = '0 24px 40px -12px rgba(65, 51, 51, 0.34)';
                  } else if (isFront) {
                    zIndex = 30;
                    opacity = 1;
                    if (isDragging || dragX !== 0) {
                      transform = `translate3d(${dragX}px, ${-Math.abs(dragX) * 0.04}px, 0) rotate(${dragX * 0.045}deg)`;
                    } else {
                      transform = 'translate3d(0px, 0px, 0) rotate(0deg) scale(1)';
                    }
                    boxShadow = '0 22px 38px -12px rgba(65, 51, 51, 0.26)';
                  } else if (stackPos === 1) {
                    const lift = peelingCard ? 1 : dragProgress * 0.55;
                    const yOffset = 12 * (1 - lift);
                    const scale = 0.955 + 0.045 * lift;
                    zIndex = 20;
                    transform = `translate3d(0px, ${yOffset}px, 0) scale(${scale})`;
                    opacity = 1;
                    boxShadow = '0 14px 28px -12px rgba(65, 51, 51, 0.22)';
                  } else if (stackPos === 2) {
                    const lift = peelingCard ? 0.5 : dragProgress * 0.25;
                    const yOffset = 24 - 12 * lift;
                    const scale = 0.91 + 0.045 * lift;
                    zIndex = 10;
                    transform = `translate3d(0px, ${yOffset}px, 0) scale(${scale})`;
                    opacity = 1;
                  } else {
                    const lift = peelingCard ? 0.5 : 0;
                    zIndex = 5;
                    transform = `translate3d(0px, ${24 - 4 * lift}px, 0) scale(${0.88 + 0.03 * lift})`;
                    opacity = peelingCard ? 0.85 : 0;
                  }

                  return (
                    <button
                      key={courseId}
                      type="button"
                      tabIndex={isFront ? 0 : -1}
                      aria-hidden={!isFront}
                      onPointerDown={isFront ? handlePointerDown : undefined}
                      onPointerMove={isFront ? handlePointerMove : undefined}
                      onPointerUp={isFront ? finishPointerGesture : undefined}
                      onPointerCancel={isFront ? finishPointerGesture : undefined}
                      onClick={() => {
                        if (!isFront || peelingCard) return;
                        if (didDragRef.current) return;
                        onSelectCourse(course.id);
                      }}
                      style={{
                        zIndex,
                        transform,
                        opacity,
                        boxShadow,
                        touchAction: isFront ? 'pan-y' : 'none',
                        transition:
                          isFront && isDragging
                            ? 'none'
                            : 'transform 310ms cubic-bezier(0.22, 1, 0.36, 1), opacity 230ms ease',
                      }}
                      className={`entry-stack-card group col-start-1 row-start-1 flex h-full min-h-[365px] w-full flex-col justify-between rounded-2xl border-2 p-5 text-left select-none will-change-transform ${
                        isSelected ? course.theme.activeCard : course.theme.idleCard
                      } ${!isFront ? 'pointer-events-none' : 'cursor-pointer'}`}
                    >
                      {renderCardBody(course)}
                    </button>
                  );
                })}
                </div>
              </div>
              <div className="mt-2 pb-4 md:hidden">
                <button
                  type="button"
                  onClick={() => onSelectCourse('scheduler')}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left backdrop-blur-md transition-colors ${
                    currentCourse === 'scheduler'
                      ? 'border-zinc-700 bg-zinc-900/90 text-zinc-100 ring-2 ring-[#C86414]/60'
                      : 'border-zinc-900/20 bg-zinc-100/80 text-zinc-900 hover:border-zinc-700 hover:bg-white/95'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={GAZI_LOGO_URL}
                      alt="Gazi Logo"
                      referrerPolicy="no-referrer"
                      onError={(e) => handleR2ImageError(e.currentTarget, GAZI_LOGO_FILE)}
                      className="h-9 w-9 shrink-0 rounded-full bg-white object-contain p-0.5"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold tracking-tight">
                        Kendi Ders Programını Tasarla
                      </div>
                      <div className="truncate text-[11px] opacity-75">
                        Gazi CENG · Sıfır Çakışma · Ara Sınav &amp; AKTS
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#D97706]" />
                </button>
              </div>
            </div>
          </div>

          {/* Desktop / Tablet / Wide Landscape: 2-Col Tablet -> 4-Col Desktop Grid + Dedicated Planner Studio Row */}
          <div className="entry-desktop-grid hidden min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto p-6 md:flex sm:p-7">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {DEFAULT_ORDER.map((courseId) => {
                const course = COURSE_CARDS[courseId];
                const isSelected = currentCourse === courseId;
                return (
                  <button
                    key={courseId}
                    type="button"
                    onClick={() => onSelectCourse(course.id)}
                    className={`entry-stack-card group flex flex-col justify-between rounded-2xl border-2 p-4.5 text-left shadow-sm transition-all ${
                      isSelected ? course.theme.activeCard : course.theme.idleCard
                    }`}
                  >
                    {renderCardBody(course)}
                  </button>
                );
              })}
            </div>

            {/* Separate Academic Planning Tool Strip */}
            <div className="border-t border-[#413333]/15 pt-4">
              <button
                type="button"
                onClick={() => onSelectCourse('scheduler')}
                className={`group flex w-full flex-col justify-between gap-4 rounded-2xl border-2 px-5 py-4 text-left backdrop-blur-md transition-all sm:flex-row sm:items-center ${
                  currentCourse === 'scheduler'
                    ? 'border-zinc-700 bg-zinc-900/95 text-zinc-100 ring-2 ring-[#C86414]/55'
                    : 'border-zinc-900/18 bg-zinc-100/85 text-zinc-900 hover:border-zinc-700 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={GAZI_LOGO_URL}
                    alt="Gazi Üniversitesi Logosu"
                    referrerPolicy="no-referrer"
                    onError={(e) => handleR2ImageError(e.currentTarget, GAZI_LOGO_FILE)}
                    className="h-12 w-12 shrink-0 rounded-full border border-zinc-900/15 bg-white object-contain p-1"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${
                          currentCourse === 'scheduler'
                            ? 'bg-amber-400 text-zinc-950'
                            : 'bg-zinc-900 text-zinc-100'
                        }`}
                      >
                        <Calendar className="h-3 w-3" />
                        Ayrı Planlama Aracı · Gazi CENG
                      </span>
                      <span className="font-mono text-xs font-bold opacity-70">
                        2026–2027 Güz
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-extrabold tracking-tight">
                      Kendi Ders Programını Tasarla (Sıfır Çakışmalı Program &amp; Şube Optimizasyonu)
                    </h3>
                    <p className="mt-0.5 text-xs opacity-80">
                      Hoca, boş gün, öğle molası ve sabah saati filtreleri · Manuel şube çakışma çözücü · Resmî 2026–2027 Vize Takvimi, AKTS ve OBS kayıt rehberi
                    </p>
                  </div>
                </div>

                <div
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-colors ${
                    currentCourse === 'scheduler'
                      ? 'bg-[#B45309] text-white'
                      : 'bg-gradient-to-b from-[#C85E08] to-[#984204] text-[#FFF8F0] shadow-sm group-hover:from-[#D46A12] group-hover:to-[#A84A06]'
                  }`}
                >
                  <LayersIcon className="h-3.5 w-3.5" />
                  <span>Program Tasarlayıcıyı Aç</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            </div>
          </div>

          <div className="entry-footer relative z-20 shrink-0 border-t-2 border-[#315B8C]/45 bg-[#413333] px-4 py-2.5 text-center text-xs text-[#F5EBDD]/90 md:rounded-b-2xl md:px-6 md:py-3.5">
            <div className="entry-footer-note hidden md:block">
              İstediğiniz zaman sol menüden &ldquo;Ders Değiştir&rdquo; butonunu kullanarak dersler ve Ders Programı Tasarla aracı arasında geçiş yapabilirsiniz.
            </div>
            <SehaFooter variant="espresso" compact />
          </div>
        </div>
      </div>
    </div>
  );
};
