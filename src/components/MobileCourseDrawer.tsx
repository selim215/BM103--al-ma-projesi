import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FlaskConical,
  Home,
  Layers,
  Printer,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

export interface DrawerTopNavItem {
  id: string;
  label: string;
  subtitle?: string;
  isActive: boolean;
  icon?: React.ReactNode;
  onSelect: () => void;
}

export interface DrawerModuleAction {
  id: string;
  label: string;
  kind: 'interactive' | 'hap' | 'quiz' | 'a4' | 'slides' | 'examples';
  isActive?: boolean;
  onSelect: () => void;
}

export interface DrawerModuleGroup {
  id: string;
  tag: string;
  title: string;
  subtitle?: string;
  isActive: boolean;
  isCompleted?: boolean;
  dividerTitle?: string;
  dividerHint?: string;
  badgeText?: string;
  badgeTone?: 'amber' | 'slate';
  actions: DrawerModuleAction[];
}

interface MenuToRightArrowButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  tone?: 'dark' | 'light';
}

export const MenuToRightArrowButton: React.FC<MenuToRightArrowButtonProps> = ({
  isOpen,
  onToggle,
  tone = 'dark',
}) => {
  const isLight = tone === 'light';
  const barColor = isLight ? 'bg-zinc-800' : 'bg-[#F8EADC]';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Sol menüyü kapat' : 'Sol menüyü aç'}
      className={`lg:hidden relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] ${
        isLight
          ? isOpen
            ? 'scale-[1.03] border-[#C86414]/60 bg-[#A55704]/15 shadow-sm'
            : 'border-zinc-900/15 bg-white/70 hover:border-zinc-900/30 hover:bg-white/95'
          : isOpen
          ? 'scale-[1.03] border-[#F3D2AF]/55 bg-[#A55704]/35 shadow-sm'
          : 'border-[#F3D2AF]/25 bg-white/10 hover:border-[#F3D2AF]/45 hover:bg-white/15'
      }`}
    >
      <span className="relative block h-4 w-4" aria-hidden="true">
        {/* Top bar -> Upper right-arrow head wing */}
        <span
          className={`absolute left-1/2 top-1/2 h-[2px] w-[15px] -ml-[7.5px] -mt-[1px] rounded-full ${barColor} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
          style={{
            transformOrigin: 'calc(100% - 1px) 50%',
            transform: isOpen
              ? 'translate3d(-0.5px, 0px, 0) rotate(42deg) scaleX(0.56)'
              : 'translate3d(0px, -4.5px, 0) rotate(0deg) scaleX(1)',
          }}
        />
        {/* Middle bar -> Horizontal arrow shaft */}
        <span
          className={`absolute left-1/2 top-1/2 h-[2px] w-[15px] -ml-[7.5px] -mt-[1px] rounded-full ${barColor} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
          style={{
            transformOrigin: 'calc(100% - 1px) 50%',
            transform: isOpen
              ? 'translate3d(-0.5px, 0px, 0) scaleX(0.92)'
              : 'translate3d(0px, 0px, 0) scaleX(1)',
          }}
        />
        {/* Bottom bar -> Lower right-arrow head wing */}
        <span
          className={`absolute left-1/2 top-1/2 h-[2px] w-[15px] -ml-[7.5px] -mt-[1px] rounded-full ${barColor} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
          style={{
            transformOrigin: 'calc(100% - 1px) 50%',
            transform: isOpen
              ? 'translate3d(-0.5px, 0px, 0) rotate(-42deg) scaleX(0.56)'
              : 'translate3d(0px, 4.5px, 0) rotate(0deg) scaleX(1)',
          }}
        />
      </span>
    </button>
  );
};

function hasHorizontalScrollAncestor(target: EventTarget | null): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body) {
    if (el.hasAttribute('data-no-drawer-swipe')) return true;
    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'CANVAS') {
      return true;
    }
    const style = window.getComputedStyle(el);
    if (
      (style.overflowX === 'auto' || style.overflowX === 'scroll') &&
      el.scrollWidth > el.clientWidth + 4
    ) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

export function useMobileLeftDrawerSwipe({
  enabled,
  isOpen,
  onOpen,
  onClose,
}: {
  enabled: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!enabled) return;

    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let tracking = false;

    const onTouchStart = (e: TouchEvent) => {
      if (window.innerWidth >= 1024) return;
      if (e.touches.length !== 1) {
        tracking = false;
        return;
      }
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      startTime = Date.now();

      if (!isOpen) {
        const insideHScroll = hasHorizontalScrollAncestor(e.target);
        if (insideHScroll && startX > 28) {
          tracking = false;
          return;
        }
      }
      tracking = true;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking || window.innerWidth >= 1024) return;
      tracking = false;
      if (e.changedTouches.length !== 1) return;

      const touch = e.changedTouches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      const dt = Date.now() - startTime;

      if (dt > 750) return;

      if (!isOpen) {
        if (dx >= 52 && Math.abs(dx) > Math.abs(dy) * 1.45) {
          onOpen();
        }
      } else {
        if (dx <= -45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          onClose();
        }
      }
    };

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchend', onTouchEnd);
    };
  }, [enabled, isOpen, onOpen, onClose]);
}

function renderActionIcon(kind: DrawerModuleAction['kind']) {
  switch (kind) {
    case 'interactive':
      return <FlaskConical className="h-3.5 w-3.5 shrink-0" />;
    case 'hap':
      return <Sparkles className="h-3.5 w-3.5 shrink-0" />;
    case 'quiz':
      return <HelpCircle className="h-3.5 w-3.5 shrink-0" />;
    case 'a4':
      return <Printer className="h-3.5 w-3.5 shrink-0" />;
    case 'examples':
      return <Award className="h-3.5 w-3.5 shrink-0" />;
    default:
      return <BookOpen className="h-3.5 w-3.5 shrink-0" />;
  }
}

interface MobileCourseDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  topOffset: number;
  courseCode: string;
  courseFullTitle: string;
  activeModuleId: string;
  isOnHomeOverview: boolean;
  topNavItems: DrawerTopNavItem[];
  modules: DrawerModuleGroup[];
  onGoHome: () => void;
  onSwitchCourse: () => void;
}

export const MobileCourseDrawer: React.FC<MobileCourseDrawerProps> = ({
  isOpen,
  onClose,
  topOffset,
  courseCode,
  courseFullTitle,
  activeModuleId,
  isOnHomeOverview,
  topNavItems,
  modules,
  onGoHome,
  onSwitchCourse,
}) => {
  const [expandedModuleId, setExpandedModuleId] = useState<string>(activeModuleId);

  useEffect(() => {
    if (isOpen) {
      setExpandedModuleId(activeModuleId);
    }
  }, [isOpen, activeModuleId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || window.innerWidth >= 1024) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const safeTop = Math.max(48, topOffset);

  return (
    <div
      className={`no-print fixed inset-x-0 z-[35] lg:hidden ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      style={{
        top: `${safeTop}px`,
        height: `calc(100dvh - ${safeTop}px)`,
        maxHeight: `calc(100dvh - ${safeTop}px)`,
      }}
      aria-hidden={!isOpen}
    >
      {/* Backdrop: click anywhere outside drawer to close */}
      <div
        onClick={onClose}
        className={`absolute inset-0 touch-none bg-[#09251C]/55 backdrop-blur-[2px] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-out Left Panel */}
      <nav
        aria-label={`${courseCode} Yan Menü`}
        className={`relative flex h-full min-h-0 max-h-full w-[min(86vw,350px)] flex-col overflow-hidden border-r-2 border-[#A55704] bg-[#FAF6F0] text-[#09251C] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Quick Navigation Actions */}
        <div className="shrink-0 border-b border-[#09251C]/12 bg-[#F5ECE0] px-4 py-3">
          <div className="text-[11px] font-bold tracking-wide text-[#09251C]/65">
            {courseFullTitle}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onGoHome();
                onClose();
              }}
              className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-extrabold transition-colors ${
                isOnHomeOverview
                  ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                  : 'border-[#09251C]/20 bg-white text-[#09251C] hover:bg-[#09251C]/5'
              }`}
            >
              <Home className="h-3.5 w-3.5 shrink-0" />
              <span>Ana Sayfa</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSwitchCourse();
              }}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#A55704]/40 bg-white px-2.5 py-2 text-xs font-extrabold text-[#7C3F02] transition-colors hover:bg-[#F8EADC]"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
              <span>Ders Değiştir</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div
          className="sidebar-scroll min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain touch-pan-y px-3.5 pt-4 pb-16"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {/* Top-level Resources (Çıkmış Vizeler, Çalışma Soruları, Lecture Notes, A4 Özetler, Video Dersler...) */}
          <section>
            <div className="mb-2 flex items-center gap-1.5 px-1 text-[11px] font-extrabold uppercase tracking-wider text-[#09251C]/65">
              <Layers className="h-3.5 w-3.5 text-[#A55704]" />
              <span>Ders Kaynakları &amp; Araçlar</span>
            </div>
            <div className="space-y-1.5">
              {topNavItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.onSelect();
                    onClose();
                  }}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    item.isActive && !isOnHomeOverview
                      ? 'border-[#A55704] bg-[#09251C] text-[#F8EADC] shadow-xs'
                      : 'border-[#09251C]/12 bg-white text-[#09251C] hover:border-[#A55704]/40 hover:bg-[#F5ECE0]/60'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        item.isActive && !isOnHomeOverview
                          ? 'bg-white/15 text-[#F3D2AF]'
                          : 'bg-[#F5ECE0] text-[#09251C]'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-extrabold leading-snug">
                        {item.label}
                      </span>
                      {item.subtitle && (
                        <span
                          className={`block truncate text-[10px] ${
                            item.isActive && !isOnHomeOverview
                              ? 'text-[#F8EADC]/75'
                              : 'text-slate-500'
                          }`}
                        >
                          {item.subtitle}
                        </span>
                      )}
                    </span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 ${
                      item.isActive && !isOnHomeOverview
                        ? 'text-[#F3D2AF]'
                        : 'text-[#09251C]/40'
                    }`}
                  />
                </button>
              ))}
            </div>
          </section>

          {/* Module-by-Module Accordions including Interactive Lab & Module Subtabs */}
          <section>
            <div className="mb-2 flex items-center gap-1.5 px-1 text-[11px] font-extrabold uppercase tracking-wider text-[#09251C]/65">
              <FlaskConical className="h-3.5 w-3.5 text-[#A55704]" />
              <span>Modül Modül Konular &amp; Laboratuvar</span>
            </div>

            <div className="space-y-2">
              {modules.map((mod) => {
                const isExpanded = expandedModuleId === mod.id;

                return (
                  <React.Fragment key={mod.id}>
                    {mod.dividerTitle && (
                      <div className="pt-2 pb-1">
                        <div className="border-t border-dashed border-[#A55704]/50 pt-2 text-[10px] font-extrabold uppercase tracking-wide text-[#A55704]">
                          {mod.dividerTitle}
                        </div>
                        {mod.dividerHint && (
                          <p className="mt-0.5 text-[10px] text-slate-500">{mod.dividerHint}</p>
                        )}
                      </div>
                    )}

                    <div
                      className={`overflow-hidden rounded-xl border transition-colors ${
                        mod.isActive
                          ? 'border-[#A55704]/55 bg-white shadow-xs'
                          : 'border-[#09251C]/12 bg-white/85'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedModuleId((prev) => (prev === mod.id ? '' : mod.id))
                        }
                        aria-expanded={isExpanded}
                        className="flex min-h-[48px] w-full items-start justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-[#FAF6F0]/70"
                      >
                        <span className="flex min-w-0 items-start gap-2">
                          <span
                            className={`mt-0.5 shrink-0 whitespace-nowrap rounded px-2 py-0.5 text-[10px] font-extrabold ${
                              mod.isActive
                                ? 'bg-[#A55704] text-[#F8EADC]'
                                : mod.isCompleted
                                ? 'bg-emerald-700 text-white'
                                : 'bg-[#09251C] text-[#F8EADC]'
                            }`}
                          >
                            {mod.tag}
                          </span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-1.5 text-xs font-extrabold leading-snug text-[#09251C]">
                              <span>{mod.title}</span>
                              {mod.isCompleted && (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              )}
                            </span>
                            {mod.subtitle && (
                              <span className="mt-0.5 block text-[10px] text-slate-500">
                                {mod.subtitle}
                              </span>
                            )}
                            {mod.badgeText && (
                              <span
                                className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[9px] font-bold ${
                                  mod.badgeTone === 'amber'
                                    ? 'bg-[#F3D2AF]/75 text-[#7C3F02]'
                                    : 'bg-slate-200 text-slate-700'
                                }`}
                              >
                                {mod.badgeText}
                              </span>
                            )}
                          </span>
                        </span>
                        <ChevronDown
                          className={`mt-1 h-4 w-4 shrink-0 text-[#09251C]/55 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="space-y-1 border-t border-[#09251C]/10 bg-[#FAF6F0]/65 px-2.5 py-2">
                          {mod.actions.map((act) => {
                            const isInteractive = act.kind === 'interactive';
                            return (
                              <button
                                key={act.id}
                                type="button"
                                onClick={() => {
                                  act.onSelect();
                                  onClose();
                                }}
                                className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-bold transition-colors ${
                                  act.isActive
                                    ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                                    : isInteractive
                                    ? 'border-[#A55704]/35 bg-[#F8EADC]/80 text-[#7C3F02] hover:bg-[#F3D2AF]/70'
                                    : 'border-[#09251C]/10 bg-white text-[#09251C] hover:border-[#A55704]/35 hover:bg-white'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  {renderActionIcon(act.kind)}
                                  <span className="truncate">{act.label}</span>
                                </span>
                                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-65" />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </section>
        </div>
      </nav>
    </div>
  );
};
