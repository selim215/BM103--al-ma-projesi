import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  FileText,
  BookOpen,
  Sparkles,
  Printer,
  Award,
  Loader2,
  ChevronDown,
  Youtube,
} from 'lucide-react';
import { CourseChoice } from '../types/bm101';
import {
  SearchNavigationTarget,
  SearchResultItem,
  SearchResultKind,
  getPdfIndexStatus,
  normalizeTurkish,
  searchCourseTopicsAndPdfs,
  startPdfFullTextIndexing,
  subscribePdfIndexUpdates,
} from '../utils/topicSearch';

interface SidebarTopicSearchProps {
  activeCourse: CourseChoice;
  onSelectResult: (target: SearchNavigationTarget) => void;
}

const COURSE_LABELS: Record<CourseChoice, string> = {
  bm103: 'BM103',
  bm101: 'BM101',
  mat101: 'MAT101',
  fiz103: 'FIZ103',
};

const COURSE_BADGE_CLASSES: Record<CourseChoice, string> = {
  bm103: 'bg-red-100 text-red-900 border-red-200',
  bm101: 'bg-sky-100 text-sky-900 border-sky-200',
  mat101: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  fiz103: 'bg-amber-100 text-amber-900 border-amber-200',
};

function renderKindIcon(kind: SearchResultKind) {
  switch (kind) {
    case 'topic':
      return <BookOpen className="h-3 w-3 shrink-0 text-accent" />;
    case 'hap':
      return <Sparkles className="h-3 w-3 shrink-0 text-accent" />;
    case 'a4':
      return <Printer className="h-3 w-3 shrink-0 text-ink" />;
    case 'exam':
      return <Award className="h-3 w-3 shrink-0 text-emerald-700" />;
    case 'video':
      return <Youtube className="h-3 w-3 shrink-0 text-red-600" />;
    default:
      return <FileText className="h-3 w-3 shrink-0 text-ink" />;
  }
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const normQ = normalizeTurkish(query);
  if (!text || !normQ) return <>{text}</>;
  const tokens = Array.from(new Set(normQ.split(/\s+/).filter((t) => t.length >= 2)));
  if (tokens.length === 0) return <>{text}</>;

  // Map normalized indices back to original string characters 1:1 (Turkish single-char fold preserves length except whitespace collapse)
  // Build a char-level normalized representation matching text length
  const foldedChars = Array.from(text).map((ch) =>
    ch
      .toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/â/g, 'a')
      .replace(/î/g, 'i')
      .replace(/û/g, 'u')
  );
  const folded = foldedChars.join('');

  const ranges: Array<[number, number]> = [];
  for (const tok of tokens) {
    let startAt = 0;
    while (startAt < folded.length) {
      const idx = folded.indexOf(tok, startAt);
      if (idx === -1) break;
      ranges.push([idx, idx + tok.length]);
      startAt = idx + tok.length;
    }
  }

  if (ranges.length === 0) return <>{text}</>;

  ranges.sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [];
  for (const r of ranges) {
    if (merged.length === 0 || r[0] > merged[merged.length - 1][1]) {
      merged.push([...r]);
    } else {
      merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], r[1]);
    }
  }

  const chars = Array.from(text);
  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  merged.forEach(([s, e], i) => {
    if (s > cursor) {
      nodes.push(<span key={`t-${i}`}>{chars.slice(cursor, s).join('')}</span>);
    }
    nodes.push(
      <mark
        key={`m-${i}`}
        className="rounded-xs bg-accent-100/80 px-0.5 font-bold text-ink"
      >
        {chars.slice(s, e).join('')}
      </mark>
    );
    cursor = e;
  });

  if (cursor < chars.length) {
    nodes.push(<span key="tail">{chars.slice(cursor).join('')}</span>);
  }

  return <>{nodes}</>;
}

export const SidebarTopicSearch: React.FC<SidebarTopicSearchProps> = ({
  activeCourse,
  onSelectResult,
}) => {
  const [query, setQuery] = useState<string>('');
  const [scope, setScope] = useState<'active' | 'all'>('active');
  const [open, setOpen] = useState<boolean>(false);
  const [pdfVersion, setPdfVersion] = useState<number>(0);
  const [pdfStatus, setPdfStatus] = useState(() => getPdfIndexStatus());
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsub = subscribePdfIndexUpdates(() => {
      setPdfVersion((v) => v + 1);
      setPdfStatus(getPdfIndexStatus());
    });
    return unsub;
  }, []);

  const handleActivateIndexing = () => {
    startPdfFullTextIndexing(activeCourse);
    setPdfStatus(getPdfIndexStatus());
  };

  const results: SearchResultItem[] = useMemo(() => {
    // Depend on pdfVersion so newly extracted PDF pages refresh results live
    void pdfVersion;
    if (!query.trim()) return [];
    return searchCourseTopicsAndPdfs(
      query,
      scope === 'active' ? activeCourse : 'all',
      32
    );
  }, [query, scope, activeCourse, pdfVersion]);

  const hasQuery = query.trim().length > 0;

  return (
    <div className="space-y-2.5">
      {/* Header + Scope Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={`sidebar-topic-search-${activeCourse}`}
          className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-muted"
        >
          Konu arama
        </label>

        <div
          className="inline-flex rounded-full border border-line p-0.5 text-[11px] font-medium"
          role="group"
          aria-label="Arama kapsamı"
        >
          <button
            type="button"
            onClick={() => {
              setScope('active');
              if (hasQuery) setOpen(true);
            }}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              scope === 'active'
                ? 'bg-ink text-paper'
                : 'text-ink/70 hover:text-ink'
            }`}
          >
            {COURSE_LABELS[activeCourse]}
          </button>
          <button
            type="button"
            onClick={() => {
              setScope('all');
              handleActivateIndexing();
              if (hasQuery) setOpen(true);
            }}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              scope === 'all'
                ? 'bg-ink text-paper'
                : 'text-ink/70 hover:text-ink'
            }`}
          >
            Tüm Dersler
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          ref={inputRef}
          id={`sidebar-topic-search-${activeCourse}`}
          type="text"
          value={query}
          onFocus={() => {
            handleActivateIndexing();
            if (hasQuery) setOpen(true);
          }}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (val.trim().length >= 1) {
              handleActivateIndexing();
              setOpen(true);
            } else {
              setOpen(false);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              if (open) {
                setOpen(false);
              } else if (hasQuery) {
                setQuery('');
              }
              inputRef.current?.blur();
            }
          }}
          placeholder="Başlık veya PDF içeriği ara..."
          className="h-11 w-full rounded-full border border-ink/25 bg-paper pl-9 pr-8 text-[14px] text-ink placeholder:text-muted focus:border-ink focus:outline-none"
        />
        {hasQuery && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
              inputRef.current?.focus();
            }}
            aria-label="Aramayı temizle"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-paper-2 hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Collapsed Quick Reopen Bar */}
      {hasQuery && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-2 flex w-full items-center justify-between rounded-md border border-accent/30 bg-accent-50/60 px-2.5 py-1.5 text-[11px] font-bold text-accent-deeper hover:bg-accent-100/55"
        >
          <span className="truncate">
            &ldquo;{query.trim()}&rdquo; · {results.length} sonuç
          </span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0" />
        </button>
      )}

      {/* Results Drawer */}
      {hasQuery && open && (
        <div className="mt-2.5 overflow-hidden rounded-lg border border-ink/15 bg-paper">
          {/* Status Header */}
          <div className="flex items-center justify-between gap-2 border-b border-ink/10 bg-paper-2 px-2.5 py-1.5 text-[10px] font-bold text-ink/80">
            <span className="flex items-center gap-1.5">
              {pdfStatus.isIndexing ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin text-accent" />
                  <span>
                    PDF taranıyor ({pdfStatus.done}/{pdfStatus.total}) · {results.length} sonuç
                  </span>
                </>
              ) : (
                <span>
                  {results.length} eşleşme
                  {pdfStatus.done > 0 ? ` (${pdfStatus.done} PDF dahil)` : ''}
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded px-1 text-[10px] font-bold text-ink/70 hover:bg-white hover:text-ink"
            >
              Gizle
            </button>
          </div>

          {/* Scrollable Matches */}
          <div className="sidebar-scroll max-h-[320px] divide-y divide-ink/10 overflow-y-auto">
            {results.length === 0 ? (
              <div className="p-3 text-center text-xs text-slate-500">
                {pdfStatus.isIndexing
                  ? 'PDF sayfaları taranıyor, lütfen bekleyin...'
                  : scope === 'active'
                  ? `${COURSE_LABELS[activeCourse]} içinde eşleşme bulunamadı. "Tüm Dersler" ile arayabilirsiniz.`
                  : 'Eşleşen konu başlığı veya PDF içeriği bulunamadı.'}
              </div>
            ) : (
              results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onSelectResult(item.nav);
                  }}
                  className="block w-full bg-white/80 px-2.5 py-2 text-left transition-colors hover:bg-accent-50/65"
                >
                  <div className="flex flex-wrap items-center gap-1 text-[10px] font-bold">
                    {scope === 'all' && (
                      <span
                        className={`rounded border px-1 py-0.5 ${COURSE_BADGE_CLASSES[item.course]}`}
                      >
                        {COURSE_LABELS[item.course]}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 rounded bg-paper-2 px-1.5 py-0.5 text-ink">
                      {renderKindIcon(item.kind)}
                      {item.badge}
                    </span>
                    <span className="truncate text-slate-500 font-medium">
                      {item.subtitle}
                    </span>
                  </div>

                  <div className="mt-1 line-clamp-2 text-xs font-bold leading-snug text-ink">
                    <HighlightedText text={item.title} query={query} />
                  </div>

                  {item.snippet && (
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-600">
                      <HighlightedText text={item.snippet} query={query} />
                    </p>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
