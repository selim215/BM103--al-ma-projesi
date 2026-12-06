import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Search } from 'lucide-react';
import {
  FIZ103_HILAL_PLAYLIST_URL,
  FIZ103_HILAL_VIDEOS,
  FIZ103_LECTURE_PLAYLIST_URL,
  FIZ103_LECTURE_VIDEOS,
  FIZ103PlaylistSource,
  FIZ103YoutubeVideo,
  fiz103VideoWatchUrl,
} from '../data/fiz103Youtube';
import { bt, Fiz103Lang } from '../types/fiz103';
import { YoutubeLogoIcon } from './YoutubeVideoLink';

interface FIZ103VideoPlaylistViewProps {
  lang: Fiz103Lang;
  onNavigateToTopic: (moduleId: string, serwayPage?: number) => void;
  onBackToLearn: () => void;
}

type SourceTab = 'all' | FIZ103PlaylistSource;
type ScopeFilter = 'all' | 'midterm' | 'final';

export const FIZ103VideoPlaylistView: React.FC<FIZ103VideoPlaylistViewProps> = ({
  lang,
  onNavigateToTopic,
  onBackToLearn,
}) => {
  const isEn = lang === 'en';
  const [sourceTab, setSourceTab] = useState<SourceTab>('all');
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all');
  const [search, setSearch] = useState('');

  const allVideos = useMemo(
    () => [...FIZ103_LECTURE_VIDEOS, ...FIZ103_HILAL_VIDEOS],
    []
  );

  const filteredVideos = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR');
    return allVideos.filter((v) => {
      if (sourceTab !== 'all' && v.source !== sourceTab) return false;
      if (scopeFilter === 'midterm' && v.scope === 'final') return false;
      if (scopeFilter === 'final' && v.scope !== 'final') return false;
      if (!q) return true;
      return (
        v.title.toLocaleLowerCase('tr-TR').includes(q) ||
        v.author.toLocaleLowerCase('tr-TR').includes(q) ||
        v.topicLabel.tr.toLocaleLowerCase('tr-TR').includes(q) ||
        v.topicLabel.en.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [allVideos, sourceTab, scopeFilter, search]);

  return (
    <div className="space-y-5">
      <section className="rounded-xl bg-[#09251C] p-6 text-[#F8EADC]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-bold text-[#F3D2AF]">
              <YoutubeLogoIcon className="h-4 w-4" />
              <span>
                {isEn
                  ? 'FIZ103 · ORDERED VIDEO LECTURES & EXTRA PROBLEM SOLVING'
                  : 'FIZ103 · KONU ANLATIMI & EKSTRA SORU ÇÖZÜM VİDEOLARI'}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {isEn
                ? 'Necati Çelik Lectures (31) & Hilal Küçük Extra Problems (63)'
                : 'Necati Çelik Konu Anlatımları (31) & Hilal Küçük Soru Çözümleri (63)'}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#F8EADC]/80">
              {isEn
                ? 'All 94 physics videos are mapped to Serway Ch. 1–7 midterm modules and tagged by midterm/final scope.'
                : 'Toplam 94 video Serway Bölüm 1–7 vize modülleriyle eşleştirilmiş ve Vize/Final kapsamına göre ayrılmıştır.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onBackToLearn}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F3D2AF]/30 bg-white/10 px-3.5 py-2 text-xs font-bold text-[#F8EADC] hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {isEn ? 'Back to Modules' : 'Konu Anlatımına Dön'}
            </button>
            <a
              href={FIZ103_LECTURE_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#A55704] px-3.5 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#894603]"
            >
              <YoutubeLogoIcon className="h-3.5 w-3.5" />
              Necati Çelik (31)
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={FIZ103_HILAL_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F3D2AF]/40 bg-white/10 px-3.5 py-2 text-xs font-bold text-[#F8EADC] hover:bg-white/20"
            >
              <YoutubeLogoIcon className="h-3.5 w-3.5" />
              Hilal Küçük (63)
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-[#09251C]/10 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {[
              {
                id: 'all' as SourceTab,
                label: isEn ? `All Playlists (${allVideos.length})` : `Tümü (${allVideos.length})`,
              },
              {
                id: 'necati-lectures' as SourceTab,
                label: isEn
                  ? `Necati Çelik Lectures (${FIZ103_LECTURE_VIDEOS.length})`
                  : `Necati Çelik Konu Anlatımı (${FIZ103_LECTURE_VIDEOS.length})`,
              },
              {
                id: 'hilal-extra' as SourceTab,
                label: isEn
                  ? `Hilal Küçük Extra Qs (${FIZ103_HILAL_VIDEOS.length})`
                  : `Hilal Küçük Ekstra Soru Çözümü (${FIZ103_HILAL_VIDEOS.length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSourceTab(tab.id)}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                  sourceTab === tab.id
                    ? 'bg-[#09251C] text-[#F8EADC]'
                    : 'border border-slate-200 bg-[#FAF6F0] text-[#09251C] hover:bg-[#F3D2AF]/35'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all' as ScopeFilter, label: isEn ? 'All Scope' : 'Tüm Kapsam' },
              { id: 'midterm' as ScopeFilter, label: isEn ? 'Midterm / Mixed' : 'Vize & Karma' },
              { id: 'final' as ScopeFilter, label: 'Final (Ch. 8–11)' },
            ].map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScopeFilter(sc.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  scopeFilter === sc.id
                    ? 'border-[#A55704] bg-[#A55704] text-[#F8EADC]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {sc.label}
              </button>
            ))}

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isEn ? 'Search video or topic...' : 'Video veya konu ara...'}
                className="w-full rounded-lg border border-slate-300 bg-[#FAF6F0] py-1.5 pl-9 pr-3 text-xs font-medium text-[#09251C] placeholder:text-slate-400 focus:border-[#09251C] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-2">
        {filteredVideos.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            {isEn ? 'No matching videos found.' : 'Arama kriterine uyan video bulunamadı.'}
          </div>
        ) : (
          filteredVideos.map((v) => (
            <VideoRow
              key={`${v.source}-${v.id}-${v.order}`}
              video={v}
              lang={lang}
              onNavigateToTopic={onNavigateToTopic}
            />
          ))
        )}
      </section>
    </div>
  );
};

const VideoRow: React.FC<{
  video: FIZ103YoutubeVideo;
  lang: Fiz103Lang;
  onNavigateToTopic: (moduleId: string, serwayPage?: number) => void;
}> = ({ video, lang, onNavigateToTopic }) => {
  const isEn = lang === 'en';
  const url = fiz103VideoWatchUrl(video.id, video.playlistId);
  const isFinal = video.scope === 'final';

  return (
    <div
      className={`flex flex-col justify-between gap-3 rounded-xl border px-4 py-3 transition-colors sm:flex-row sm:items-center ${
        isFinal
          ? 'border-slate-200 bg-[#FAF6F0]/70 hover:border-slate-300 hover:bg-white'
          : 'border-[#09251C]/15 bg-white hover:border-[#A55704]/50'
      }`}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          className={`mt-0.5 inline-flex min-w-[46px] shrink-0 items-center justify-center rounded-md px-2 py-1 font-mono text-xs font-extrabold ${
            video.source === 'hilal-extra'
              ? 'bg-[#A55704] text-[#F8EADC]'
              : isFinal
              ? 'bg-slate-400 text-white'
              : 'bg-[#09251C] text-[#F8EADC]'
          }`}
        >
          #{video.order}
        </span>

        <div className="min-w-0">
          <div className="text-sm font-bold leading-snug text-[#09251C] [overflow-wrap:anywhere]">
            {video.title}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="rounded bg-[#FAF6F0] px-2 py-0.5 font-semibold text-[#09251C]/80">
              {video.author} · {bt(video.topicLabel, lang)}
            </span>
            {video.serwayPage && (
              <span className="font-mono text-slate-500">
                Serway {isEn ? `p.${video.serwayPage}` : `s.${video.serwayPage}`}
              </span>
            )}
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                video.scope === 'final'
                  ? 'bg-slate-200 text-slate-600'
                  : video.scope === 'mixed'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {video.scope === 'final'
                ? 'Final'
                : video.scope === 'mixed'
                ? isEn
                  ? 'Midterm/Final'
                  : 'Karma'
                : isEn
                ? 'Midterm'
                : 'Vize'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-[#09251C] transition-colors hover:border-red-300 hover:bg-red-100"
        >
          <YoutubeLogoIcon className="h-3.5 w-3.5" />
          <span>{isEn ? 'Watch Video' : 'Videoyu İzle'}</span>
          <ExternalLink className="h-3 w-3 text-slate-500" />
        </a>

        <button
          type="button"
          onClick={() => onNavigateToTopic(video.moduleId, video.serwayPage)}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#09251C]/20 bg-[#FAF6F0] px-3 py-1.5 text-xs font-bold text-[#09251C] transition-colors hover:bg-[#09251C] hover:text-[#F8EADC]"
        >
          <span>{isEn ? 'Go to Module' : 'Konuya Git'}</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};
