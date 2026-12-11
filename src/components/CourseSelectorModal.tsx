import React, { useEffect, useMemo, useState } from 'react';
import { withSheetPresence } from './shell/Presence';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { AppModeChoice, CourseChoice } from '../types/bm101';
import { SehaFooter } from './SiteFooterAndScrollTop';
import { WEEKS } from '../data/bm103Data';
import { BM101_WEEKS } from '../data/bm101Weeks';
import { MAT101_MODULES } from '../data/mat101Modules';
import { FIZ103_MODULES } from '../data/fiz103Modules';
import { readCourseCompletion } from '../utils/weeklyProgress';
import { CourseDeck, DeckViewIcon, ListViewIcon } from './shell/CourseDeck';

/* ──────────────────────────────────────────────────────────────────────────
   Home · "Basılı Rehber"
   The table of contents of the study guide: one row per course, its scope,
   its progress, and the separate schedule designer below.
   ────────────────────────────────────────────────────────────────────────── */

interface CourseSelectorModalProps {
  open: boolean;
  currentCourse: AppModeChoice | null;
  onSelectCourse: (course: AppModeChoice) => void;
  onClose?: () => void;
}

interface CourseEntry {
  id: CourseChoice;
  code: string;
  title: string;
  people: string;
  scope: string;
  unitLabel: string;
  unitIds: string[];
  points: string[];
}

const COURSES: CourseEntry[] = [
  {
    id: 'bm103',
    code: 'BM103',
    title: 'Bilgisayar Mühendisliğinin Temelleri',
    people: 'Doç. Dr. Feyza YILDIRIM OKAY',
    scope: '9 haftalık müfredat',
    unitLabel: 'hafta',
    unitIds: WEEKS.map((w) => w.id),
    points: [
      'Donanım, Boole & Lojik, Algoritmalar, İS, Mikroişlemciler, Ağlar, Sayı Sistemleri',
      'D/Y + Test + Klasik formatında 3 özel vize senaryosu',
      'Taban dönüşümü, lojik kapı, ağ ve CPU laboratuvarları',
    ],
  },
  {
    id: 'bm101',
    code: 'BM101',
    title: 'Bilgisayar Programlama I (C Dili)',
    people: 'Teorik: Dr. Hüseyin TEMUÇİN · Lab: Arş. Gör. Kevser Özdem KARACA',
    scope: '10 ders + 7 lab PDF',
    unitLabel: 'hafta',
    unitIds: BM101_WEEKS.map((w) => w.id),
    points: [
      'Slayt görselleriyle yan yana açıklama: diziler, sıralama, arama, işaretçiler',
      'Call stack, bellek, pointer ve malloc/free simülatörleri',
      '130 videoluk C programlama dersleri ve 3 soruluk vize merkezi',
    ],
  },
  {
    id: 'mat101',
    code: 'MAT101',
    title: 'Matematik I (Calculus)',
    people: 'Lecture Notes (Chapter 0–6) ve 2022–2026 çıkmış vizeler',
    scope: '210 sayfa not + 8 vize',
    unitLabel: 'modül',
    unitIds: MAT101_MODULES.map((m) => m.id),
    points: [
      'Vize kapsamı: yüksek mertebeden türevlere kadar (s. 1–118)',
      '8 geçmiş vize, 132 soru: önce şık, sonra adım adım çözüm',
      'Bölüm takibi, interaktif lablar ve A4 özetler',
    ],
  },
  {
    id: 'fiz103',
    code: 'FIZ103',
    title: 'Fizik I (Physics I · TR / EN)',
    people: 'Serway vize konuları (Ch. 1–7)',
    scope: 'Serway Ch. 1–7 + çıkmışlar',
    unitLabel: 'bölüm',
    unitIds: FIZ103_MODULES.map((m) => m.id),
    points: [
      'Ölçme ve vektörler, 1D/2D hareket, Newton yasaları, iş ve enerji',
      '2022–2025 çıkmış vizeler (TR/EN) ve çözümlü sorular',
      'Kuvvet, eğik düzlem, atış ve yay simülasyonları',
    ],
  },
];

const CourseSelectorModalInner: React.FC<CourseSelectorModalProps> = ({
  open,
  currentCourse,
  onSelectCourse,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const [view, setView] = useState<'deck' | 'list'>('deck');

  const progress = useMemo(() => {
    if (!open) return {} as Record<CourseChoice, number>;
    return Object.fromEntries(
      COURSES.map((c) => [c.id, readCourseCompletion(c.id, c.unitIds)])
    ) as Record<CourseChoice, number>;
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-paper text-ink"
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-title"
    >
      {/* Top bar */}
      <div className="sticky top-0 z-10 border-b border-ink bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6">
          <span className="font-display text-[26px] leading-none">
            Sınav <span className="italic">Yoldaşım</span>
          </span>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        {/* Masthead */}
        <header className="border-b border-ink pb-10 pt-10 sm:pt-16">
          <div>
            <h1 id="home-title" className="font-display max-w-[14ch] text-[52px] leading-[0.95] sm:text-[84px] lg:text-[104px]">
              Her modülde bir adım, <span className="italic">her adımda</span>{' '}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">yoldaşın.</span>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-[0.08em] z-0 h-[0.32em] rounded-sm bg-mint" />
              </span>
            </h1>
          </div>
        </header>

        {/* Table of contents */}
        <section aria-labelledby="courses-title" className="pt-8">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <h2 id="courses-title" className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted [font-family:var(--font-sans)]">
              Dersler
            </h2>
            <div className="flex items-center gap-1 sm:hidden" role="group" aria-label="Ders görünümü">
              {([
                { id: 'deck', label: 'Kart destesi', Icon: DeckViewIcon },
                { id: 'list', label: 'Liste', Icon: ListViewIcon },
              ] as const).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  aria-pressed={view === id}
                  aria-label={label}
                  title={label}
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                    view === id ? 'text-ink ring-1 ring-ink' : 'text-ink/35 hover:text-ink'
                  }`}
                >
                  <Icon className="h-[22px] w-[22px]" />
                </button>
              ))}
            </div>
            <span className="col-start-3 justify-self-end font-mono text-[12px] text-muted">04</span>
          </div>

          {view === 'deck' && (
            <div key="deck" className="sy-view-in mt-5 sm:hidden">
              <CourseDeck
                courses={COURSES.map((c) => ({
                  id: c.id,
                  code: c.code,
                  title: c.title,
                  people: c.people,
                  scope: c.scope,
                  points: c.points,
                  progress: progress[c.id] ?? 0,
                  unitCount: c.unitIds.length,
                  unitLabel: c.unitLabel,
                }))}
                currentId={currentCourse && currentCourse !== 'scheduler' ? currentCourse : null}
                onSelect={(id) => onSelectCourse(id as CourseChoice)}
              />
            </div>
          )}

          <ol key={`list-${view}`} className={`sy-view-in mt-3 border-t border-ink ${view === 'deck' ? 'hidden sm:block' : ''}`}>
            {COURSES.map((c, idx) => {
              const pct = progress[c.id] ?? 0;
              const isCurrent = currentCourse === c.id;
              return (
                <li key={c.id} className="border-b border-ink">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(c.id)}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-3 py-6 text-left transition-colors hover:bg-mint-50 sm:gap-x-8 sm:px-3 lg:grid-cols-[72px_minmax(0,1.1fr)_minmax(0,1fr)_120px_48px] lg:items-center"
                  >
                    <span className="font-mono pt-2 text-[13px] text-muted lg:pt-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[12px] text-paper">{c.code}</span>
                        <span className="text-[13px] text-muted">{c.scope}</span>
                        {isCurrent && (
                          <span className="rounded-full bg-mint px-2.5 py-0.5 text-[12px] font-medium text-ink">açık ders</span>
                        )}
                      </span>
                      <span className="font-display mt-3 block text-[32px] leading-[1.02] text-ink sm:text-[40px]">{c.title}</span>
                      <span className="mt-2 block text-[14px] text-ink/65">{c.people}</span>
                    </span>

                    <ArrowRight className="col-start-3 row-start-1 mt-2 h-6 w-6 text-ink transition-transform group-hover:translate-x-1 lg:hidden" />

                    <ul className="col-span-3 col-start-1 space-y-1.5 text-[14px] leading-snug text-ink/75 sm:col-start-2 sm:col-span-2 lg:col-span-1 lg:col-start-auto">
                      {c.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <span className="col-span-3 col-start-1 flex items-center gap-3 sm:col-start-2 sm:col-span-2 lg:col-span-1 lg:col-start-auto lg:block">
                      <span className="font-display text-[34px] leading-none text-ink">%{pct}</span>
                      <span className="mt-1 block h-1.5 w-full max-w-[160px] overflow-hidden rounded-full bg-line lg:mt-2">
                        <span className="block h-full rounded-full bg-ink" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="mt-1 block text-[12px] text-muted">
                        {c.unitIds.length} {c.unitLabel}
                      </span>
                    </span>

                    <span className="hidden h-12 w-12 items-center justify-center rounded-full border border-ink transition-colors group-hover:bg-ink group-hover:text-mint lg:flex">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Schedule designer */}
        <section className="py-10">
          <button
            type="button"
            onClick={() => onSelectCourse('scheduler')}
            className="group grid w-full gap-6 rounded-[28px] bg-ink p-6 text-left text-paper transition-transform hover:-translate-y-0.5 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
          >
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2 text-[13px] text-paper/70">
                <CalendarDays className="h-4 w-4 text-mint" />
                Ayrı planlama aracı · Gazi CENG · 2026–2027 Güz
              </span>
              <span className="font-display mt-4 block max-w-[20ch] text-[38px] leading-[1.02] sm:text-[52px]">
                Kendi ders programını <span className="italic text-mint">çakışmasız</span> tasarla.
              </span>
              <span className="mt-4 block max-w-[64ch] text-[15px] leading-relaxed text-paper/70">
                Hoca, boş gün, öğle molası ve sabah saati filtreleri · Manuel şube çakışma çözücü · Resmî 2026–2027 vize takvimi, AKTS ve OBS kayıt rehberi
              </span>
            </span>
            <span className="inline-flex min-h-[52px] items-center justify-center gap-2 self-start rounded-full bg-mint px-6 text-[15px] font-semibold text-ink lg:self-center">
              Program tasarlayıcıyı aç
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        </section>
      </div>

      <footer className="border-t border-ink">
        <SehaFooter variant="light" />
      </footer>
    </div>
  );
};

export const CourseSelectorModal = withSheetPresence(CourseSelectorModalInner, (p) => Boolean(p.open), 'page');
