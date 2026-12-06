import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, CheckCircle2, FileText, Atom, ExternalLink } from 'lucide-react';
import { bt, Fiz103Lang, FIZ103Module } from '../types/fiz103';
import {
  FIZ103_MODULES,
  SERWAY_PDF_FILE,
  SERWAY_PDF_LABEL,
  SERWAY_TOTAL_PAGES,
} from '../data/fiz103Modules';
import { resolvePdfOpenUrl } from '../utils/pdfLoader';
import { PdfSlidePreview } from './PdfSlidePreview';
import { MathText, WrappingFormulaList } from './MathText';

interface FIZ103ModuleSlideReaderProps {
  module: FIZ103Module;
  lang: Fiz103Lang;
  slideIdx: number;
  onChangeSlideIdx: (idx: number) => void;
}

export const FIZ103ModuleSlideReader: React.FC<FIZ103ModuleSlideReaderProps> = ({
  module,
  lang,
  slideIdx,
  onChangeSlideIdx,
}) => {
  const isEn = lang === 'en';
  const safeIdx = Math.min(Math.max(0, slideIdx), Math.max(0, module.slides.length - 1));
  const slide = module.slides[safeIdx];

  if (!slide) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        {isEn ? 'No PDF slides found for this module.' : 'Bu modül için PDF sayfası bulunamadı.'}
      </div>
    );
  }

  const localPage = Math.max(1, slide.n - (module.pageOffset ?? 0));
  const chapterOpenUrl = resolvePdfOpenUrl(module.pdfUrl, localPage);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="mb-4 flex flex-col items-center gap-3 border-b border-slate-200 pb-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-[#09251C]">
            {bt(module.tag, lang)} — {isEn ? 'Serway Textbook (PDF + Side-by-Side Notes)' : 'Serway Ders Kitabı (PDF + Yan Yana Açıklama)'}
          </h2>
          <p className="text-xs text-slate-500">
            {isEn ? 'Source' : 'Kaynak'}: {module.pdfFile} ({module.pageRange}) · {isEn ? 'Showing' : 'Gösterilen'}: {safeIdx + 1} / {module.slides.length}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-center gap-2">
          <a
            href={chapterOpenUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-[#FAF6F0] px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-[#F8EADC]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
            {isEn ? 'Open PDF' : "PDF'i Aç"}
          </a>
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => onChangeSlideIdx(safeIdx - 1)}
            className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            {isEn ? 'Previous' : 'Önceki'}
          </button>
          <button
            type="button"
            disabled={safeIdx >= module.slides.length - 1}
            onClick={() => onChangeSlideIdx(safeIdx + 1)}
            className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-lg bg-[#09251C] px-3.5 py-1.5 text-xs font-semibold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isEn ? 'Next' : 'Sonraki'}
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap justify-center gap-1.5 sm:justify-start">
        {module.slides.map((s, idx) => {
          const isAfter = Boolean(s.afterMidterm) || module.midtermScope === 'after-midterm';
          return (
            <button
              key={`${module.id}-slide-${s.n}-${idx}`}
              type="button"
              onClick={() => onChangeSlideIdx(idx)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                idx === safeIdx
                  ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                  : s.isMidtermCutoff
                  ? 'border-amber-400 bg-amber-50 text-amber-950 hover:bg-amber-100'
                  : s.isExcludedFromMidterm
                  ? 'border-red-300 bg-red-50 text-red-800 hover:bg-red-100'
                  : isAfter
                  ? 'border-dashed border-slate-300 bg-slate-100 text-slate-600 hover:bg-slate-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
              }`}
            >
              <span>{isEn ? `p.${s.n}` : `s.${s.n}`}</span>
              {s.isMidtermCutoff && (
                <span className="font-sans text-[10px] font-extrabold text-amber-700">
                  {isEn ? '(Midterm Cutoff)' : '(Vize Son)'}
                </span>
              )}
              {s.isExcludedFromMidterm && (
                <span className="font-sans text-[10px] font-extrabold text-red-700">
                  {isEn ? '(Excluded)' : '(Dahil Değil)'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-xl border border-[#09251C]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-4 border-[#A55704] bg-[#09251C] px-5 py-3.5 text-[#F8EADC]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#F3D2AF]">
              <span>
                {bt(module.chapterLabel, lang)} · {SERWAY_PDF_LABEL} · {isEn ? 'Page' : 'Sayfa'} {slide.n}
              </span>
              {slide.isMidtermCutoff && (
                <span className="rounded bg-amber-400/25 px-2 py-0.5 text-[10px] font-extrabold text-amber-200">
                  {isEn ? 'MIDTERM FINAL TOPIC' : 'VİZE SON KONUSU'}
                </span>
              )}
              {slide.isExcludedFromMidterm ? (
                <span className="rounded bg-red-500/35 px-2 py-0.5 text-[10px] font-bold text-red-100">
                  {isEn ? 'Not on Midterm' : 'Vize Kapsamı Dışı'}
                </span>
              ) : slide.afterMidterm || module.midtermScope === 'after-midterm' ? (
                <span className="rounded bg-slate-500/40 px-2 py-0.5 text-[10px] font-bold text-slate-200">
                  Final
                </span>
              ) : (
                <span className="rounded bg-emerald-500/25 px-2 py-0.5 text-[10px] font-bold text-emerald-200">
                  {isEn ? 'Midterm' : 'Vize'}
                </span>
              )}
            </div>
            <strong className="block text-base font-bold [overflow-wrap:anywhere]">
              <MathText text={bt(slide.t, lang)} />
            </strong>
          </div>
          <span className="shrink-0 font-mono text-xs text-[#F3D2AF]/85">
            {isEn ? `p.${slide.n}` : `s.${slide.n}`} / {SERWAY_TOTAL_PAGES}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 bg-white p-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <PdfSlidePreview
              pdfFile={module.pdfUrl}
              pageNumber={localPage}
              openUrl={chapterOpenUrl}
              pageDisplay={isEn ? `p.${slide.n}` : `s.${slide.n}`}
              pdfLabel={`${bt(module.chapterLabel, lang)} (${module.pdfFile})`}
              caption={
                slide.visualCaption
                  ? bt(slide.visualCaption, lang)
                  : `${SERWAY_PDF_LABEL} · ${isEn ? 'Page' : 'Sayfa'} ${slide.n}`
              }
            />
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#09251C]">
                <FileText className="h-3.5 w-3.5 text-[#A55704]" />
                {isEn ? 'Concept Notes & Explanation' : 'Not & Kavram Açıklaması'}
              </div>
              <div className="text-sm leading-relaxed text-slate-800">
                <MathText text={bt(slide.explanation, lang)} />
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="mb-2 text-xs font-extrabold uppercase tracking-wide text-emerald-900">
                {isEn ? 'Exam Summary Points' : 'Sayfa Sınav Özeti'}
              </div>
              <ul className="space-y-1.5 text-sm text-emerald-950">
                {slide.summaryPoints.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span className="min-w-0">
                      <MathText text={bt(pt, lang)} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {slide.keyFormula && (
              <div className="rounded-xl border border-[#09251C] bg-[#09251C] p-4 text-[#F8EADC]">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#F3D2AF]">
                  <Atom className="h-3.5 w-3.5" />
                  {isEn ? 'Critical Formula / Relation' : 'Kritik Formül / Özdeşlik'}
                </div>
                <WrappingFormulaList formula={slide.keyFormula} className="text-[#F8EADC]" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

interface FIZ103AllSlidesViewProps {
  lang: Fiz103Lang;
  selectedModuleId: string;
  selectedSlideIdx: number;
  directPageNum?: number;
  onSelectModule: (moduleId: string) => void;
  onSelectSlideIdx: (idx: number) => void;
}

export const FIZ103AllSlidesView: React.FC<FIZ103AllSlidesViewProps> = ({
  lang,
  selectedModuleId,
  selectedSlideIdx,
  directPageNum,
  onSelectModule,
  onSelectSlideIdx,
}) => {
  const isEn = lang === 'en';
  const [searchQuery, setSearchQuery] = useState('');
  const [rawBrowserOpen, setRawBrowserOpen] = useState<boolean>(!!directPageNum);
  const [rawPageNum, setRawPageNum] = useState<number>(directPageNum || 1);

  useEffect(() => {
    if (directPageNum) {
      setRawPageNum(directPageNum);
      setRawBrowserOpen(true);
    }
  }, [directPageNum]);

  const activeModule = FIZ103_MODULES.find((m) => m.id === selectedModuleId) || FIZ103_MODULES[0];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return [];
    const results: Array<{ mod: FIZ103Module; slideIdx: number; page: number; title: string }> = [];
    FIZ103_MODULES.forEach((mod) => {
      mod.slides.forEach((s, idx) => {
        const plain = `${s.t.tr} ${s.t.en} ${s.explanation.tr} ${s.explanation.en} ${s.summaryPoints
          .map((p) => `${p.tr} ${p.en}`)
          .join(' ')} ${mod.title.tr} ${mod.title.en}`.toLocaleLowerCase('tr-TR');
        if (plain.includes(q)) {
          results.push({ mod, slideIdx: idx, page: s.n, title: bt(s.t, lang) });
        }
      });
    });
    return results;
  }, [searchQuery, lang]);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[#09251C]">
              {isEn
                ? 'FIZ103 Serway Textbook Archive (246 Pages · Ch. 1–7)'
                : 'FIZ103 Serway Kitap Arşivi (246 Sayfa · Bölüm 1–7)'}
            </h1>
            <p className="text-sm text-slate-600">
              {isEn
                ? 'Browse key Serway Physics I midterm sections with side-by-side summaries, or jump directly to any of the 246 PDF pages.'
                : 'Serway Fizik I vize kapsamındaki kritik sayfaları yan yana özetlerle inceleyin veya 246 sayfalık kitabın istediğiniz sayfasını doğrudan açın.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRawBrowserOpen((v) => !v)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
              rawBrowserOpen
                ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                : 'border-slate-300 bg-[#FAF6F0] text-[#09251C] hover:bg-[#F5ECE0]'
            }`}
          >
            {rawBrowserOpen
              ? isEn
                ? 'Back to Module Summaries'
                : 'Modül Özetli Görünüme Dön'
              : isEn
              ? 'Open Any of 246 Pages'
              : '246 Sayfadan İstediğin Sayfayı Aç'}
          </button>
        </div>

        {!rawBrowserOpen ? (
          <>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {FIZ103_MODULES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onSelectModule(m.id);
                      onSelectSlideIdx(0);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      m.id === activeModule.id
                        ? 'bg-[#09251C] text-[#F8EADC]'
                        : 'bg-[#F5ECE0] text-[#09251C] hover:bg-[#F3D2AF]/50'
                    }`}
                  >
                    {bt(m.tag, lang)} ({m.pageRange})
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? 'Search (Newton, Projectile, Work)...' : 'Ara (Boyut, Eğik Atış, Yay, Sürtünme)...'}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#09251C] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {searchQuery.trim() !== '' && (
              <div className="mt-4 rounded-lg border border-slate-200 bg-[#FAF6F0] p-4">
                <div className="mb-2 text-xs font-bold text-slate-600">
                  {isEn ? 'Results' : 'Sonuçlar'} ({searchResults.length})
                </div>
                {searchResults.length === 0 ? (
                  <div className="text-sm text-slate-500">
                    {isEn ? 'No matching page found.' : 'Eşleşen sayfa bulunamadı.'}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {searchResults.map((res, idx) => (
                      <button
                        key={`${res.mod.id}-${res.page}-${idx}`}
                        type="button"
                        onClick={() => {
                          onSelectModule(res.mod.id);
                          onSelectSlideIdx(res.slideIdx);
                          setSearchQuery('');
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-left text-xs font-semibold text-[#09251C] hover:border-[#09251C]"
                      >
                        <span className="text-[#A55704]">
                          {bt(res.mod.tag, lang)} {isEn ? `p.${res.page}` : `s.${res.page}`}:
                        </span>{' '}
                        <MathText text={res.title} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="mt-4 space-y-4 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-slate-600">
                  {isEn
                    ? `Serway Direct Page Browser (1 – ${SERWAY_TOTAL_PAGES})`
                    : `Serway Doğrudan Sayfa Gezgini (1 – ${SERWAY_TOTAL_PAGES})`}
                </div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {[
                    { label: isEn ? 'Ch.1 Units (p.38)' : 'Ch.1 Ölçme (s.38)', page: 38 },
                    { label: isEn ? 'Ch.2 1D Motion (p.57)' : 'Ch.2 1B Hareket (s.57)', page: 57 },
                    { label: isEn ? 'Ch.3 Vectors (p.95)' : 'Ch.3 Vektörler (s.95)', page: 95 },
                    { label: isEn ? 'Ch.4 2D Motion (p.114)' : 'Ch.4 2B Hareket (s.114)', page: 114 },
                    { label: isEn ? 'Ch.5 Newton (p.147)' : 'Ch.5 Newton (s.147)', page: 147 },
                    { label: isEn ? 'Ch.6 Circular (p.186)' : 'Ch.6 Dairesel (s.186)', page: 186 },
                    { label: isEn ? 'Ch.7 Work-PE (p.213)' : 'Ch.7 İş-Potansiyel (s.213)', page: 213 },
                  ].map((jump) => (
                    <button
                      key={jump.page}
                      type="button"
                      onClick={() => setRawPageNum(jump.page)}
                      className="rounded border border-slate-300 bg-slate-50 px-2 py-1 text-[11px] font-bold text-[#09251C] hover:bg-slate-100"
                    >
                      {jump.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={rawPageNum <= 1}
                  onClick={() => setRawPageNum((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#09251C] disabled:opacity-40"
                >
                  &lt; {isEn ? 'Prev' : 'Önceki'}
                </button>
                <input
                  type="number"
                  min={1}
                  max={SERWAY_TOTAL_PAGES}
                  value={rawPageNum}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10) || 1;
                    setRawPageNum(Math.min(Math.max(1, val), SERWAY_TOTAL_PAGES));
                  }}
                  className="w-20 rounded-lg border border-slate-300 px-2 py-2 text-center font-mono text-sm font-bold text-[#09251C]"
                />
                <button
                  type="button"
                  disabled={rawPageNum >= SERWAY_TOTAL_PAGES}
                  onClick={() => setRawPageNum((p) => Math.min(SERWAY_TOTAL_PAGES, p + 1))}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#09251C] disabled:opacity-40"
                >
                  {isEn ? 'Next' : 'Sonraki'} &gt;
                </button>
                <a
                  href={resolvePdfOpenUrl(SERWAY_PDF_FILE, rawPageNum)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-[#FAF6F0] px-3 py-2 text-xs font-bold text-[#09251C] hover:bg-[#F8EADC]"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
                  {isEn ? 'Open PDF' : "PDF'i Aç"}
                </a>
              </div>
            </div>

            <PdfSlidePreview
              pdfFile={SERWAY_PDF_FILE}
              pageNumber={rawPageNum}
              openUrl={resolvePdfOpenUrl(SERWAY_PDF_FILE, rawPageNum)}
              pdfLabel={SERWAY_PDF_LABEL}
              caption={`${SERWAY_PDF_LABEL} · ${isEn ? 'Page' : 'Sayfa'} ${rawPageNum} / ${SERWAY_TOTAL_PAGES}`}
            />
          </div>
        )}
      </div>

      {!rawBrowserOpen && (
        <FIZ103ModuleSlideReader
          module={activeModule}
          lang={lang}
          slideIdx={selectedSlideIdx}
          onChangeSlideIdx={onSelectSlideIdx}
        />
      )}
    </div>
  );
};
