import React, { useMemo } from 'react';
import {
  Calendar,
  ChevronRight,
  ExternalLink,
  Flame,
  Leaf,
  RefreshCw,
  Soup,
  UtensilsCrossed,
} from 'lucide-react';
import {
  GaziDailyMenu,
  GaziMenuApiResponse,
} from '../types/scheduler';
import { getAnnotatedCalendarEvents } from '../utils/academicCalendarUtils';

interface DailyMenuAndCalendarHubProps {
  darkMode: boolean;
  menuData: GaziMenuApiResponse | null;
  isMenuLoading: boolean;
  onRefreshMenu: () => void;
  onOpenFullCalendar: () => void;
}

export const DailyMenuAndCalendarHub: React.FC<DailyMenuAndCalendarHubProps> = ({
  darkMode,
  menuData,
  isMenuLoading,
  onRefreshMenu,
  onOpenFullCalendar,
}) => {
  const displayedMenu: GaziDailyMenu | null =
    menuData?.todayMenu || menuData?.nextMenu || null;

  const { todayLabel, todayShortLabel, upcomingTimeline, lastPastEvent } =
    useMemo(() => {
      const { todayLabel, todayShortLabel, entries } =
        getAnnotatedCalendarEvents();

      const past = entries.filter((e) => e.isPast);
      const lastPast = past.length > 0 ? past[past.length - 1] : null;
      const activeAndNext = entries.filter((e) => !e.isPast).slice(0, 4);

      return {
        todayLabel,
        todayShortLabel,
        lastPastEvent: lastPast,
        upcomingTimeline: activeAndNext,
      };
    }, []);

  const surfacePanel = darkMode
    ? 'border-white/[0.13] bg-[#1C1D22]/70 text-zinc-100 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)]'
    : 'border-[#09251C]/12 bg-white text-[#09251C] shadow-xs';

  const subtleSurface = darkMode
    ? 'border-white/[0.09] bg-white/[0.045] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
    : 'border-[#09251C]/10 bg-[#FAF6F0]';

  const mutedText = darkMode ? 'text-zinc-400' : 'text-slate-600';

  return (
    <section
      aria-label="Günün Yemeği ve Akademik Takvim"
      className={`no-print overflow-hidden rounded-2xl border ${surfacePanel}`}
    >
      <div className="grid grid-cols-1 divide-y divide-current/10 xl:grid-cols-12 xl:divide-x xl:divide-y-0">
        {/* LEFT PANEL: Günün Yemeği (Gazi Üniversitesi Mediko) */}
        <div className="flex flex-col justify-between p-4 sm:p-5 xl:col-span-7">
          <div>
            <div className="flex items-start justify-between gap-2 border-b pb-3 border-current/10">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-[#B45309] dark:text-amber-400">
                    <UtensilsCrossed className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-extrabold">Günün Yemeği</h2>
                  {menuData?.liveFetched && (
                    <span
                      className={`hidden sm:inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${
                        darkMode
                          ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                          : 'border-emerald-600/25 bg-emerald-50/90 text-emerald-800'
                      }`}
                    >
                      Mediko Canlı
                    </span>
                  )}
                </div>
                <div className={`mt-1 text-[11px] font-semibold ${mutedText}`}>
                  {menuData?.todayMenu
                    ? menuData.todayMenu.displayDate
                    : menuData?.nextMenu
                    ? `${menuData.todayDisplay} · Sıradaki Öğün: ${menuData.nextMenu.displayDate}`
                    : menuData?.todayDisplay || 'Gazi Mediko Günlük Öğün'}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {displayedMenu?.calories && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10.5px] font-extrabold tabular-nums ${
                      darkMode
                        ? 'border-amber-500/35 bg-amber-500/12 text-amber-300'
                        : 'border-amber-600/30 bg-amber-50/90 text-amber-900'
                    }`}
                  >
                    <Flame className="h-3 w-3 text-amber-500" />
                    <span>{displayedMenu.calories}</span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={onRefreshMenu}
                  disabled={isMenuLoading}
                  title="Yemek listesini Mediko’dan şimdi yenile"
                  aria-label="Yemek listesini yenile"
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-colors ${
                    darkMode
                      ? 'border-amber-400/35 bg-amber-500/15 text-amber-200 hover:border-amber-400 hover:bg-amber-500/25'
                      : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C] hover:border-[#09251C]/40'
                  }`}
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      isMenuLoading ? 'animate-spin' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            {displayedMenu ? (
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className={`rounded-lg border px-3 py-2.5 ${subtleSurface}`}>
                  <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wide opacity-65">
                    <Soup className="h-3 w-3 text-amber-500" />
                    <span>Çorba</span>
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold">
                    {displayedMenu.soup}
                  </div>
                </div>

                <div className={`rounded-lg border px-3 py-2.5 ${subtleSurface}`}>
                  <div className="text-[10.5px] font-bold uppercase tracking-wide opacity-65">
                    Ana Yemek
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold">
                    {displayedMenu.mainDish}
                  </div>
                </div>

                {displayedMenu.vegetarianDish && (
                  <div
                    className={`rounded-lg border px-3 py-2.5 ${
                      darkMode
                        ? 'border-teal-500/25 bg-teal-950/20'
                        : 'border-teal-200/80 bg-teal-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">
                      <Leaf className="h-3 w-3" />
                      <span>Vejetaryen</span>
                    </div>
                    <div className="mt-0.5 text-xs font-bold">
                      {displayedMenu.vegetarianDish}
                    </div>
                  </div>
                )}

                <div className={`rounded-lg border px-3 py-2.5 ${subtleSurface}`}>
                  <div className="text-[10.5px] font-bold uppercase tracking-wide opacity-65">
                    Tamamlayıcı &amp; Ek
                  </div>
                  <div className="mt-0.5 text-xs font-bold">
                    {[displayedMenu.sideDish, displayedMenu.extraItem]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`mt-3 rounded-lg border px-3 py-5 text-center text-xs ${subtleSurface} ${mutedText}`}
              >
                {isMenuLoading
                  ? 'Gazi Mediko yemek listesi kontrol ediliyor...'
                  : 'Bugün için yayımlanmış öğün bulunamadı.'}
              </div>
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px] border-current/10">
            <span className={mutedText}>
              {menuData?.liveFetched
                ? 'Mediko resmî listesinden günlük kontrol'
                : 'Kayıtlı aylık listeden gösteriliyor'}
            </span>
            <a
              href="https://mediko.gazi.edu.tr/view/page/20412/yemek-listesi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-amber-600 hover:underline dark:text-amber-400"
            >
              <span>Aylık Menü</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* RIGHT PANEL: Akademik Takvim (Bugünün konumu + yaklaşan dönem olayları) */}
        <div className="flex flex-col justify-between p-4 sm:p-5 xl:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-2 border-b pb-3 border-current/10">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                      darkMode
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'bg-[#09251C] text-[#F8EADC]'
                    }`}
                  >
                    <Calendar className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-extrabold">Akademik Takvim</h2>
                </div>
                <div className={`mt-1 text-[11px] font-semibold ${mutedText}`}>
                  2026–2027 Ön Lisans ve Lisans Dönemi
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[10.5px] font-extrabold tabular-nums ${
                  darkMode
                    ? 'border-red-500/40 bg-red-950/35 text-red-300'
                    : 'border-red-300 bg-red-50/90 text-red-700'
                }`}
                title={`Bugün: ${todayLabel}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                <span>{todayShortLabel}</span>
              </span>
            </div>

            {/* Compact Live Vertical Academic Timeline */}
            <div className="relative mt-3 pl-3">
              <div
                aria-hidden="true"
                className={`absolute top-2 bottom-2 left-[5px] w-[2px] ${
                  darkMode ? 'bg-zinc-700' : 'bg-zinc-300'
                }`}
              />

              <div className="space-y-2">
                {lastPastEvent && (
                  <div className="relative flex items-center justify-between gap-2 pl-3 opacity-60">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[9px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full ${
                        darkMode ? 'bg-zinc-500' : 'bg-zinc-400'
                      }`}
                    />
                    <span className="truncate text-[11px] font-medium">
                      {lastPastEvent.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] font-bold">
                      {lastPastEvent.date}
                    </span>
                  </div>
                )}

                {/* Today Marker Line */}
                <div className="relative flex items-center gap-2 py-0.5 pl-3">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[11px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-[#DC2626] ${
                      darkMode ? 'border-[#1C1D22]' : 'border-white'
                    }`}
                  />
                  <div className="h-[2px] flex-1 bg-[#DC2626]/75" />
                  <span className="shrink-0 font-mono text-[10px] font-extrabold text-[#DC2626] dark:text-red-400">
                    Bugün · {todayLabel}
                  </span>
                </div>

                {upcomingTimeline.map((ev, idx) => (
                  <div
                    key={`${ev.date}-${idx}`}
                    className={`relative flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 pl-3 text-[11px] ${
                      ev.isCurrent || idx === 0
                        ? darkMode
                          ? 'border-white/25 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                          : 'border-[#09251C]/25 bg-[#F5ECE0] shadow-2xs'
                        : subtleSurface
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[9.5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border ${
                        ev.isCurrent || idx === 0
                          ? 'border-amber-400 bg-amber-500'
                          : darkMode
                          ? 'border-zinc-600 bg-zinc-400'
                          : 'border-white bg-[#09251C]'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-bold leading-snug">
                        {ev.title}
                      </div>
                      <div className={`font-mono text-[10px] ${mutedText}`}>
                        {ev.date}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-extrabold tabular-nums ${
                        ev.isCurrent || ev.daysUntilStart === 0
                          ? 'bg-[#DC2626] text-white'
                          : darkMode
                          ? 'bg-white/10 text-zinc-200'
                          : 'bg-[#09251C]/8 text-[#09251C]'
                      }`}
                    >
                      {ev.isCurrent || ev.daysUntilStart === 0
                        ? 'Şimdi'
                        : `${ev.daysUntilStart} gün`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px] border-current/10">
            <a
              href="https://gazi.edu.tr/view/page/298956/2026-2027-egitim-ogretim-yili-akademik-takvimi"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 font-semibold hover:underline ${mutedText}`}
            >
              <span>Resmî Sayfa</span>
              <ExternalLink className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={onOpenFullCalendar}
              className={`inline-flex items-center gap-1 font-extrabold transition-colors ${
                darkMode
                  ? 'text-amber-300 hover:text-amber-200'
                  : 'text-[#A55704] hover:text-[#894603]'
              }`}
            >
              <span>Tüm Takvimi Aç</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
