import React, { useEffect, useState } from 'react';
import { Maximize2, X, FileImage, Loader2, ExternalLink } from 'lucide-react';
import { loadPdfPage, resolvePdfOpenUrl } from '../utils/pdfLoader';

// Caches rendered page images in memory across slide navigation
const pageImageCache = new Map<string, string>();

async function renderPdfPageToDataUrl(pdfFile: string, pageNumber: number): Promise<string> {
  const key = `${pdfFile}#${pageNumber}`;
  const cached = pageImageCache.get(key);
  if (cached) return cached;

  const page = await loadPdfPage(pdfFile, pageNumber);
  const viewport = page.getViewport({ scale: 1.75 });

  const canvas = document.createElement('canvas');
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);

  await page.render({
    canvas,
    viewport,
  }).promise;

  const dataUrl = canvas.toDataURL('image/png');
  pageImageCache.set(key, dataUrl);
  return dataUrl;
}

interface PdfSlidePreviewProps {
  pdfFile: string;
  pageNumber: number;
  openUrl?: string;
  pageDisplay?: string;
  caption?: string;
  pdfLabel?: string;
  compact?: boolean;
}

export const PdfSlidePreview: React.FC<PdfSlidePreviewProps> = ({
  pdfFile,
  pageNumber,
  openUrl,
  pageDisplay,
  caption,
  pdfLabel,
  compact = false,
}) => {
  const [imgSrc, setImgSrc] = useState<string | null>(() => {
    return pageImageCache.get(`${pdfFile}#${pageNumber}`) || null;
  });
  const [loading, setLoading] = useState<boolean>(!imgSrc);
  const [error, setError] = useState<boolean>(false);
  const [zoomOpen, setZoomOpen] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState<number>(0);

  const externalUrl = openUrl || resolvePdfOpenUrl(pdfFile, pageNumber);
  const shownPageText = pageDisplay || `Sayfa ${pageNumber}`;

  useEffect(() => {
    let active = true;
    const key = `${pdfFile}#${pageNumber}`;
    const existing = pageImageCache.get(key);
    if (existing) {
      setImgSrc(existing);
      setLoading(false);
      setError(false);
      return;
    }

    setLoading(true);
    setError(false);

    renderPdfPageToDataUrl(pdfFile, pageNumber)
      .then((url) => {
        if (!active) return;
        setImgSrc(url);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pdfFile, pageNumber, retryCount]);

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#FAF6F0]">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#FAF6F0] px-3 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-1.5 font-semibold text-[#09251C]">
            <FileImage className="h-3.5 w-3.5 shrink-0 text-[#A55704]" />
            <span className="truncate">
              {pdfLabel || pdfFile} · {shownPageText}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-bold text-[#09251C] hover:bg-[#F8EADC]"
              title="PDF dosyasını yeni sekmede aç"
            >
              <ExternalLink className="h-3 w-3 text-[#A55704]" />
              <span>PDF&apos;i Aç</span>
            </a>
            {imgSrc && (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-bold text-[#09251C] hover:bg-[#F8EADC]"
              >
                <Maximize2 className="h-3 w-3" />
                Büyüt
              </button>
            )}
          </div>
        </div>

        <div
          className={`relative flex w-full items-center justify-center bg-white ${
            compact ? 'min-h-[190px]' : 'min-h-[260px]'
          }`}
        >
          {loading && (
            <div className="flex flex-col items-center gap-2 py-10 text-xs font-medium text-slate-500">
              <Loader2 className="h-5 w-5 animate-spin text-[#09251C]" />
              <span>Slayt görseli PDF&apos;den yükleniyor...</span>
            </div>
          )}

          {!loading && error && (
            <div className="flex flex-col items-center gap-3 p-6 text-center text-xs text-slate-500">
              <span>
                PDF sayfası önizlemesi şu an oluşturulamadı ({pdfLabel || pdfFile} · {shownPageText}).
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setRetryCount((c) => c + 1)}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
                >
                  Tekrar Dene
                </button>
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#09251C] px-3.5 py-1.5 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Yeni Sekmede Aç
                </a>
              </div>
            </div>
          )}

          {!loading && !error && imgSrc && (
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="group relative block w-full cursor-zoom-in focus:outline-none"
              title="Slaytı tam boyutta büyütmek için tıklayın"
            >
              <img
                src={imgSrc}
                alt={caption || `${pdfLabel || pdfFile} ${shownPageText}`}
                className="mx-auto block h-auto max-h-[460px] w-full object-contain"
              />
            </button>
          )}
        </div>

        {caption && (
          <div className="border-t border-slate-200 bg-[#FAF6F0] px-3 py-2 text-[11px] font-medium text-slate-600">
            {caption}
          </div>
        )}
      </div>

      {zoomOpen && imgSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-auto rounded-xl border border-slate-300 bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between gap-3 border-b border-slate-200 pb-2">
              <div className="text-sm font-bold text-[#09251C]">
                {pdfLabel || pdfFile} · {shownPageText} (Birebir Slayt Görünümü)
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-[#FAF6F0] px-2.5 py-1 text-xs font-bold text-[#09251C] hover:bg-[#F8EADC]"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
                  Yeni Sekmede Aç
                </a>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-100"
                  aria-label="Kapat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <img
              src={imgSrc}
              alt={caption || `${pdfLabel || pdfFile} ${shownPageText}`}
              className="mx-auto h-auto w-full rounded border border-slate-200 object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
};
