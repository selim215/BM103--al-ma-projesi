import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Code2, Cpu, Terminal } from 'lucide-react';
import { BM101_SOLVED_EXAMPLES } from '../data/bm101PracticeAndExams';
import { BM101SolvedExample } from '../types/bm101';
import { QuestionNavItem, SingleQuestionCarouselNav } from './SwipeDeckPrimitives';

interface BM101SolvedExamplesProps {
  filterWeekId?: string;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, weekId?: string) => void;
}

const CATEGORIES: Array<{ id: 'all' | BM101SolvedExample['category']; label: string }> = [
  { id: 'all', label: 'Tümü' },
  { id: 'akıs-diyagramı', label: 'Akış Diyagramları' },
  { id: 'temel-io', label: 'Temel G/Ç & ASCII' },
  { id: 'kosul-dongu', label: 'Koşullar & Döngüler' },
  { id: 'fonksiyon-scope', label: 'Fonksiyon & Scope' },
  { id: 'ozyineleme', label: 'Özyineleme (Recursion)' },
  { id: 'yildiz-desen', label: 'Yıldız Desenleri' },
  { id: 'diziler', label: 'Diziler (Arrays)' },
  { id: 'isaretciler', label: 'İşaretçiler (Pointers)' },
];

export const BM101SolvedExamples: React.FC<BM101SolvedExamplesProps> = ({
  filterWeekId,
  onPeekSlide,
}) => {
  const [selectedCat, setSelectedCat] = useState<'all' | BM101SolvedExample['category']>('all');
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(() => {
    return BM101_SOLVED_EXAMPLES.filter((ex) => {
      if (filterWeekId && ex.weekId !== filterWeekId) return false;
      if (selectedCat !== 'all' && ex.category !== selectedCat) return false;
      return true;
    });
  }, [filterWeekId, selectedCat]);

  useEffect(() => {
    setActiveIdx(0);
  }, [filterWeekId, selectedCat]);

  const safeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
  const ex = filtered[safeIdx];

  const navItems: QuestionNavItem[] = useMemo(
    () =>
      filtered.map((item, idx) => {
        const catLabel = CATEGORIES.find((c) => c.id === item.category)?.label || item.category;
        return {
          id: item.id,
          label: `Örnek ${idx + 1} / ${filtered.length}`,
          topic: `Konu: ${catLabel} · ${item.weekId.toUpperCase()}`,
          tone: idx === safeIdx ? 'active' : 'default',
        };
      }),
    [filtered, safeIdx]
  );

  const headingLabel = filterWeekId
    ? `${filterWeekId.toUpperCase()} · Örnek Çözümleri`
    : selectedCat === 'all'
      ? 'Tüm Örnek Çözümleri'
      : CATEGORIES.find((c) => c.id === selectedCat)?.label || 'Örnek Çözümleri';

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
        <h1 className="text-lg sm:text-xl font-extrabold text-[#09251C]">
          BM101 Slayt &amp; Lab Örnek Sorularının Çözümleri
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Ders ve lab PDF&apos;lerindeki örnekler, akış diyagramları ve çıktı soruları adım adım çözülmüştür.
        </p>

        {!filterWeekId && (
          <div className="mt-4 flex flex-wrap justify-center gap-1.5 border-t border-slate-100 pt-4">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCat(c.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  selectedCat === c.id
                    ? 'bg-[#09251C] text-[#F8EADC]'
                    : 'bg-[#FAF6F0] text-slate-700 hover:bg-[#F8EADC]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}
      </section>

      {filtered.length === 0 || !ex ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
          Bu filtre için eşleşen örnek soru bulunamadı.
        </div>
      ) : (
        <div className="space-y-4">
          <SingleQuestionCarouselNav
            heading={headingLabel}
            statusRow={
              <span className="font-mono text-slate-600 tabular-nums">
                {ex.weekId.toUpperCase()} · Toplam {filtered.length} Örnek
              </span>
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
                  <span>{ex.weekId.toUpperCase()} · Çözümlü Örnek</span>
                  <button
                    type="button"
                    onClick={() => onPeekSlide(ex.pdfFile, ex.pdfLabel, ex.slideNum, ex.weekId)}
                    className="inline-flex items-center gap-1 text-[#09251C] hover:underline"
                  >
                    <BookOpen className="h-3 w-3" />
                    {ex.pdfLabel} · s.{ex.slideNum}
                  </button>
                </div>
                <h2 className="text-[15px] font-extrabold leading-snug text-[#09251C] [overflow-wrap:anywhere] sm:text-base">
                  {ex.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{ex.problem}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Code / Pseudo */}
                <div className="min-w-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 lg:col-span-6">
                  <div className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-bold text-[#F3D2AF]">
                    <Code2 className="h-3.5 w-3.5" />
                    Çözüm Kodu / Sözde Kod
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                    {ex.codeOrPseudo}
                  </pre>
                </div>

                {/* Output & Steps */}
                <div className="min-w-0 space-y-3 lg:col-span-6">
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5 text-emerald-300">
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                      <Terminal className="h-3.5 w-3.5" />
                      Beklenen Çıktı / Sonuç
                    </div>
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed">
                      {ex.expectedOutput}
                    </pre>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                    <div className="mb-2 text-xs font-extrabold uppercase tracking-wide text-emerald-900">
                      Adım Adım Çözüm Mantığı
                    </div>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-emerald-950">
                      {ex.stepByStepSolution.map((st, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                          <span>{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {ex.memoryHighlight && (
                    <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                      <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>
                        <strong>Bellek Notu:</strong> {ex.memoryHighlight}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {filtered.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                    disabled={safeIdx <= 0}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#09251C] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    {safeIdx > 0 ? `Örnek ${safeIdx}'e Dön` : 'Önceki Örnek'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((i) => Math.min(filtered.length - 1, i + 1))}
                    disabled={safeIdx >= filtered.length - 1}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#09251C] px-4 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {safeIdx < filtered.length - 1 ? `Örnek ${safeIdx + 2}'ye Geç` : 'Sonraki Örnek'}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
};
