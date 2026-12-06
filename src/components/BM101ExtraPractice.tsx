import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  EyeOff,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { BM101_EXTRA_EXERCISES } from '../data/bm101PracticeAndExams';
import { BM101ExtraExercise } from '../types/bm101';
import { QuestionNavItem, SingleQuestionCarouselNav } from './SwipeDeckPrimitives';

interface BM101ExtraPracticeProps {
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, weekId?: string) => void;
}

const KIND_LABELS: Record<BM101ExtraExercise['kind'], string> = {
  output: 'Ekran Çıktısı',
  memory: 'Bellek / Stack İzleme',
  recursion: 'Özyineleme (Recursion)',
  bug: 'Hata Avı',
  coding: 'Program / Fonksiyon Yazma',
};

export const BM101ExtraPractice: React.FC<BM101ExtraPracticeProps> = ({ onPeekSlide }) => {
  const [kindFilter, setKindFilter] = useState<'all' | BM101ExtraExercise['kind']>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedOpts, setSelectedOpts] = useState<Record<string, number>>({});
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});

  const list = useMemo(() => {
    if (kindFilter === 'all') return BM101_EXTRA_EXERCISES;
    return BM101_EXTRA_EXERCISES.filter((item) => item.kind === kindFilter);
  }, [kindFilter]);

  useEffect(() => {
    setActiveIdx(0);
  }, [kindFilter]);

  const safeIdx = Math.min(activeIdx, Math.max(0, list.length - 1));
  const item = list[safeIdx];

  const navItems: QuestionNavItem[] = useMemo(
    () =>
      list.map((ex, idx) => {
        const rev = !!revealedMap[ex.id];
        const ch = selectedOpts[ex.id];
        let tone: QuestionNavItem['tone'] = 'default';
        if (rev && ex.quickCheckAns !== undefined && ch !== undefined) {
          tone = ch === ex.quickCheckAns ? 'correct' : 'wrong';
        } else if (idx === safeIdx) {
          tone = 'active';
        } else if (ch !== undefined) {
          tone = 'answered';
        }
        return {
          id: ex.id,
          label: `Soru ${idx + 1} / ${list.length}`,
          topic: `Konu: ${KIND_LABELS[ex.kind]} · ${ex.weekId.toUpperCase()} (${ex.difficulty})`,
          tone,
        };
      }),
    [list, revealedMap, selectedOpts, safeIdx]
  );

  const mcqCorrectCount = list.reduce((acc, ex) => {
    if (revealedMap[ex.id] && ex.quickCheckAns !== undefined && selectedOpts[ex.id] === ex.quickCheckAns) {
      return acc + 1;
    }
    return acc;
  }, 0);
  const mcqWrongCount = list.reduce((acc, ex) => {
    if (
      revealedMap[ex.id] &&
      ex.quickCheckAns !== undefined &&
      selectedOpts[ex.id] !== undefined &&
      selectedOpts[ex.id] !== ex.quickCheckAns
    ) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const isRevealed = item ? !!revealedMap[item.id] : false;
  const chosen = item ? selectedOpts[item.id] : undefined;
  const hasMcq = item ? !!item.quickCheckOpts && item.quickCheckAns !== undefined : false;

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
        <h1 className="text-lg sm:text-xl font-extrabold text-[#09251C]">
          BM101 Harici Çalışma Soruları &amp; Vize Alıştırmaları
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Kod çıktısı tahmin etme, bellek snapshot izleme, özyineleme, hata bulma ve C kodlama alıştırmaları.
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => setKindFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              kindFilter === 'all'
                ? 'bg-[#09251C] text-[#F8EADC]'
                : 'bg-[#FAF6F0] text-slate-700 hover:bg-[#F8EADC]'
            }`}
          >
            Tümü ({BM101_EXTRA_EXERCISES.length})
          </button>
          {(Object.keys(KIND_LABELS) as Array<BM101ExtraExercise['kind']>).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                kindFilter === k
                  ? 'bg-[#09251C] text-[#F8EADC]'
                  : 'bg-[#FAF6F0] text-slate-700 hover:bg-[#F8EADC]'
              }`}
            >
              {KIND_LABELS[k]}
            </button>
          ))}
        </div>
      </section>

      {item && (
        <div className="space-y-4">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setSelectedOpts({});
                setRevealedMap({});
                setActiveIdx(0);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:border-[#A55704]/50 hover:bg-[#FAF6F0] hover:text-[#09251C]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#A55704]" />
              Soruları Sıfırla
            </button>
          </div>

          <SingleQuestionCarouselNav
            heading={kindFilter === 'all' ? 'Harici Çalışma Soruları' : KIND_LABELS[kindFilter]}
            statusRow={
              <>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{mcqCorrectCount} Doğru</span>
                </span>
                <span className="inline-flex items-center gap-1 text-red-600">
                  <XCircle className="h-4 w-4 shrink-0" />
                  <span>{mcqWrongCount} Yanlış</span>
                </span>
              </>
            }
            items={navItems}
            activeIndex={safeIdx}
            onSelectIndex={setActiveIdx}
          />

          <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="h-[3px] w-full bg-[#A55704]" aria-hidden="true" />

            <div className="space-y-5 p-4 sm:p-6">
              <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  <span>
                    {KIND_LABELS[item.kind]} · {item.difficulty}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onPeekSlide(
                        item.relatedPdfFile,
                        item.relatedPdf.split('·')[0].trim(),
                        item.relatedSlide,
                        item.weekId
                      )
                    }
                    className="inline-flex items-center gap-1 text-[#09251C] hover:underline"
                  >
                    <BookOpen className="h-3 w-3" />
                    {item.relatedPdf}
                  </button>
                </div>
                <h2 className="text-[15px] font-extrabold leading-snug text-[#09251C] sm:text-base">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">{item.prompt}</p>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100">
                <div className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-bold text-[#F3D2AF]">
                  <Code2 className="h-3.5 w-3.5" />
                  Alıştırma Kodu
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                  {item.code}
                </pre>
              </div>

              {hasMcq && (
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Hızlı Tahmin Seçin
                  </div>
                  {item.quickCheckOpts!.map((opt, oIdx) => {
                    const letter = String.fromCharCode(65 + oIdx);
                    const isPicked = chosen === oIdx;
                    const showOk = isRevealed && oIdx === item.quickCheckAns;
                    const showBad = isRevealed && isPicked && oIdx !== item.quickCheckAns;
                    let btnClass =
                      'border-slate-200 bg-white text-slate-900 hover:border-[#09251C] hover:bg-slate-50';
                    let badgeClass = 'bg-slate-100 text-[#09251C]';

                    if (isRevealed) {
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
                    } else if (isPicked) {
                      btnClass = 'border-[#09251C] bg-[#F8EADC]/60 text-[#09251C] ring-1 ring-[#09251C]';
                      badgeClass = 'bg-[#09251C] text-[#F8EADC]';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setSelectedOpts((prev) => ({ ...prev, [item.id]: oIdx }))
                        }
                        className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left font-mono text-xs transition-all sm:text-sm ${btnClass}`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${badgeClass}`}
                        >
                          {letter}
                        </span>
                        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{opt}</span>
                        {isRevealed && showOk && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                        )}
                        {isRevealed && showBad && (
                          <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                  disabled={safeIdx <= 0}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#09251C] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {safeIdx > 0 ? `Soru ${safeIdx}'e Dön` : 'Önceki Soru'}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setRevealedMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#A55704] px-4 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#894603]"
                >
                  {isRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {isRevealed ? 'Çözümü Gizle' : 'Çözümü Göster'}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => Math.min(list.length - 1, i + 1))}
                  disabled={safeIdx >= list.length - 1}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#09251C] px-4 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {safeIdx < list.length - 1 ? `Soru ${safeIdx + 2}'ye Geç` : 'Sonraki Soru'}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {hasMcq && isRevealed && chosen !== undefined && (
                <div className="text-center">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      chosen === item.quickCheckAns ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {chosen === item.quickCheckAns ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> Doğru Tahmin!
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" /> Aşağıdaki adım çözümünü inceleyin.
                      </>
                    )}
                  </span>
                </div>
              )}

              {isRevealed && (
                <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <div className="rounded-lg bg-slate-900 p-3 font-mono text-xs text-emerald-300">
                    <div className="mb-1 text-[10px] font-bold uppercase text-slate-400">
                      Kesin Çıktı / Çözüm Özeti
                    </div>
                    <pre className="overflow-x-auto whitespace-pre-wrap">
                      {item.expectedOutputOrSnapshot}
                    </pre>
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-emerald-950">
                    {item.solutionSteps.map((s, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
};
