import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, ExternalLink, Search } from 'lucide-react';
import {
  BM101_PLAYLIST_VIDEOS,
  BM101_YOUTUBE_PLAYLIST_URL,
  BM101VideoGroup,
  BM101YoutubeVideoItem,
  bm101VideoWatchUrl,
} from '../data/bm101Youtube';
import { YoutubeLogoIcon } from './YoutubeVideoLink';

interface BM101VideoPlaylistViewProps {
  onNavigateToWeek: (weekId: string) => void;
  onBackToLearn: () => void;
}

type GroupFilter = 'all' | BM101VideoGroup;

export const BM101VideoPlaylistView: React.FC<BM101VideoPlaylistViewProps> = ({
  onNavigateToWeek,
  onBackToLearn,
}) => {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [search, setSearch] = useState('');

  const groupCounts = useMemo(() => {
    const counts: Record<BM101VideoGroup, number> = {
      temeller: 0,
      'kosul-dongu': 0,
      fonksiyonlar: 0,
      diziler: 0,
      isaretciler: 0,
      ileri: 0,
    };
    BM101_PLAYLIST_VIDEOS.forEach((v) => {
      counts[v.group] += 1;
    });
    return counts;
  }, []);

  const filteredVideos = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR');
    return BM101_PLAYLIST_VIDEOS.filter((v) => {
      if (groupFilter !== 'all' && v.group !== groupFilter) return false;
      if (!q) return true;
      return (
        v.title.toLocaleLowerCase('tr-TR').includes(q) ||
        v.topicLabel.toLocaleLowerCase('tr-TR').includes(q) ||
        String(v.order).includes(q)
      );
    });
  }, [groupFilter, search]);

  return (
    <div className="space-y-5">
      <section className="rounded-xl bg-[#09251C] p-6 text-[#F8EADC]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-bold text-[#F3D2AF]">
              <YoutubeLogoIcon className="h-4 w-4" />
              <span>BM101 · C PROGRAMLAMA VE ALGORİTMA MANTIĞI OYNATMA LİSTESİ</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              C Programlama Video Dersleri (130 Video · Fehmi Uyar)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#F8EADC]/80">
              C Programlama ve Algoritma Mantığı oynatma listesindeki tüm{' '}
              <strong>{BM101_PLAYLIST_VIDEOS.length} video</strong>, BM101 haftalık müfredatıyla
              (Temeller, Koşul &amp; Döngüler, Fonksiyonlar, Diziler, İşaretçiler &amp; Dinamik Bellek)
              eşleştirilmiştir.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onBackToLearn}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F3D2AF]/30 bg-white/10 px-3.5 py-2 text-xs font-bold text-[#F8EADC] hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Haftalık Derslere Dön
            </button>
            <a
              href={BM101_YOUTUBE_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#A55704] px-3.5 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#894603]"
            >
              <YoutubeLogoIcon className="h-3.5 w-3.5" />
              YouTube Oynatma Listesi
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-[#09251C]/10 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all' as GroupFilter, label: `Tümü (${BM101_PLAYLIST_VIDEOS.length})` },
              { id: 'temeller' as GroupFilter, label: `Temeller & G/Ç (${groupCounts.temeller})` },
              { id: 'kosul-dongu' as GroupFilter, label: `Koşul & Döngü (${groupCounts['kosul-dongu']})` },
              { id: 'fonksiyonlar' as GroupFilter, label: `Fonksiyonlar (${groupCounts.fonksiyonlar})` },
              { id: 'diziler' as GroupFilter, label: `Diziler (${groupCounts.diziler})` },
              { id: 'isaretciler' as GroupFilter, label: `İşaretçiler & Bellek (${groupCounts.isaretciler})` },
              { id: 'ileri' as GroupFilter, label: `İleri Konular (${groupCounts.ileri})` },
            ].map((tab) => {
              const active = groupFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGroupFilter(tab.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#09251C] text-[#F8EADC]'
                      : 'border border-slate-200 bg-[#FAF6F0] text-[#09251C] hover:bg-[#F3D2AF]/35'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Video veya konu başlığı ara..."
              className="w-full rounded-lg border border-slate-300 bg-[#FAF6F0] py-2 pl-9 pr-3 text-xs font-medium text-[#09251C] placeholder:text-slate-400 focus:border-[#09251C] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="space-y-2">
        {filteredVideos.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Arama kriterine uyan video bulunamadı.
          </div>
        ) : (
          filteredVideos.map((video) => (
            <BM101VideoRow
              key={`${video.order}-${video.id}`}
              video={video}
              onNavigateToWeek={onNavigateToWeek}
            />
          ))
        )}
      </section>
    </div>
  );
};

const BM101VideoRow: React.FC<{
  video: BM101YoutubeVideoItem;
  onNavigateToWeek: (weekId: string) => void;
}> = ({ video, onNavigateToWeek }) => {
  const url = bm101VideoWatchUrl(video.id);
  const isPointer = video.group === 'isaretciler';
  const isAdvanced = video.group === 'ileri';

  return (
    <div
      className={`flex flex-col justify-between gap-3 rounded-xl border px-4 py-3 transition-colors sm:flex-row sm:items-center ${
        isAdvanced
          ? 'border-slate-200 bg-[#FAF6F0]/70 hover:border-slate-300 hover:bg-white'
          : isPointer
          ? 'border-[#A55704]/30 bg-white hover:border-[#A55704]'
          : 'border-[#09251C]/15 bg-white hover:border-[#A55704]/50'
      }`}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          className={`mt-0.5 inline-flex min-w-[46px] shrink-0 items-center justify-center rounded-md px-2 py-1 font-mono text-xs font-extrabold ${
            isPointer
              ? 'bg-[#A55704] text-[#F8EADC]'
              : isAdvanced
              ? 'bg-slate-500 text-white'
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
              {video.topicLabel}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-slate-500">
              <Clock className="h-3 w-3" />
              {video.duration}
            </span>
            {isAdvanced && (
              <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                İleri C
              </span>
            )}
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
          <span>Videoyu İzle</span>
          <ExternalLink className="h-3 w-3 text-slate-500" />
        </a>

        <button
          type="button"
          onClick={() => onNavigateToWeek(video.weekId)}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#09251C]/20 bg-[#FAF6F0] px-3 py-1.5 text-xs font-bold text-[#09251C] transition-colors hover:bg-[#09251C] hover:text-[#F8EADC]"
        >
          <span>Haftaya Git</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};
