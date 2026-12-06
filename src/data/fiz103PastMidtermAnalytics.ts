import { BiText, bt, Fiz103Lang, FIZ103PastMidtermPaper } from '../types/fiz103';
import { FIZ103_PAST_MIDTERMS } from './fiz103PastMidterms';
import {
  FIZ103_HILAL_VIDEOS,
  FIZ103_LECTURE_PLAYLIST_URL,
  FIZ103_LECTURE_VIDEOS,
  fiz103VideoWatchUrl,
} from './fiz103Youtube';

export type Fiz103TopicId =
  | 'dimensions-units'
  | 'vector-ops'
  | 'polar-coords'
  | 'kinematics-1d-graphs'
  | 'kinematics-2d-deriv'
  | 'projectile-motion'
  | 'newton-inclines-blocks'
  | 'friction-statics'
  | 'circular-hill-curve'
  | 'conical-pendulum'
  | 'rotating-table-rotor'
  | 'work-fx-integral'
  | 'work-energy-theorem'
  | 'springs-elastic'
  | 'potential-force-ux'
  | 'power-avg';

export type Fiz103YearKey = '22-23' | '23-24' | '25-26' | '26-27' | '22-25-secki';

export type Fiz103FrequencyCategory = 'every-year' | 'frequent' | 'occasional' | 'single-year';

export interface Fiz103ResolvedVideo {
  id: string;
  orderLabel: string;
  author: string;
  title: string;
  topicLabel: string;
  url: string;
}

interface CanonicalFiz103Topic {
  id: Fiz103TopicId;
  title: BiText;
  shortModule: BiText;
  description: BiText;
  videoIds: string[];
}

export interface Fiz103PaperQuestionRef {
  num: number;
  idx: number;
  topicTag: string;
}

export interface Fiz103PaperTopicBreakdownItem {
  topicId: Fiz103TopicId;
  title: string;
  shortModule: string;
  description: string;
  originalTags: string[];
  questions: Fiz103PaperQuestionRef[];
  videos: Fiz103ResolvedVideo[];
}

export interface Fiz103PaperVideoItem extends Fiz103ResolvedVideo {
  matchedTopics: string[];
  questionNums: number[];
}

export interface Fiz103PaperTopicSummary {
  topics: Fiz103PaperTopicBreakdownItem[];
  allVideos: Fiz103PaperVideoItem[];
}

export interface Fiz103TopicStatRow {
  topicId: Fiz103TopicId;
  title: string;
  shortModule: string;
  description: string;
  yearsPresent: Record<Fiz103YearKey, boolean>;
  yearCounts: Record<Fiz103YearKey, number>;
  yearCount: number;
  totalQuestions: number;
  frequencyCategory: Fiz103FrequencyCategory;
  frequencyLabel: string;
  primaryVideo: Fiz103ResolvedVideo;
  videos: Fiz103ResolvedVideo[];
}

export interface Fiz103OverallTopicStats {
  years: { key: Fiz103YearKey; label: string; shortLabel: string }[];
  rows: Fiz103TopicStatRow[];
  summaryCounts: {
    totalTopics: number;
    everyYearCount: number;
    frequentOrOccasionalCount: number;
    singleYearCount: number;
  };
}

export const FIZ103_EXAM_YEARS: {
  key: Fiz103YearKey;
  label: BiText;
  shortLabel: BiText;
}[] = [
  { key: '22-23', label: { tr: '2022–2023 Vize', en: '2022–2023' }, shortLabel: { tr: '22–23', en: '22–23' } },
  { key: '23-24', label: { tr: '2023–2024 Vize', en: '2023–2024' }, shortLabel: { tr: '23–24', en: '23–24' } },
  { key: '25-26', label: { tr: '2025–2026 Vize', en: '2025–2026' }, shortLabel: { tr: '25–26', en: '25–26' } },
  { key: '26-27', label: { tr: '2026–2027 Vize', en: '2026–2027' }, shortLabel: { tr: '26–27', en: '26–27' } },
  {
    key: '22-25-secki',
    label: { tr: '2022–2025 Seçki', en: '2022–2025 Archive' },
    shortLabel: { tr: '22–25 Seçki', en: '22–25 Arch.' },
  },
];

const CANONICAL_FIZ103_TOPICS: CanonicalFiz103Topic[] = [
  {
    id: 'vector-ops',
    title: {
      tr: 'Vektör İşlemleri (Toplama/Çıkarma, Açı & Yer Değiştirme)',
      en: 'Vector Operations (Addition/Subtraction, Angle & Displacement)',
    },
    shortModule: { tr: 'Bölüm 3', en: 'Ch. 3' },
    description: {
      tr: 'Bileşenlere ayırma, ters vektör, bölgeye göre açı düzeltmesi ve çok aşamalı yer değiştirme.',
      en: 'Component resolution, quadrant angle checks, and multi-step net displacement.',
    },
    videoIds: ['6VAuyZd_j6c', '_S1gCNniTlQ'],
  },
  {
    id: 'polar-coords',
    title: {
      tr: 'Kutupsal Koordinatlar & Birim Vektör Dönüşümü',
      en: 'Polar Coordinates & Unit Vector Conversion',
    },
    shortModule: { tr: 'Bölüm 3', en: 'Ch. 3' },
    description: {
      tr: '(r, θ) koordinatlarından Kartezyene geçiş ve iki nokta arasındaki uzaklık.',
      en: 'Converting between (r, θ) and Cartesian unit vectors plus point distance.',
    },
    videoIds: ['6VAuyZd_j6c', 'KVK0NahdZNA'],
  },
  {
    id: 'kinematics-1d-graphs',
    title: {
      tr: '1D Kinematik, Grafikler (v–t, y–t), Fren & Düşey Atış',
      en: '1D Kinematics, Graphs (v–t, y–t), Braking & Vertical Throw',
    },
    shortModule: { tr: 'Bölüm 2', en: 'Ch. 2' },
    description: {
      tr: 'Sabit ivmeli denklemler, eğim/alan ile v–t & y–t grafikleri, tepki mesafesi ve düşey atış.',
      en: 'Constant-acceleration equations, v–t & y–t graph interpretation, reaction braking & free fall.',
    },
    videoIds: ['v5y6wcUvCMQ', 'WJQqHHSPNmM'],
  },
  {
    id: 'kinematics-2d-deriv',
    title: {
      tr: '2D Kinematik: Konum Türevi (dx/dt), Hız & İvme Vektörleri',
      en: '2D Kinematics: Position Derivatives, Velocity & Acceleration',
    },
    shortModule: { tr: 'Bölüm 4', en: 'Ch. 4' },
    description: {
      tr: 'x(t), y(t) türevleri ile anlık hız/ivme, yön değişiminde ortalama ivme ve 2D sabit ivme.',
      en: 'Instantaneous v/a from x(t), y(t) derivatives, average acceleration, and 2D constant acceleration.',
    },
    videoIds: ['YOAQGAef1Ak', '3mM73v1xRdE'],
  },
  {
    id: 'projectile-motion',
    title: {
      tr: 'Eğik & Yatay Atış (Tepe Noktası, Çarpma Sürati & Yükseklik)',
      en: 'Projectile & Horizontal Launch (Peak, Impact Speed & Range)',
    },
    shortModule: { tr: 'Bölüm 4', en: 'Ch. 4' },
    description: {
      tr: 'Sabit v_x, tepe noktasında v_y = 0, yüksekten eğik atış ve dalan uçak/itfaiye hortumu problemleri.',
      en: 'Constant v_x, v_y = 0 at peak, elevated projectiles, and horizontal release problems.',
    },
    videoIds: ['z3IJTOSXmkk', 'JzBcPEZYjJg'],
  },
  {
    id: 'newton-inclines-blocks',
    title: {
      tr: 'Newton Yasaları, Eğik Düzlem, Bağlı Bloklar & İp Gerilmesi',
      en: "Newton's Laws, Inclines, Coupled Blocks & Tension",
    },
    shortModule: { tr: 'Bölüm 5', en: 'Ch. 5' },
    description: {
      tr: 'Çift/tek eğik düzlem, yatay itme, üst üste bloklar, ip gerilmesi ve F_net = ma vektör dengesi.',
      en: 'Single/double inclines, horizontal push, stacked blocks, tension, and F_net = ma.',
    },
    videoIds: ['K-PLkpTP9_0', 'Sf_bN7AXsp0'],
  },
  {
    id: 'friction-statics',
    title: {
      tr: 'Statik/Kinetik Sürtünme, Duvar Dengesi & Durma Mesafesi',
      en: 'Static/Kinetic Friction, Wall Pinning & Stopping Distance',
    },
    shortModule: { tr: 'Bölüm 5', en: 'Ch. 5' },
    description: {
      tr: 'Normal kuvvetin (N = mg ± F sinθ veya N = F) doğru bulunması, statik denge ve sürtünmeli duruş.',
      en: 'Exact normal force on inclines/walls, static equilibrium, and friction braking distance.',
    },
    videoIds: ['hwsf3VTgYoM', 'VDPQIYiA_Mo'],
  },
  {
    id: 'circular-hill-curve',
    title: {
      tr: 'Dairesel Hareket: Tepe/Çukur Normal Kuvveti, Viraj & a_t / a_r',
      en: 'Circular Motion: Hill/Valley Normal Force, Curve & a_t / a_r',
    },
    shortModule: { tr: 'Bölüm 4 & 6', en: 'Ch. 4 & 6' },
    description: {
      tr: 'Düşey çember/tümsekte normal ve ip gerilmesi, düz viraj v_max ve teğetsel-merkezcil toplam ivme.',
      en: 'Hill/valley normal force, flat-curve speed limit, vertical loop tension, and total acceleration.',
    },
    videoIds: ['Yeykgyjhl-I', 'r5ReD1scdtw'],
  },
  {
    id: 'conical-pendulum',
    title: {
      tr: 'Konik Sarkaç, Masa Deliği & Çift İpli Dönme',
      en: 'Conical Pendulum, Table Hole & Two-String Rotation',
    },
    shortModule: { tr: 'Bölüm 6', en: 'Ch. 6' },
    description: {
      tr: 'Merkezcil kuvvetin yatay bileşenle sağlanması: T sinθ = mv²/r ve asılı denge kütlesi.',
      en: 'Horizontal component providing centripetal force: T sinθ = mv²/r and hanging mass equilibrium.',
    },
    videoIds: ['aXvMR6FJ6Qk', 'Yeykgyjhl-I'],
  },
  {
    id: 'rotating-table-rotor',
    title: {
      tr: 'Döner Tabla, Dönen Kama & Rotor Silindiri Dengesi',
      en: 'Rotating Turntable, Spinning Wedge & Rotor Ride',
    },
    shortModule: { tr: 'Bölüm 6', en: 'Ch. 6' },
    description: {
      tr: 'Dönen yüzeylerde statik sürtünme ve normal kuvvetin merkezcil ivmeyi sağlaması.',
      en: 'Static friction and normal reaction providing centripetal acceleration on rotating frames.',
    },
    videoIds: ['Yeykgyjhl-I', 'aXvMR6FJ6Qk'],
  },
  {
    id: 'work-fx-integral',
    title: {
      tr: 'İş Hesabı, Skaler Çarpım (F·Δr), F–x Alanı & İntegral',
      en: 'Work, Dot Product (F·Δr), F–x Area & Variable Force Integral',
    },
    shortModule: { tr: 'Bölüm 7', en: 'Ch. 7' },
    description: {
      tr: 'F(x) integrali, F–x grafiği alanı, vektörel skaler çarpım ve ivmeli çekmede yapılan iş.',
      en: 'Integrating F(x) dx, F–x graph area, F·Δr dot product, and work during accelerated pull.',
    },
    videoIds: ['_lCFR9oGM1Y', 'wL8sScljVaA'],
  },
  {
    id: 'work-energy-theorem',
    title: {
      tr: 'İş–Kinetik Enerji Teoremi, Sürtünmeli Sistem & Döngü/Sarkaç',
      en: 'Work–Kinetic Energy Theorem, Friction Systems & Loop/Pendulum',
    },
    shortModule: { tr: 'Bölüm 7', en: 'Ch. 7' },
    description: {
      tr: 'W_net = ΔK, sürtünmeli eğik/yatay düzlem, Atwood, Tarzan/kopma açısı ve döngü tepesi.',
      en: 'W_net = ΔK, friction tracks, Atwood buckets, pendulum breaking angle, and loop-the-loop.',
    },
    videoIds: ['_lCFR9oGM1Y', 'QZRXCZ8Gaao'],
  },
  {
    id: 'springs-elastic',
    title: {
      tr: 'Yay Potansiyel Enerjisi (½kx²) & Sürtünmeli Yay Problemleri',
      en: 'Elastic Spring Potential Energy (½kx²) & Friction Coupling',
    },
    shortModule: { tr: 'Bölüm 7', en: 'Ch. 7' },
    description: {
      tr: 'Yatay, düşey (mg(h+x)) ve eğik düzlemde yay sıkışması ile kinetik sürtünme birleşimi.',
      en: 'Horizontal, vertical (mg(h+x)), and incline spring compression coupled with kinetic friction.',
    },
    videoIds: ['dkrC7dNlLYk', 'QZRXCZ8Gaao'],
  },
  {
    id: 'potential-force-ux',
    title: {
      tr: 'Potansiyel Enerji Eğrisi U(x) & Kuvvet Türevi (F = −dU/dx)',
      en: 'Potential Energy Curve U(x) & Force Derivative (F = −dU/dx)',
    },
    shortModule: { tr: 'Bölüm 7', en: 'Ch. 7' },
    description: {
      tr: 'U(x) fonksiyonundan F_x = −dU/dx ile kuvvet ve denge/dönüm noktalarının bulunması.',
      en: 'Finding force F_x = −dU/dx and equilibrium behavior from U(x) functions or curves.',
    },
    videoIds: ['dkrC7dNlLYk'],
  },
  {
    id: 'dimensions-units',
    title: {
      tr: 'Boyut Analizi, Birim Dönüşümü & Anlamlı Basamak',
      en: 'Dimensional Analysis, Unit Conversion & Sig Figs',
    },
    shortModule: { tr: 'Bölüm 1', en: 'Ch. 1' },
    description: {
      tr: 'Temel boyutlar [M, L, T], SI birim dönüşümleri (cm² → m², μm → m) ve anlamlı basamak kuralı.',
      en: 'Base dimensions [M, L, T], SI unit conversions, and significant-figure rounding rules.',
    },
    videoIds: ['7BvGYUYaqnQ'],
  },
  {
    id: 'power-avg',
    title: {
      tr: 'Ortalama & Anlık Güç (P = W/t = F·v)',
      en: 'Average & Instantaneous Power (P = W/t = F·v)',
    },
    shortModule: { tr: 'Bölüm 7', en: 'Ch. 7' },
    description: {
      tr: 'Asansör/motor problemlerinde yerçekimi + ivmelenme işi üzerinden ortalama güç hesabı.',
      en: 'Computing average motor power from total work over elapsed time.',
    },
    videoIds: ['_lCFR9oGM1Y'],
  },
];

const TOPIC_MAP: Record<Fiz103TopicId, CanonicalFiz103Topic> = CANONICAL_FIZ103_TOPICS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<Fiz103TopicId, CanonicalFiz103Topic>
);

const ALL_FIZ103_VIDEOS = [...FIZ103_LECTURE_VIDEOS, ...FIZ103_HILAL_VIDEOS];

function resolveFiz103Video(videoId: string, lang: Fiz103Lang): Fiz103ResolvedVideo {
  const found = ALL_FIZ103_VIDEOS.find((v) => v.id === videoId);
  if (found) {
    const orderPrefix = found.source === 'hilal-extra' ? `Hilal #${found.order}` : `Ders ${found.order}`;
    return {
      id: found.id,
      orderLabel: orderPrefix,
      author: found.author,
      title: found.title,
      topicLabel: bt(found.topicLabel, lang),
      url: fiz103VideoWatchUrl(found.id, found.playlistId),
    };
  }
  return {
    id: videoId,
    orderLabel: '—',
    author: 'Necati Çelik',
    title: lang === 'en' ? 'Physics I Lecture Playlist' : 'Temel Fizik 1 Konu Anlatımı',
    topicLabel: lang === 'en' ? 'FIZ103 Playlist' : 'FIZ103 Oynatma Listesi',
    url: FIZ103_LECTURE_PLAYLIST_URL,
  };
}

export function classifyFiz103TopicTag(topicTagTr: string): Fiz103TopicId[] {
  const t = topicTagTr.toLocaleLowerCase('tr-TR');
  const matched = new Set<Fiz103TopicId>();

  if (t.includes('boyut analizi') || t.includes('birim dönüşümü') || t.includes('anlamlı basamak')) {
    matched.add('dimensions-units');
  } else if (t.includes('kutupsal')) {
    matched.add('polar-coords');
  } else if (
    t.includes('vektör çıkarma') ||
    t.includes('vektör toplam') ||
    t.includes('vektör işlemi') ||
    t.includes('vektör işlemleri') ||
    t.includes('skaler & vektörel çarpım') ||
    t.includes('3 aşamalı yer değiştirme')
  ) {
    matched.add('vector-ops');
  } else if (
    t.includes('potansiyel enerji eğrisi') ||
    t.includes('potansiyel enerjiden kuvvet') ||
    t.includes('-du/dx')
  ) {
    matched.add('potential-force-ux');
  } else if (t.includes('yay') && !t.includes('yukarı')) {
    matched.add('springs-elastic');
  } else if (t.includes('ortalama güç') || t.includes('asansör motoru')) {
    matched.add('power-avg');
  } else if (
    t.includes('f–x grafiği') ||
    t.includes('f-x grafiği') ||
    t.includes('değişken ivmeli kuvvetin işi') ||
    t.includes('değişken kuvvetin yaptığı iş') ||
    t.includes('vektörel skaler çarpım') ||
    t.includes('ivmeli çekmede yapılan iş') ||
    t.includes('2d kuvvetin eksen boyunca işi')
  ) {
    matched.add('work-fx-integral');
  } else if (
    t.includes('iş–enerji') ||
    t.includes('iş-enerji') ||
    t.includes('enerji korunumu') ||
    t.includes('atwood') ||
    t.includes('sürtünmesiz rayda') ||
    t.includes('tarzan') ||
    t.includes('kopma açısı') ||
    t.includes('sürtünmeli eğik düzlemde durma')
  ) {
    matched.add('work-energy-theorem');
  } else if (
    t.includes('konik sarkaç') ||
    t.includes('iki iple düşey mil') ||
    t.includes('masa deliğinden asılı')
  ) {
    matched.add('conical-pendulum');
  } else if (
    t.includes('dönen kama') ||
    t.includes('döner tabla') ||
    t.includes('dönen silindir') ||
    t.includes('rotor')
  ) {
    matched.add('rotating-table-rotor');
  } else if (
    t.includes('dairesel') ||
    t.includes('tepe & çukur') ||
    t.includes('tümsek tepesinde') ||
    t.includes('viraj') ||
    t.includes('düşey çember') ||
    t.includes('merkezcil ivme') ||
    t.includes('teğetsel ve merkezcil')
  ) {
    matched.add('circular-hill-curve');
  } else if (
    t.includes('eğik atış') ||
    t.includes('dalan uçaktan') ||
    t.includes('tepe noktası hızı oranı')
  ) {
    matched.add('projectile-motion');
  } else if (
    t.includes('statik denge') ||
    t.includes('duvara bastırılan') ||
    t.includes('sürtünmeli yatayda durma') ||
    t.includes('aşağı yönlü itme & sürtünme')
  ) {
    matched.add('friction-statics');
  } else if (
    t.includes('newton') ||
    t.includes('net kuvvet') ||
    t.includes('çift eğik düzlem') ||
    t.includes('yatay itme ile eğik düzlem') ||
    t.includes('yatay kuvvetli eğik düzlem') ||
    t.includes('grafikten ivme & kuvvet') ||
    t.includes('üst üste iki blok') ||
    t.includes('bağlı kütlelerde ivmeli')
  ) {
    matched.add('newton-inclines-blocks');
  } else if (
    t.includes('2d kinematik') ||
    t.includes('2d konum türevi') ||
    t.includes('konum türevi ile ivme') ||
    t.includes('anlık ivme (2. türev)') ||
    t.includes('2d sabit ivmeli') ||
    t.includes('ortalama ivme & yön değişimi')
  ) {
    matched.add('kinematics-2d-deriv');
  } else if (
    t.includes('1d kinematik') ||
    t.includes('eğik düzlem kinematiği') ||
    t.includes('v–t grafiği') ||
    t.includes('y–t grafiğinden') ||
    t.includes('tepki süresi') ||
    t.includes('göreli düşey') ||
    t.includes('düşey yukarı atış') ||
    t.includes('yukarı atış & platforma') ||
    t.includes('trigonometri & sabit hızda')
  ) {
    matched.add('kinematics-1d-graphs');
  }

  if (matched.size === 0) {
    matched.add('kinematics-1d-graphs');
  }

  return Array.from(matched);
}

export function getFiz103PaperTopicSummary(
  paper: FIZ103PastMidtermPaper,
  lang: Fiz103Lang
): Fiz103PaperTopicSummary {
  const byTopic = new Map<Fiz103TopicId, Fiz103PaperTopicBreakdownItem>();

  paper.questions.forEach((q, idx) => {
    const topicIds = classifyFiz103TopicTag(q.topicTag.tr);
    topicIds.forEach((topicId) => {
      const canonical = TOPIC_MAP[topicId];
      if (!canonical) return;

      let entry = byTopic.get(topicId);
      if (!entry) {
        entry = {
          topicId,
          title: bt(canonical.title, lang),
          shortModule: bt(canonical.shortModule, lang),
          description: bt(canonical.description, lang),
          originalTags: [],
          questions: [],
          videos: canonical.videoIds.map((vid) => resolveFiz103Video(vid, lang)),
        };
        byTopic.set(topicId, entry);
      }

      const tagLabel = bt(q.topicTag, lang);
      if (!entry.originalTags.includes(tagLabel)) {
        entry.originalTags.push(tagLabel);
      }
      entry.questions.push({
        num: q.num,
        idx,
        topicTag: tagLabel,
      });
    });
  });

  const topics = Array.from(byTopic.values());

  const videoMap = new Map<string, Fiz103PaperVideoItem>();
  topics.forEach((tItem) => {
    tItem.videos.forEach((vid) => {
      let existing = videoMap.get(vid.id);
      if (!existing) {
        existing = {
          ...vid,
          matchedTopics: [],
          questionNums: [],
        };
        videoMap.set(vid.id, existing);
      }
      if (!existing.matchedTopics.includes(tItem.title)) {
        existing.matchedTopics.push(tItem.title);
      }
      tItem.questions.forEach((qr) => {
        if (!existing!.questionNums.includes(qr.num)) {
          existing!.questionNums.push(qr.num);
        }
      });
    });
  });

  const allVideos = Array.from(videoMap.values()).map((v) => ({
    ...v,
    questionNums: [...v.questionNums].sort((a, b) => a - b),
  }));

  return { topics, allVideos };
}

function getFiz103PaperYearKey(paperId: string): Fiz103YearKey {
  if (paperId.startsWith('2026')) return '26-27';
  if (paperId.startsWith('2025')) return '25-26';
  if (paperId.startsWith('2023')) return '23-24';
  if (paperId.startsWith('2022-25')) return '22-25-secki';
  return '22-23';
}

export function getFiz103OverallTopicStats(lang: Fiz103Lang): Fiz103OverallTopicStats {
  const isEn = lang === 'en';
  const countsByTopic = new Map<
    Fiz103TopicId,
    {
      yearCounts: Record<Fiz103YearKey, number>;
      totalQuestions: number;
    }
  >();

  CANONICAL_FIZ103_TOPICS.forEach((ct) => {
    countsByTopic.set(ct.id, {
      yearCounts: { '22-23': 0, '23-24': 0, '25-26': 0, '26-27': 0, '22-25-secki': 0 },
      totalQuestions: 0,
    });
  });

  FIZ103_PAST_MIDTERMS.forEach((paper) => {
    const yKey = getFiz103PaperYearKey(paper.id);
    paper.questions.forEach((q) => {
      const topicIds = classifyFiz103TopicTag(q.topicTag.tr);
      topicIds.forEach((tid) => {
        const rec = countsByTopic.get(tid);
        if (rec) {
          rec.yearCounts[yKey] += 1;
          rec.totalQuestions += 1;
        }
      });
    });
  });

  const totalPapers = FIZ103_EXAM_YEARS.length;

  const rows: Fiz103TopicStatRow[] = CANONICAL_FIZ103_TOPICS.map((ct) => {
    const rec = countsByTopic.get(ct.id)!;
    const yearsPresent: Record<Fiz103YearKey, boolean> = {
      '22-23': rec.yearCounts['22-23'] > 0,
      '23-24': rec.yearCounts['23-24'] > 0,
      '25-26': rec.yearCounts['25-26'] > 0,
      '26-27': rec.yearCounts['26-27'] > 0,
      '22-25-secki': rec.yearCounts['22-25-secki'] > 0,
    };

    const presentKeys = FIZ103_EXAM_YEARS.filter((y) => yearsPresent[y.key]);
    const yearCount = presentKeys.length;

    let frequencyCategory: Fiz103FrequencyCategory = 'every-year';
    let frequencyLabel = isEn
      ? `Every Paper (${totalPapers}/${totalPapers})`
      : `Her Sınavda Düzenli (${totalPapers}/${totalPapers})`;

    if (yearCount === totalPapers) {
      frequencyCategory = 'every-year';
      frequencyLabel = isEn
        ? `Every Paper (${totalPapers}/${totalPapers})`
        : `Her Sınavda Düzenli (${totalPapers}/${totalPapers})`;
    } else if (yearCount >= 3) {
      frequencyCategory = 'frequent';
      const missingList = FIZ103_EXAM_YEARS.filter((y) => !yearsPresent[y.key]);
      frequencyLabel =
        missingList.length === 1
          ? isEn
            ? `${yearCount}/${totalPapers} Papers (Excl. ${bt(missingList[0].shortLabel, lang)})`
            : `${yearCount}/${totalPapers} Sınav (${bt(missingList[0].shortLabel, lang)} Hariç)`
          : isEn
          ? `Frequent (${yearCount}/${totalPapers} Papers)`
          : `Sık Soruldu (${yearCount}/${totalPapers} Sınav)`;
    } else if (yearCount === 2) {
      frequencyCategory = 'occasional';
      const labels = presentKeys.map((y) => bt(y.shortLabel, lang)).join(' & ');
      frequencyLabel = isEn ? `Occasional (${labels})` : `Ara Sıra (${labels})`;
    } else if (yearCount === 1) {
      frequencyCategory = 'single-year';
      const only = presentKeys[0];
      frequencyLabel = isEn
        ? `Only in ${bt(only.shortLabel, lang)}`
        : `Sadece ${bt(only.shortLabel, lang)} Sınavında`;
    }

    const videos = ct.videoIds.map((vid) => resolveFiz103Video(vid, lang));

    return {
      topicId: ct.id,
      title: bt(ct.title, lang),
      shortModule: bt(ct.shortModule, lang),
      description: bt(ct.description, lang),
      yearsPresent,
      yearCounts: rec.yearCounts,
      yearCount,
      totalQuestions: rec.totalQuestions,
      frequencyCategory,
      frequencyLabel,
      primaryVideo: videos[0],
      videos,
    };
  });

  rows.sort((a, b) => {
    if (b.yearCount !== a.yearCount) return b.yearCount - a.yearCount;
    if (a.yearCount === 1 && b.yearCount === 1) {
      const aLatest = FIZ103_EXAM_YEARS.slice().reverse().findIndex((y) => a.yearsPresent[y.key]);
      const bLatest = FIZ103_EXAM_YEARS.slice().reverse().findIndex((y) => b.yearsPresent[y.key]);
      if (aLatest !== bLatest) return aLatest - bLatest;
    }
    return b.totalQuestions - a.totalQuestions;
  });

  return {
    years: FIZ103_EXAM_YEARS.map((y) => ({
      key: y.key,
      label: bt(y.label, lang),
      shortLabel: bt(y.shortLabel, lang),
    })),
    rows,
    summaryCounts: {
      totalTopics: rows.length,
      everyYearCount: rows.filter((r) => r.frequencyCategory === 'every-year').length,
      frequentOrOccasionalCount: rows.filter(
        (r) => r.frequencyCategory === 'frequent' || r.frequencyCategory === 'occasional'
      ).length,
      singleYearCount: rows.filter((r) => r.frequencyCategory === 'single-year').length,
    },
  };
}
