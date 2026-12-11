import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Menu, X } from 'lucide-react';
import { useUnitProgress } from './useUnitProgress';

/* ──────────────────────────────────────────────────────────────────────────
   Study shell · "Basılı Rehber"
   One shared frame for every course:
     StudyTopBar  – wordmark, course switch, section links, primary action
     UnitRail     – the horizontal week/module strip (where you are, what's done)
     UnitHero     – the unit's title page
     StudyPath    – the numbered study steps beside the content
     UnitPager    – previous / next unit
   ────────────────────────────────────────────────────────────────────────── */

export interface ShellNavItem {
  id: string;
  label: string;
  active: boolean;
  onSelect: () => void;
}

interface StudyTopBarProps {
  courseCode: string;
  courseTitle: string;
  nav: ShellNavItem[];
  cta?: { label: string; onSelect: () => void };
  onHome: () => void;
  onSwitchCourse: () => void;
  /** Extra control shown before the CTA (e.g. a TR/EN toggle). */
  extra?: React.ReactNode;
  /** Shown inside the menu panel (e.g. topic search). */
  menuExtra?: React.ReactNode;
  /** Sections kept in the bar; every other section lives in the menu panel. */
  primaryIds?: string[];
}

export const StudyTopBar: React.FC<StudyTopBarProps> = ({
  courseCode,
  courseTitle,
  nav,
  cta,
  onHome,
  onSwitchCourse,
  extra,
  menuExtra,
  primaryIds = ['learn', 'videos', 'a4'],
}) => {
  const primaryNav = nav.filter((item) => primaryIds.includes(item.id));
  const [menuState, setMenuState] = useState<'closed' | 'open' | 'closing'>('closed');
  const menuOpen = menuState === 'open';
  const closeTimer = useRef<number | null>(null);

  const openMenu = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMenuState('open');
  };
  const closeMenu = () => {
    setMenuState((s) => (s === 'open' ? 'closing' : s));
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenuState('closed'), 260);
  };
  const setMenuOpen = (open: boolean) => (open ? openMenu() : closeMenu());

  useEffect(() => {
    if (menuState === 'closed') return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [menuState]);

  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }, []);

  return (
    <>
    <header className="no-print sticky top-0 z-40 border-b border-ink bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center gap-2 px-4 sm:gap-3 sm:px-6">
        <button
          type="button"
          onClick={onHome}
          className="font-display shrink-0 text-[22px] leading-none text-ink transition-opacity hover:opacity-70 sm:text-[26px]"
          aria-label="Sınav Yoldaşım ana sayfa"
        >
          Sınav <span className="italic">Yoldaşım</span>
        </button>

        <span className="hidden h-6 w-px bg-line sm:block" aria-hidden="true" />

        <button
          type="button"
          onClick={onSwitchCourse}
          className="group inline-flex min-h-[40px] min-w-0 shrink items-center gap-1.5 rounded-full border border-line px-3 text-left transition-colors hover:border-ink sm:gap-2"
          title="Ders değiştir"
        >
          <span className="font-mono text-[13px] font-medium text-ink">{courseCode}</span>
          <span className="hidden max-w-[220px] truncate text-[13px] text-muted 2xl:inline">{courseTitle}</span>
          <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-y-0.5" />
        </button>

        <nav className="ml-auto hidden items-center gap-0.5 lg:flex" aria-label="Ana bölümler">
          {primaryNav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onSelect}
              aria-current={item.active ? 'page' : undefined}
              className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors ${
                item.active ? 'bg-ink text-paper' : 'text-ink hover:bg-paper-2'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-3">
          {extra && <div className="hidden sm:block">{extra}</div>}
          {cta && (
            <button
              type="button"
              onClick={cta.onSelect}
              className="hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-mint px-4 text-[14px] font-semibold text-ink ring-1 ring-ink transition-transform hover:-translate-y-px active:translate-y-0 sm:inline-flex"
            >
              {cta.label}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full border text-ink transition-colors hover:border-ink ${
              menuOpen ? 'border-ink bg-ink text-paper' : 'border-line'
            }`}
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

    </header>

      {menuState !== 'closed' &&
        createPortal(
          <div className="no-print">
            <button
              type="button"
              aria-label="Menüyü kapat"
              tabIndex={-1}
              onClick={closeMenu}
              data-state={menuState}
              className="sy-backdrop fixed inset-x-0 bottom-0 top-16 z-[45] bg-ink/30 backdrop-blur-md"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${courseCode} menüsü`}
              data-state={menuState}
              className="sy-sheet fixed inset-x-0 top-16 z-[46] max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-b-[28px] bg-paper shadow-[0_30px_60px_-20px_rgba(18,18,18,0.35)]"
            >
              <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-6 sm:px-8">
                <nav className="lg:grid lg:grid-cols-2 lg:gap-x-12" aria-label="Ders bölümleri">
                  {nav.map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.onSelect();
                        closeMenu();
                      }}
                      style={{ ['--i' as string]: i + 1 }}
                      aria-current={item.active ? 'page' : undefined}
                      className="sy-row group flex w-full items-center justify-between gap-4 py-2.5 text-left"
                    >
                      <span
                        className={`font-strong text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] transition-colors sm:text-[36px] ${
                          item.active ? 'text-ink' : 'text-ink/45 group-hover:text-ink'
                        }`}
                      >
                        {item.label}
                      </span>
                      {item.active ? (
                        <span className="rounded-full bg-mint px-3 py-1 text-[12px] font-medium text-ink">buradasın</span>
                      ) : (
                        <ArrowRight className="h-5 w-5 shrink-0 text-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                      )}
                    </button>
                  ))}
                </nav>

                {extra && (
                  <div className="sy-row mt-5 flex items-center justify-between border-t border-line pt-5 sm:hidden" style={{ ['--i' as string]: nav.length + 1 }}>
                    <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Dil</span>
                    {extra}
                  </div>
                )}

                {menuExtra && (
                  <div className="sy-row mt-6 border-t border-line pt-6" style={{ ['--i' as string]: nav.length + 1 }}>
                    {menuExtra}
                  </div>
                )}

                <div className="sy-row mt-6 flex flex-wrap gap-3" style={{ ['--i' as string]: nav.length + 2 }}>
                  {cta && (
                    <button
                      type="button"
                      onClick={() => {
                        cta.onSelect();
                        closeMenu();
                      }}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-mint px-6 text-[15px] font-semibold text-ink ring-1 ring-ink"
                    >
                      {cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      onSwitchCourse();
                    }}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ink px-6 text-[15px] font-medium text-ink hover:bg-paper-2"
                  >
                    Ders değiştir
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

/* ── Unit rail ─────────────────────────────────────────────────────────── */

export interface RailUnit {
  id: string;
  /** Short number shown in the station, e.g. "03". */
  num: string;
  title: string;
  /** 0–100, or null when never opened. */
  completion: number | null;
  /** Units outside the exam scope are drawn quieter. */
  muted?: boolean;
  /** Optional divider label shown before this unit (e.g. "Final"). */
  groupLabel?: string;
}

interface UnitRailProps {
  label: string;
  units: RailUnit[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

export const UnitRail: React.FC<UnitRailProps> = ({ label, units, activeId, onSelect }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    if (el && trackRef.current) {
      const track = trackRef.current;
      const left = el.offsetLeft - track.clientWidth / 2 + el.clientWidth / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
  }, [activeId]);

  return (
    <div className="no-print border-b border-line bg-paper">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        <div className="pt-3">
          <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">{label}</span>
        </div>
        <div
          ref={trackRef}
          className="no-scrollbar -mx-4 flex snap-x gap-0 overflow-x-auto px-4 pb-3 pt-2 sm:-mx-6 sm:px-6"
          role="list"
        >
          {units.map((u, idx) => {
            const active = u.id === activeId;
            const done = (u.completion ?? 0) >= 100;
            const started = (u.completion ?? 0) > 0;
            return (
              <React.Fragment key={u.id}>
                {u.groupLabel && (
                  <div className="flex shrink-0 items-start pr-3 pt-1.5" role="presentation">
                    <span className="rounded-full border border-dashed border-ink/40 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                      {u.groupLabel}
                    </span>
                  </div>
                )}
                <div role="listitem" className="relative flex w-[124px] shrink-0 snap-start flex-col sm:w-[148px]">
                  {idx < units.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[34px] right-0 top-[19px] h-px ${done ? 'bg-ink' : 'bg-line'}`}
                    />
                  )}
                  <button
                    type="button"
                    data-active={active}
                    onClick={() => onSelect(u.id)}
                    aria-current={active ? 'step' : undefined}
                    className={`group relative z-10 flex flex-col items-start gap-2 rounded-xl p-1 pr-3 text-left ${
                      u.muted && !active ? 'opacity-60' : ''
                    }`}
                  >
                    <span
                      className={`flex h-[30px] w-[30px] items-center justify-center rounded-full font-mono text-[12px] font-medium transition-all ${
                        active
                          ? 'bg-ink text-mint ring-4 ring-mint'
                          : done
                          ? 'bg-mint text-ink ring-1 ring-ink'
                          : started
                          ? 'bg-paper text-ink ring-1 ring-ink'
                          : 'bg-paper text-muted ring-1 ring-line group-hover:ring-ink'
                      }`}
                    >
                      {done && !active ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : u.num}
                    </span>
                    <span
                      className={`line-clamp-2 text-[13px] leading-snug ${
                        active ? 'font-semibold text-ink' : 'text-ink/70 group-hover:text-ink'
                      }`}
                    >
                      {u.title}
                    </span>
                  </button>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ── Unit hero ─────────────────────────────────────────────────────────── */

/** Instructor names live in their own row, so drop "(Teorik: … · Lab: …)" style notes from descriptions. */
export function stripInstructorNote(text: string): string {
  return text
    .replace(/\s*\([^()]*(?:Teorik|Lab:|Dr\.|Doç|Prof\.|Arş\. Gör)[^()]*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.;])/g, '$1')
    .trim();
}

interface UnitHeroProps {
  numberLabel: string;
  title: string;
  description?: React.ReactNode;
  /** Instructors, shown once under the description. */
  people?: string;
  /** Source documents (PDF names, chapters, pages). */
  source?: string;
  badges?: React.ReactNode;
  completion?: number;
  children?: React.ReactNode;
}

export const UnitHero: React.FC<UnitHeroProps> = ({
  numberLabel,
  title,
  description,
  people,
  source,
  badges,
  completion,
  children,
}) => (
  <section className="no-print grid grid-cols-[minmax(0,1fr)] gap-5 border-b border-ink pb-6 pt-7 sm:gap-6 sm:pb-8 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-ink px-3 py-1 text-[12px] font-medium text-paper">{numberLabel}</span>
        {badges}
      </div>
      <h1 className="font-display mt-4 max-w-[22ch] text-balance text-[38px] leading-[0.98] text-ink [overflow-wrap:anywhere] sm:text-[56px] lg:text-[68px]">
        {title}
      </h1>
      {description && (
        <div className="mt-6 max-w-[60ch] text-[15px] leading-[1.7] text-muted">
          {typeof description === 'string' ? stripInstructorNote(description) : description}
        </div>
      )}
      {(people || source) && (
        <div className="mt-5 space-y-1 text-[13.5px] leading-relaxed text-ink/60">
          {people && <p className="[overflow-wrap:anywhere]">{people}</p>}
          {source && <p className="[overflow-wrap:anywhere]">{source}</p>}
        </div>
      )}
      {children}
    </div>
    {typeof completion === 'number' && (
      <div className="flex items-baseline gap-3 lg:flex-col lg:items-end lg:gap-1">
        <span className="font-display text-[40px] leading-none text-ink sm:text-[72px]">
          %{completion}
        </span>
        <span className="text-[13px] text-muted">bu hafta tamamlandı</span>
      </div>
    )}
  </section>
);

/* ── Study path ────────────────────────────────────────────────────────── */

export interface PathStep {
  id: string;
  label: string;
  hint?: string;
  /** 0–100 when the step tracks progress. */
  progress?: number;
}

interface StudyPathProps {
  steps: PathStep[];
  activeId: string;
  onSelect: (id: string) => void;
  /** Extra desktop-only content under the steps (search, notes). */
  aside?: React.ReactNode;
  children: React.ReactNode;
}

export const StudyPath: React.FC<StudyPathProps> = ({ steps, activeId, onSelect, aside, children }) => {
  const activeIdx = Math.max(0, steps.findIndex((s) => s.id === activeId));
  const next = steps[activeIdx + 1];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 pt-6 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-10 lg:pt-10">
      {/* Desktop: vertical numbered path */}
      <nav aria-label="Çalışma yolu" className="no-print hidden lg:block">
        <div className="sticky top-24">
          <div className="mb-4 text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Çalışma yolu</div>
          <ol className="relative">
            {steps.map((s, i) => {
              const active = s.id === activeId;
              const done = (s.progress ?? 0) >= 100;
              return (
                <li key={s.id} className="relative pb-2 pl-11">
                  {i < steps.length - 1 && (
                    <span aria-hidden="true" className={`absolute left-[15px] top-8 h-[calc(100%-20px)] w-px ${done ? 'bg-ink' : 'bg-line'}`} />
                  )}
                  <button
                    type="button"
                    onClick={() => onSelect(s.id)}
                    aria-current={active ? 'step' : undefined}
                    className="group block w-full rounded-xl py-1 text-left"
                  >
                    <span
                      className={`absolute left-0 top-1 flex h-[31px] w-[31px] items-center justify-center rounded-full font-mono text-[12px] transition-all ${
                        active
                          ? 'bg-ink text-mint ring-4 ring-mint'
                          : done
                          ? 'bg-mint text-ink ring-1 ring-ink'
                          : 'bg-paper text-muted ring-1 ring-line group-hover:ring-ink'
                      }`}
                    >
                      {done && !active ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : i + 1}
                    </span>
                    <span className={`block pt-1 text-[15px] leading-snug ${active ? 'font-semibold text-ink' : 'text-ink/75 group-hover:text-ink'}`}>
                      {s.label}
                    </span>
                    {(s.hint || typeof s.progress === 'number') && (
                      <span className="mt-0.5 block text-[12px] text-muted">
                        {s.hint}
                        {s.hint && typeof s.progress === 'number' ? ' · ' : ''}
                        {typeof s.progress === 'number' ? `%${s.progress}` : ''}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          {aside && <div className="mt-8 space-y-4 border-t border-line pt-6">{aside}</div>}
        </div>
      </nav>

      {/* Mobile / tablet: horizontal steps */}
      <nav aria-label="Çalışma yolu" className="no-print sticky top-16 z-30 -mx-4 border-b border-line bg-paper/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {steps.map((s, i) => {
            const active = s.id === activeId;
            const done = (s.progress ?? 0) >= 100;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelect(s.id)}
                aria-current={active ? 'step' : undefined}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-3.5 text-[14px] transition-colors ${
                  active ? 'bg-ink text-paper' : 'border border-line text-ink'
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[11px] ${
                    active ? 'bg-mint text-ink' : done ? 'bg-mint text-ink' : 'bg-paper-2 text-muted'
                  }`}
                >
                  {done && !active ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
                </span>
                {s.label}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="min-w-0 space-y-5">
        {children}
        {next && (
          <button
            type="button"
            onClick={() => {
              onSelect(next.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="no-print group flex w-full items-center justify-between gap-4 rounded-2xl border border-dashed border-ink/40 px-5 py-4 text-left transition-colors hover:border-ink hover:bg-mint-50"
          >
            <span>
              <span className="block text-[12px] uppercase tracking-[0.12em] text-muted">Sıradaki adım</span>
              <span className="mt-0.5 block text-[17px] font-semibold text-ink">
                {activeIdx + 2}. {next.label}
              </span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink transition-transform group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </div>
  );
};

/* ── Unit pager ────────────────────────────────────────────────────────── */

interface PagerTarget {
  label: string;
  title: string;
  onSelect: () => void;
}

export const UnitPager: React.FC<{ prev?: PagerTarget | null; next?: PagerTarget | null }> = ({ prev, next }) => {
  if (!prev && !next) return null;
  return (
    <nav aria-label="Hafta geçişi" className="no-print mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink bg-ink sm:grid-cols-2">
      {prev ? (
        <button
          type="button"
          onClick={prev.onSelect}
          className="group flex min-h-[112px] flex-col justify-between bg-paper p-5 text-left transition-colors hover:bg-paper-2"
        >
          <span className="inline-flex items-center gap-2 text-[13px] text-muted">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {prev.label}
          </span>
          <span className="font-strong mt-3 text-[24px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink">{prev.title}</span>
        </button>
      ) : (
        <span className="hidden bg-paper sm:block" />
      )}
      {next ? (
        <button
          type="button"
          onClick={next.onSelect}
          className="group flex min-h-[112px] flex-col justify-between bg-mint p-5 text-right transition-colors hover:bg-[#8CF5BC]"
        >
          <span className="inline-flex items-center justify-end gap-2 text-[13px] text-ink/70">
            {next.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="font-strong mt-3 text-[24px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink">{next.title}</span>
        </button>
      ) : (
        <span className="hidden bg-paper sm:block" />
      )}
    </nav>
  );
};

/* ── Section page header (for non-unit modes: PDF archive, A4, exams) ── */

export const SectionHeader: React.FC<{ kicker?: string; title: string; description?: string }> = ({
  title,
  description,
}) => (
  <section className="no-print border-b border-ink pb-8 pt-8 sm:pt-12">
    <h1 className="font-display max-w-[20ch] text-balance text-[44px] leading-[0.98] text-ink sm:text-[64px]">{title}</h1>
    {description && <p className="mt-4 max-w-[62ch] text-[16px] leading-relaxed text-ink/75">{description}</p>}
  </section>
);

/* ── Page frame ────────────────────────────────────────────────────────── */

export const ShellMain: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <main className="mx-auto w-full max-w-[1240px] min-w-0 flex-1 px-4 pb-16 sm:px-6">{children}</main>
);

/* ── Unit study view: hero + path, wired to live progress ─────────────── */

export interface UnitStepDef {
  id: string;
  label: string;
  hint?: string;
  track?: 'interactive' | 'hap' | 'quiz';
}

interface UnitStudyViewProps {
  hero: Omit<UnitHeroProps, 'completion' | 'children'> & { extra?: React.ReactNode };
  hapTotal: number;
  quizAnswered: number;
  quizTotal: number;
  steps: UnitStepDef[];
  activeStep: string;
  onSelectStep: (id: string) => void;
  aside?: React.ReactNode;
  children: React.ReactNode;
}

export const UnitStudyView: React.FC<UnitStudyViewProps> = ({
  hero,
  hapTotal,
  quizAnswered,
  quizTotal,
  steps,
  activeStep,
  onSelectStep,
  aside,
  children,
}) => {
  const p = useUnitProgress(hapTotal, quizAnswered, quizTotal);
  const { extra, ...heroProps } = hero;
  return (
    <>
      <UnitHero {...heroProps} completion={p.overall}>
        {extra}
      </UnitHero>
      <StudyPath
        steps={steps.map((s) => ({
          id: s.id,
          label: s.label,
          hint: s.hint,
          progress: s.track ? p[s.track] : undefined,
        }))}
        activeId={activeStep}
        onSelect={onSelectStep}
        aside={aside}
      >
        {children}
      </StudyPath>
    </>
  );
};
