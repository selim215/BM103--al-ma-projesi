import React, { useMemo } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Printer,
  RefreshCw,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MAT101Module } from '../types/mat101';
import { LECTURE_NOTES_LABEL, LECTURE_NOTES_PDF, MAT101_MODULES } from '../data/mat101Modules';
import { MathText } from './MathText';
import { trackClarityEvent } from '../utils/analytics';
import { useQuizRetry } from '../utils/useQuizRetry';
import { HapCardSwipeDeck, HapDeckCardItem } from './HapCardSwipeDeck';
import {
  HorizontalA4Page,
  HorizontalA4Pager,
  QuestionNavItem,
  SingleQuestionCarouselNav,
} from './SwipeDeckPrimitives';

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/* ============================================================
   MAT101 HAP KARTLAR (Yığın + Sağa/Sola Kaydırma + Hata Tekrarı)
   ============================================================ */
export const MAT101HapCards: React.FC<{
  module: MAT101Module;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, moduleId?: string) => void;
}> = ({ module, onPeekSlide }) => {
  const deckItems: HapDeckCardItem[] = useMemo(
    () =>
      module.hapBilgiler.map((item, idx) => ({
        id: `${module.id}-hap-${idx}`,
        badge: item.badge,
        sourceLabel: `${
          item.afterMidterm || module.midtermScope === 'after-midterm' ? 'Final · ' : 'Vize · '
        }Lecture Notes s.${item.pdfPage}`,
        question: <MathText text={item.q} />,
        answer: <MathText text={item.a} />,
        peekSourceLabel: `Sayfa ${item.pdfPage}`,
        onPeekSource: () =>
          onPeekSlide(LECTURE_NOTES_PDF, LECTURE_NOTES_LABEL, item.pdfPage, module.id),
      })),
    [module, onPeekSlide]
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="mb-4 border-b border-slate-200 pb-3.5 text-center">
        <h2 className="text-lg font-bold text-[#09251C]">
          {module.tag} — MAT101 Hap Bilgiler &amp; Sınav Tuzakları
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Karta dokunup cevabı gör; biliyorsan sağa, bilmiyorsan sola kaydır. Sola kaydırılanlar tur sonunda yeniden sorulur.
        </p>
      </div>

      <HapCardSwipeDeck items={deckItems} resetKey={module.id} />
    </section>
  );
};

/* ============================================================
   MAT101 HIZLI SORU ÇÖZ (Tek Görünür Kaydırmalı Soru Gezgini)
   ============================================================ */
export const MAT101QuickQuiz: React.FC<{
  module: MAT101Module;
  answers: Record<number, number>;
  onSelect: (qIdx: number, optIdx: number) => void;
  onReset: () => void;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, moduleId?: string) => void;
}> = ({ module, answers, onSelect, onReset, onPeekSlide }) => {
  const {
    activePos,
    setActivePos,
    onlyWrong,
    visibleIndices,
    currentOrigIdx,
    wrongCount,
    answeredCount,
    correctCount,
    getDisplayAnswer,
    handleSelectOption,
    toggleOnlyWrong,
    resetRetrySession,
    handleFullReset,
  } = useQuizRetry({
    resetKey: module.id,
    questions: module.quiz,
    answers,
    onSelect,
    onReset,
  });

  const total = module.quiz.length;
  const q = module.quiz[currentOrigIdx];

  const navItems: QuestionNavItem[] = useMemo(
    () =>
      visibleIndices.map((origIdx, pos) => {
        const item = module.quiz[origIdx];
        const chosen = getDisplayAnswer(origIdx);
        let tone: QuestionNavItem['tone'] = 'default';
        if (chosen !== undefined) {
          tone = chosen === item.ans ? 'correct' : 'wrong';
        } else if (pos === activePos) {
          tone = 'active';
        } else if (onlyWrong) {
          tone = 'wrong';
        }
        const matchedSlide = item.pdfPage
          ? module.slides.find((s) => s.n === item.pdfPage) ||
            module.slides.reduce<typeof module.slides[number] | undefined>((best, s) => {
              if (!best) return s;
              return Math.abs(s.n - item.pdfPage!) < Math.abs(best.n - item.pdfPage!) ? s : best;
            }, undefined)
          : undefined;
        return {
          id: `${module.id}-nav-${origIdx}`,
          label: `Soru ${origIdx + 1} / ${total}`,
          topic: matchedSlide ? `Konu: ${matchedSlide.t}` : `Konu: ${module.title}`,
          tone,
        };
      }),
    [module.id, module.title, module.slides, module.quiz, visibleIndices, getDisplayAnswer, activePos, onlyWrong, total]
  );

  if (!q) return null;

  const chosen = getDisplayAnswer(currentOrigIdx);
  const isAnswered = chosen !== undefined;
  const isCorrect = isAnswered && chosen === q.ans;
  const isFinalScope = Boolean(q.afterMidterm || module.midtermScope === 'after-midterm');
  const prevOrigIdx = activePos > 0 ? visibleIndices[activePos - 1] : null;
  const nextOrigIdx =
    activePos < visibleIndices.length - 1 ? visibleIndices[activePos + 1] : null;

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <h2 className="text-lg font-bold text-[#09251C]">
          {module.tag} — Konu Pekiştirme Testi
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Bir şık seçtiğiniz anda doğru cevabı, adım adım çözümü ve Lecture Notes sayfa referansını anında görüntüleyin.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={toggleOnlyWrong}
          disabled={!onlyWrong && wrongCount === 0}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold shadow-xs transition-colors whitespace-nowrap ${
            onlyWrong
              ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC] hover:bg-[#0f3a2c]'
              : wrongCount > 0
              ? 'border-red-300 bg-red-50 text-red-800 hover:border-red-400 hover:bg-red-100'
              : 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
          }`}
        >
          <Filter className="h-3.5 w-3.5" />
          {onlyWrong ? 'Tüm Sorular' : `Sadece Hatalılar (${wrongCount})`}
        </button>

        <button
          type="button"
          onClick={resetRetrySession}
          disabled={!onlyWrong && wrongCount === 0}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:border-[#A55704]/50 hover:bg-[#FAF6F0] hover:text-[#09251C] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[#A55704]" />
          Tekrar Modunu Sıfırla
        </button>

        <button
          type="button"
          onClick={handleFullReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:border-[#A55704]/50 hover:bg-[#FAF6F0] hover:text-[#09251C] whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#A55704]" />
          Testi Sıfırla
        </button>
      </div>

      <SingleQuestionCarouselNav
        heading={`${module.tag} · ${onlyWrong ? 'Hatalı Soruları Tekrar Çöz' : 'Konu Pekiştirme Testi'}`}
        statusRow={
          <div className="flex flex-wrap items-center justify-center gap-3">
            {onlyWrong ? (
              <>
                <span className="font-mono text-[#A55704] tabular-nums">
                  Tekrar: {activePos + 1} / {visibleIndices.length}
                </span>
                <span className="inline-flex items-center gap-1 text-red-600 tabular-nums">
                  <XCircle className="h-4 w-4 shrink-0" />
                  <span>Kalan Hatalı: {wrongCount}</span>
                </span>
                {wrongCount === 0 && (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Tüm hatalılar düzeltildi!</span>
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="font-mono text-slate-600 tabular-nums">
                  Çözülen: {answeredCount} / {total}
                </span>
                {answeredCount > 0 && (
                  <>
                    <span className="inline-flex items-center gap-1 text-emerald-700 tabular-nums">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{correctCount} Doğru</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-red-600 tabular-nums">
                      <XCircle className="h-4 w-4 shrink-0" />
                      <span>{wrongCount} Yanlış</span>
                    </span>
                  </>
                )}
              </>
            )}
          </div>
        }
        items={navItems}
        activeIndex={activePos}
        onSelectIndex={setActivePos}
      />

      {/* Active Single Question Card */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="h-[3px] w-full bg-[#A55704]" aria-hidden="true" />

        <div className="space-y-5 p-4 sm:p-6">
          <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              <span>Konu Sorusu</span>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                    isFinalScope
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {isFinalScope ? 'Final' : 'Vize'}
                </span>
                {q.pdfPage && (
                  <button
                    type="button"
                    onClick={() =>
                      onPeekSlide(LECTURE_NOTES_PDF, LECTURE_NOTES_LABEL, q.pdfPage!, module.id)
                    }
                    className="inline-flex items-center gap-1 text-[#09251C] hover:underline"
                  >
                    <BookOpen className="h-3 w-3" />
                    s.{q.pdfPage}
                  </button>
                )}
              </div>
            </div>
            <div className="text-[15px] font-semibold leading-relaxed text-[#09251C] sm:text-base">
              <MathText text={q.q} />
            </div>
          </div>

          <div className="space-y-2.5">
            {q.opts.map((opt, oIdx) => {
              const letter = String.fromCharCode(65 + oIdx);
              const isChosen = chosen === oIdx;
              const showOk = isAnswered && oIdx === q.ans;
              const showBad = isAnswered && isChosen && oIdx !== q.ans;
              let btnClass =
                'border-slate-200 bg-white text-slate-900 hover:border-[#09251C] hover:bg-slate-50';
              let badgeClass = 'bg-slate-100 text-[#09251C]';

              if (isAnswered) {
                if (showOk) {
                  btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                  badgeClass = 'bg-emerald-600 text-white';
                } else if (showBad) {
                  btnClass = 'border-red-400 bg-red-50 text-red-950';
                  badgeClass = 'bg-red-600 text-white';
                } else {
                  btnClass = 'border-slate-200 bg-slate-50/60 text-slate-500';
                  badgeClass = 'bg-slate-200 text-slate-600';
                }
              }

              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(currentOrigIdx, oIdx)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${btnClass} ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${badgeClass}`}
                  >
                    {letter}
                  </span>
                  <div className="min-w-0 flex-1 text-sm font-medium sm:text-[15px]">
                    <MathText text={opt} />
                  </div>
                  {showOk && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {showBad && (
                    <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-slate-200 bg-[#FAF6F0] px-4 py-3 text-sm text-slate-800">
              <div className="flex min-w-0 flex-1 items-start gap-2">
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                )}
                <div className="min-w-0 leading-relaxed [overflow-wrap:anywhere]">
                  <strong className={isCorrect ? 'text-emerald-800' : 'text-red-800'}>
                    {isCorrect
                      ? 'Doğru'
                      : `Yanlış · Doğru Cevap: ${String.fromCharCode(65 + q.ans)}`}
                  </strong>
                  <span className="mx-1.5 text-slate-400">·</span>
                  <MathText text={q.exp} />
                </div>
              </div>
              {q.pdfPage && (
                <button
                  type="button"
                  onClick={() =>
                    onPeekSlide(LECTURE_NOTES_PDF, LECTURE_NOTES_LABEL, q.pdfPage!, module.id)
                  }
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#A55704]" />
                  s.{q.pdfPage}
                </button>
              )}
            </div>
          )}

          {/* Symmetrical Bottom Prev / Next Actions */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => setActivePos((i) => Math.max(0, i - 1))}
              disabled={prevOrigIdx === null}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#09251C] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              {prevOrigIdx !== null ? `Soru ${prevOrigIdx + 1}'e Dön` : 'Önceki Soru'}
            </button>

            <button
              type="button"
              onClick={() =>
                setActivePos((i) => Math.min(visibleIndices.length - 1, i + 1))
              }
              disabled={nextOrigIdx === null}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#09251C] px-4 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {nextOrigIdx !== null ? `Soru ${nextOrigIdx + 1}'ye Geç` : 'Sonraki Soru'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================
   MAT101 A4 ÖZETLER (Yan Yana Kaydırmalı Sayfalar + Tam Baskı)
   ============================================================ */
export const MAT101A4Sheet: React.FC<{
  module: MAT101Module;
  sectionsSubset?: MAT101Module['summaryA4'];
  pageSubtitle?: string;
}> = ({ module, sectionsSubset, pageSubtitle }) => {
  const sections = sectionsSubset || module.summaryA4;
  return (
    <article className="a4-sheet mx-auto w-full max-w-[min(210mm,100%)] overflow-hidden rounded-xl border border-slate-300 bg-white p-4 text-[#111827] shadow-sm sm:p-8">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#09251C] pb-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wide text-[#A55704] [overflow-wrap:anywhere]">
            MAT101 Matematik I (Calculus) · {module.tag}
            {pageSubtitle ? ` · ${pageSubtitle}` : ''}
          </div>
          <h2 className="text-lg font-extrabold text-[#09251C] [overflow-wrap:anywhere]">
            {module.title} — Özet
          </h2>
        </div>
        <div className="min-w-0 text-left text-xs text-slate-600 sm:text-right">
          <div>{module.chapterLabel}</div>
          <div className="[overflow-wrap:anywhere]">
            {LECTURE_NOTES_LABEL} · {module.pageRange}
          </div>
        </div>
      </header>

      <div className="a4-cols grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        {sections.map((sec, idx) => (
          <section key={idx} className="a4-section min-w-0">
            <h3 className="mb-1.5 border-b border-slate-200 pb-1 text-sm font-bold text-[#A55704] [overflow-wrap:anywhere]">
              <MathText text={sec.h} />
            </h3>
            <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-snug text-slate-800 [overflow-wrap:anywhere]">
              {sec.items.map((item, iIdx) => (
                <li key={iIdx} className="min-w-0">
                  <MathText text={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
};

export const MAT101WeekA4View: React.FC<{ module: MAT101Module }> = ({ module }) => {
  const sectionGroups = useMemo(() => chunkArray(module.summaryA4, 2), [module.summaryA4]);
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      sectionGroups.map((group, idx) => ({
        id: `${module.id}-a4-p-${idx}`,
        label: `${module.tag} · Bölüm ${idx + 1}/${sectionGroups.length}`,
        content: (
          <MAT101A4Sheet
            module={module}
            sectionsSubset={group}
            pageSubtitle={`Sayfa ${idx + 1}/${sectionGroups.length}`}
          />
        ),
      })),
    [module, sectionGroups]
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <div>
          <h3 className="text-base font-bold text-[#09251C]">MAT101 A4 Formül &amp; Konu Özeti</h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Sayfaları yan yana kaydırarak inceleyin veya tümünü A4 PDF olarak yazdırın.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            trackClarityEvent('a4_ozet_indirildi');
            window.print();
          }}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#A55704] px-4 py-2 text-xs sm:text-sm font-bold text-[#F8EADC] hover:bg-[#894603]"
        >
          <Printer className="h-4 w-4" />
          A4 Yazdır / PDF Kaydet
        </button>
      </div>

      <HorizontalA4Pager pages={pages} resetKey={module.id} />

      <div className="print-only-container hidden print:block">
        <MAT101A4Sheet module={module} />
      </div>
    </div>
  );
};

export const MAT101AllA4View: React.FC = () => {
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      MAT101_MODULES.map((m) => ({
        id: `all-a4-${m.id}`,
        label: `${m.tag} — ${m.title}`,
        content: <MAT101A4Sheet module={m} />,
      })),
    []
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-[#09251C]">
            MAT101 Tüm Modüller A4 Özet Paketi (Chapter 0–6)
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Modül özetlerini yan yana kaydırarak görüntüleyin veya tamamını tek seferde A4 PDF olarak yazdırın.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            trackClarityEvent('a4_ozet_indirildi');
            window.print();
          }}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#A55704] px-4 py-2 text-xs sm:text-sm font-bold text-[#F8EADC] hover:bg-[#894603]"
        >
          <Printer className="h-4 w-4" />
          Tümünü A4 Yazdır / PDF Kaydet
        </button>
      </div>

      <HorizontalA4Pager pages={pages} resetKey="mat101-all-a4" />

      <div className="print-only-container hidden print:block space-y-6">
        {MAT101_MODULES.map((m, idx) => (
          <div key={m.id} className={idx > 0 ? 'a4-page-break' : ''}>
            <MAT101A4Sheet module={m} />
          </div>
        ))}
      </div>
    </div>
  );
};
