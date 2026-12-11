import React from 'react';
import { withSheetPresence } from './shell/Presence';
import { X, Maximize2, ExternalLink } from 'lucide-react';
import { Fiz103Lang } from '../types/fiz103';
import { PdfSlidePreview } from './PdfSlidePreview';
import { resolvePdfOpenUrl } from '../utils/pdfLoader';

export interface FIZ103SlidePeekTarget {
  pdfFile: string;
  pdfLabel: string;
  slideNum: number;
  moduleId?: string;
}

interface FIZ103SlidePeekModalProps {
  peek: FIZ103SlidePeekTarget | null;
  lang: Fiz103Lang;
  onClose: () => void;
  onOpenFullReader?: (moduleId: string, pageNum: number) => void;
}

const FIZ103SlidePeekModalInner: React.FC<FIZ103SlidePeekModalProps> = ({
  peek,
  lang,
  onClose,
  onOpenFullReader,
}) => {
  if (!peek) return null;

  const isEn = lang === 'en';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b-2 border-accent bg-ink px-5 py-3.5 text-paper">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold text-mint">
              {isEn ? 'FIZ103 Source PDF Page' : 'FIZ103 Kaynak PDF Sayfası'}
            </div>
            <h3 className="truncate text-sm font-bold sm:text-base">
              {peek.pdfLabel} · {isEn ? 'Page' : 'Sayfa'} {peek.slideNum}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 p-1.5 text-white hover:bg-white/20"
            aria-label={isEn ? 'Close' : 'Kapat'}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto bg-paper p-4 sm:p-5">
          <PdfSlidePreview
            pdfFile={peek.pdfFile}
            pageNumber={peek.slideNum}
            pdfLabel={peek.pdfLabel}
            caption={
              isEn
                ? `${peek.pdfLabel} · Page ${peek.slideNum} exact page render`
                : `${peek.pdfLabel} · Sayfa ${peek.slideNum} birebir sayfa görüntüsü`
            }
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-200 bg-white px-4 py-3 sm:justify-end sm:px-5">
          <a
            href={resolvePdfOpenUrl(peek.pdfFile, peek.slideNum)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-paper px-3.5 py-2 text-xs font-bold text-ink hover:bg-accent-50"
          >
            <ExternalLink className="h-3.5 w-3.5 text-accent" />
            {isEn ? 'Open in New Tab' : 'Yeni Sekmede Aç'}
          </a>
          {peek.moduleId && onOpenFullReader && (
            <button
              type="button"
              onClick={() => {
                onOpenFullReader(peek.moduleId!, peek.slideNum);
                onClose();
              }}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-xs font-bold text-paper hover:bg-ink-2"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              {isEn ? 'Open in Serway Reader' : 'Serway Okuyucuda Aç'}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            {isEn ? 'Close' : 'Kapat'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const FIZ103SlidePeekModal = withSheetPresence(FIZ103SlidePeekModalInner, (p) => Boolean(p.peek), 'dialog');
