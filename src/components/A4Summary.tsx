import React, { useMemo } from 'react';
import { Printer } from 'lucide-react';
import { WeekModule } from '../types/course';
import { WEEKS } from '../data/bm103Data';
import { trackClarityEvent } from '../utils/analytics';
import { HorizontalA4Page, HorizontalA4Pager } from './SwipeDeckPrimitives';

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

interface A4SheetProps {
  week: WeekModule;
  sectionsSubset?: WeekModule['summaryA4'];
  pageSubtitle?: string;
}

export const A4Sheet: React.FC<A4SheetProps> = ({ week, sectionsSubset, pageSubtitle }) => {
  const sections = sectionsSubset || week.summaryA4;
  return (
    <article className="a4-sheet mx-auto w-full max-w-[min(210mm,100%)] overflow-hidden rounded-xl border border-slate-300 bg-white p-4 text-[#111827] shadow-sm sm:p-8">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#09251C] pb-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wide text-[#A55704] [overflow-wrap:anywhere]">
            BM103 Bilgisayar Mühendisliğinin Temelleri · {week.tag}
            {pageSubtitle ? ` · ${pageSubtitle}` : ''}
          </div>
          <h2 className="text-lg font-extrabold text-[#09251C] [overflow-wrap:anywhere]">
            {week.title} — Nokta Atışı Özet
          </h2>
        </div>
        <div className="min-w-0 text-left text-xs text-slate-600 sm:text-right">
          <div>Doç. Dr. Feyza YILDIRIM OKAY</div>
          <div className="[overflow-wrap:anywhere]">Kaynak: {week.pdfName}</div>
        </div>
      </header>

      <div className="a4-cols grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        {sections.map((sec, idx) => (
          <section key={idx} className="a4-section min-w-0">
            <h3 className="mb-1.5 border-b border-slate-200 pb-1 text-sm font-bold text-[#A55704] [overflow-wrap:anywhere]">
              {sec.h}
            </h3>
            <ul className="list-disc space-y-1 pl-4 text-[13px] leading-snug text-slate-800 [overflow-wrap:anywhere]">
              {sec.items.map((item, iIdx) => (
                <li key={iIdx} className="min-w-0">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
};

export const WeekA4View: React.FC<{ week: WeekModule }> = ({ week }) => {
  const sectionGroups = useMemo(() => chunkArray(week.summaryA4, 2), [week.summaryA4]);
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      sectionGroups.map((group, idx) => ({
        id: `${week.id}-a4-p-${idx}`,
        label: `${week.tag} · Bölüm ${idx + 1}/${sectionGroups.length}`,
        content: (
          <A4Sheet
            week={week}
            sectionsSubset={group}
            pageSubtitle={`Sayfa ${idx + 1}/${sectionGroups.length}`}
          />
        ),
      })),
    [week, sectionGroups]
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <div>
          <h3 className="text-base font-bold text-[#09251C]">
            A4 Yazdırılabilir / PDF Özet Modu
          </h3>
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
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#A55704] px-4 py-2 text-xs sm:text-sm font-bold text-[#F8EADC] transition-colors hover:bg-[#894603] whitespace-nowrap"
        >
          <Printer className="h-4 w-4" />
          A4 Yazdır / PDF Kaydet
        </button>
      </div>

      <HorizontalA4Pager pages={pages} resetKey={week.id} />

      <div className="print-only-container hidden print:block">
        <A4Sheet week={week} />
      </div>
    </div>
  );
};

export const AllA4View: React.FC = () => {
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      WEEKS.map((w) => ({
        id: `all-a4-${w.id}`,
        label: `${w.tag} — ${w.title}`,
        content: <A4Sheet week={w} />,
      })),
    []
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-[#09251C]">
            Tüm Haftaların Kapsamlı A4 Özet Paketi
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Hafta 1–{WEEKS.length} özetlerini yan yana kaydırarak inceleyin veya tek seferde A4 PDF çıktısı alın.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            trackClarityEvent('a4_ozet_indirildi');
            window.print();
          }}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#A55704] px-4 py-2 text-xs sm:text-sm font-bold text-[#F8EADC] transition-colors hover:bg-[#894603] whitespace-nowrap"
        >
          <Printer className="h-4 w-4" />
          Tümünü A4 Yazdır / PDF Kaydet
        </button>
      </div>

      <HorizontalA4Pager pages={pages} resetKey="bm103-all-a4" />

      <div className="print-only-container hidden print:block space-y-6">
        {WEEKS.map((w, idx) => (
          <div key={w.id} className={idx > 0 ? 'a4-page-break' : ''}>
            <A4Sheet week={w} />
          </div>
        ))}
      </div>
    </div>
  );
};
