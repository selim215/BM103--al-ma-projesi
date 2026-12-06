import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export const R2_BASE_URL = 'https://pub-34ccf8649c48499cbcaf42ccaaa60caa.r2.dev';

export const GAZI_LOGO_FILE = 'Gazi__niversitesi_logo_2f2251a3.png';
export const GAZI_CAMPUS_PHOTO_FILE = '162286_132fd88d.jpg';

export const GAZI_LOGO_URL = `${R2_BASE_URL}/${GAZI_LOGO_FILE}`;
export const GAZI_CAMPUS_PHOTO_URL = `${R2_BASE_URL}/${GAZI_CAMPUS_PHOTO_FILE}`;

export const SERWAY_VIRTUAL_PDF_FILE = 'serway_ing_1-8__nite_c0fa08cc.pdf';
export const SERWAY_TOTAL_PAGES_COUNT = 246;

export function extractR2FileName(fileNameOrUrl: string): string {
  const trimmed = fileNameOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    const clean = trimmed.split('#')[0].split('?')[0];
    const lastSeg = clean.split('/').pop() || '';
    try {
      return decodeURIComponent(lastSeg);
    } catch {
      return lastSeg;
    }
  }
  return trimmed.replace(/^\/+/, '');
}

export function buildR2Url(fileNameOrUrl: string): string {
  const trimmed = fileNameOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('/assets/')) {
    return trimmed;
  }
  const cleanFile = trimmed.replace(/^\/+/, '');
  return `${R2_BASE_URL}/${encodeURIComponent(cleanFile)}`;
}

export function buildR2ProxyUrl(fileNameOrUrl: string): string {
  const fileName = extractR2FileName(fileNameOrUrl);
  return `/api/r2/${encodeURIComponent(fileName)}`;
}

export function handleR2ImageError(
  img: HTMLImageElement,
  fallbackFileNameOrUrl?: string
): void {
  if (img.dataset.r2FallbackTried === '1') return;
  img.dataset.r2FallbackTried = '1';
  const target = fallbackFileNameOrUrl || img.currentSrc || img.src;
  const proxyUrl = buildR2ProxyUrl(target);
  if (proxyUrl && img.src !== proxyUrl) {
    img.src = proxyUrl;
  }
}

export interface SerwayPdfChunk {
  file: string;
  url: string;
  start: number;
  end: number;
}

export const SERWAY_PDF_CHUNKS: SerwayPdfChunk[] = [
  { file: 'serway_p01.pdf', url: `${R2_BASE_URL}/serway_p01.pdf`, start: 1, end: 37 },
  { file: '01_Physics_and_Measurement.pdf', url: `${R2_BASE_URL}/01_Physics_and_Measurement.pdf`, start: 38, end: 56 },
  { file: '02_Motion_in_One_Dimension.pdf', url: `${R2_BASE_URL}/02_Motion_in_One_Dimension.pdf`, start: 57, end: 94 },
  { file: '03_Vectors.pdf', url: `${R2_BASE_URL}/03_Vectors.pdf`, start: 95, end: 113 },
  { file: '04_Motion_in_Two_Dimensions.pdf', url: `${R2_BASE_URL}/04_Motion_in_Two_Dimensions.pdf`, start: 114, end: 146 },
  { file: '05_Laws_of_Motion.pdf', url: `${R2_BASE_URL}/05_Laws_of_Motion.pdf`, start: 147, end: 185 },
  { file: '06_Circular_Motion.pdf', url: `${R2_BASE_URL}/06_Circular_Motion.pdf`, start: 186, end: 212 },
  { file: '07_Energy_of_a_System.pdf', url: `${R2_BASE_URL}/07_Energy_of_a_System.pdf`, start: 213, end: 246 },
];

export function resolveSerwayChunk(pageNumber: number): SerwayPdfChunk & { localPage: number } {
  const clamped = Math.min(Math.max(1, Math.round(pageNumber)), SERWAY_TOTAL_PAGES_COUNT);
  const chunk =
    SERWAY_PDF_CHUNKS.find((c) => clamped >= c.start && clamped <= c.end) ||
    SERWAY_PDF_CHUNKS[0];
  const localPage = Math.max(1, clamped - chunk.start + 1);
  return { ...chunk, localPage };
}

export function resolvePdfOpenUrl(pdfFileOrUrl: string, pageNumber?: number): string {
  if (pdfFileOrUrl === SERWAY_VIRTUAL_PDF_FILE) {
    const resolved = resolveSerwayChunk(pageNumber ?? 38);
    return pageNumber !== undefined ? `${resolved.url}#page=${resolved.localPage}` : resolved.url;
  }
  const baseUrl = buildR2Url(pdfFileOrUrl);
  if (pageNumber !== undefined) {
    const cleanPage = Math.max(1, Math.round(pageNumber));
    return `${baseUrl}#page=${cleanPage}`;
  }
  return baseUrl;
}

// Shared singleton cache of loaded PDF documents across preview and full-text search
const pdfDocCache = new Map<string, Promise<pdfjsLib.PDFDocumentProxy>>();

export async function loadPdfDocument(
  pdfFile: string,
  customUrl?: string
): Promise<pdfjsLib.PDFDocumentProxy> {
  const url = customUrl || buildR2Url(pdfFile);
  const cacheKey = url;
  if (!pdfDocCache.has(cacheKey)) {
    const loadingTask = pdfjsLib.getDocument({ url });
    const promise = loadingTask.promise.catch(async (err) => {
      if (!url.startsWith('/api/r2/')) {
        const proxyUrl = buildR2ProxyUrl(customUrl || pdfFile);
        try {
          return await pdfjsLib.getDocument({ url: proxyUrl }).promise;
        } catch {
          pdfDocCache.delete(cacheKey);
          throw err;
        }
      }
      pdfDocCache.delete(cacheKey);
      throw err;
    });
    pdfDocCache.set(cacheKey, promise);
  }
  return pdfDocCache.get(cacheKey)!;
}

export async function loadPdfPage(
  pdfFile: string,
  pageNumber: number
): Promise<pdfjsLib.PDFPageProxy> {
  if (pdfFile === SERWAY_VIRTUAL_PDF_FILE) {
    const chunk = resolveSerwayChunk(pageNumber);
    const doc = await loadPdfDocument(chunk.file, chunk.url);
    const localPage = Math.min(chunk.localPage, doc.numPages);
    return doc.getPage(localPage);
  }

  const pdfDoc = await loadPdfDocument(pdfFile);
  const clampedPage = Math.min(Math.max(1, Math.round(pageNumber)), pdfDoc.numPages);
  return pdfDoc.getPage(clampedPage);
}
