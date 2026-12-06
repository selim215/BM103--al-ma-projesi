import { MAT101PastMidtermPaper } from '../types/mat101';
import { MAT101_PAST_MIDTERMS } from './mat101PastMidterms';
import {
  CALCULUS1_ORDERED_PLAYLIST,
  MAT101_YOUTUBE_PLAYLIST_URL,
  videoWatchUrl,
} from './mat101Youtube';

export type MidtermTopicId =
  | 'domain'
  | 'composite-inverse'
  | 'function-props'
  | 'limit-infinity'
  | 'squeeze'
  | 'one-sided-limit'
  | 'trig-limit'
  | 'continuity'
  | 'ivt'
  | 'deriv-def'
  | 'deriv-rules'
  | 'tangent-normal'
  | 'higher-order'
  | 'floor-deriv'
  | 'abs-deriv'
  | 'log-deriv'
  | 'hyperbolic';

export type AcademicYearKey = '22-23' | '23-24' | '24-25' | '25-26' | '26-27';

export type FrequencyCategory = 'every-year' | 'frequent' | 'occasional' | 'single-year';

export interface ResolvedTopicVideo {
  id: string;
  orderLabel: string;
  title: string;
  topicLabel: string;
  url: string;
}

export interface CanonicalMidtermTopic {
  id: MidtermTopicId;
  title: string;
  shortModule: string;
  description: string;
  videoIds: string[];
}

export interface PaperQuestionRef {
  num: number;
  idx: number;
  type: 'mcq' | 'classical';
  topicTag: string;
}

export interface PaperTopicBreakdownItem {
  topicId: MidtermTopicId;
  title: string;
  shortModule: string;
  description: string;
  originalTags: string[];
  questions: PaperQuestionRef[];
  videos: ResolvedTopicVideo[];
}

export interface PaperVideoItem extends ResolvedTopicVideo {
  matchedTopics: string[];
  questionNums: number[];
}

export interface PaperTopicSummary {
  topics: PaperTopicBreakdownItem[];
  allVideos: PaperVideoItem[];
}

export interface OverallTopicStatRow {
  topicId: MidtermTopicId;
  title: string;
  shortModule: string;
  description: string;
  yearsPresent: Record<AcademicYearKey, boolean>;
  yearCounts: Record<AcademicYearKey, number>;
  yearCount: number;
  totalQuestions: number;
  frequencyCategory: FrequencyCategory;
  frequencyLabel: string;
  primaryVideo: ResolvedTopicVideo;
  videos: ResolvedTopicVideo[];
}

export interface OverallMidtermTopicStats {
  years: { key: AcademicYearKey; label: string; shortLabel: string }[];
  rows: OverallTopicStatRow[];
  summaryCounts: {
    totalTopics: number;
    everyYearCount: number;
    frequentOrOccasionalCount: number;
    singleYearCount: number;
  };
}

export const ACADEMIC_YEARS: { key: AcademicYearKey; label: string; shortLabel: string }[] = [
  { key: '22-23', label: '2022–2023', shortLabel: '22–23' },
  { key: '23-24', label: '2023–2024', shortLabel: '23–24' },
  { key: '24-25', label: '2024–2025', shortLabel: '24–25' },
  { key: '25-26', label: '2025–2026', shortLabel: '25–26' },
  { key: '26-27', label: '2026–2027', shortLabel: '26–27' },
];

const CANONICAL_TOPICS: CanonicalMidtermTopic[] = [
  {
    id: 'domain',
    title: 'Tanım Kümesi (Tam Değer, Signum, ln, Ters Trig)',
    shortModule: 'Modül 2–3',
    description: 'Payda ≠ 0, çift dereceli kök içi ≥ 0, ln içi > 0, tam değer ve signum kısıtları.',
    videoIds: ['0sP8iFGWR0Q'],
  },
  {
    id: 'composite-inverse',
    title: 'Bileşke, Parçalı & Ters Fonksiyonlar',
    shortModule: 'Modül 2',
    description: 'Bileşke tanım/görüntü kümesi, parçalı ve yarım çember tersi f⁻¹(x) analizi.',
    videoIds: ['1WhbC3aOMTw', 'aJqqnng3gE4'],
  },
  {
    id: 'limit-infinity',
    title: 'Sonsuzda Limit (x → ±∞, Köklü & Signum)',
    shortModule: 'Modül 4',
    description: 'x → −∞ iken √(x²) = |x| = −x kuralı, derece karşılaştırması ve signum davranışları.',
    videoIds: ['4cUT3XTdLqU', 'L_g1oV4WN7Y'],
  },
  {
    id: 'squeeze',
    title: 'Squeeze (Sıkıştırma) Teoremi',
    shortModule: 'Modül 4',
    description: 'Sınırlı × sıfıra giden kalıbı, cos/sin sınırları ve eşitsizlik sıkıştırması.',
    videoIds: ['3tvtw-6lFAo'],
  },
  {
    id: 'one-sided-limit',
    title: 'Sağ–Sol Limit, Tam Değer, Signum & Eşlenik',
    shortModule: 'Modül 4',
    description: 'Tek taraflı limitlerde ⌊x⌋, sgn(x), |x| kırılmaları ve köklü eşlenik sadeleştirmesi.',
    videoIds: ['dsr-1Z268fA', 'FL0tjCiO3nA', '043GuX5bu_U'],
  },
  {
    id: 'continuity',
    title: 'Süreklilik, Süreksizlik Türleri & Parametre Bulma',
    shortModule: 'Modül 4',
    description: 'Kaldırılabilir/sıçrama/sonsuz süreksizlik ve parçalı fonksiyonda a, b parametreleri.',
    videoIds: ['IHSln7HviBI', '-mfYnyp5j2A', 'H_HyZYv59OA'],
  },
  {
    id: 'ivt',
    title: 'Ara Değer Teoremi (IVT)',
    shortModule: 'Modül 4',
    description: 'Kapalı [a, b] aralığında süreklilik + f(a)·f(b) < 0 ile kök varlığı ve değer alma.',
    videoIds: ['JQyGeTrkWps', 'psCjvV4Yi64'],
  },
  {
    id: 'deriv-def',
    title: 'Türevin Limit Tanımı & Türevlenebilirlik Teorisi',
    shortModule: 'Modül 5',
    description: 'f′(x₀) limit kalıpları, süreklilik–türev ilişkisi ve kritik nokta türev analizi.',
    videoIds: ['Qa8A0qjh27Y', '3fEn64MDM1c'],
  },
  {
    id: 'deriv-rules',
    title: 'Türev Kuralları (Çarpım, Bölüm, Zincir & Üstel/Log)',
    shortModule: 'Modül 5',
    description: 'Çarpım/bölüm kuralları, çok katlı zincir kuralı ve üstel/logaritmik türevler.',
    videoIds: ['A2HKauJpFkU', 'bc3SIRH51rs', 'CyZRb5DRUuo'],
  },
  {
    id: 'tangent-normal',
    title: 'Teğet ve Normal Doğruları',
    shortModule: 'Modül 5',
    description: 'Teğet eğimi m_T = f′(x₀), normal eğimi m_N = −1/f′(x₀) ve doğru denklemi.',
    videoIds: ['YxPUaharl5M', 'er4sWjNr340'],
  },
  {
    id: 'trig-limit',
    title: 'Trigonometrik Limitler & Belirsizlikler',
    shortModule: 'Modül 4',
    description: 'sin(kx)/x → k, 1 − cos x ~ x²/2 ve trigonometrik özdeşliklerle 0/0 belirsizlikleri.',
    videoIds: ['dPL3nBb7EPI'],
  },
  {
    id: 'function-props',
    title: 'Birebir, Örten, Monoton (Artan/Azalan) & Tek/Çift',
    shortModule: 'Modül 2 & 6',
    description: 'Birebirlik/örtenlik, daima artan/azalan fonksiyon özellikleri ve tek-çift parite.',
    videoIds: ['9XHBpauMCrM', '1WhbC3aOMTw'],
  },
  {
    id: 'higher-order',
    title: 'Yüksek Mertebeden Türev (f′′(x))',
    shortModule: 'Modül 5 (s.117)',
    description: 'İkinci mertebeden türev (f′′) hesabı; vize müfredatının son sınırı (s. 117–118).',
    videoIds: ['aLByz_v49No', 'Cy3Dd_HiRA4'],
  },
  {
    id: 'floor-deriv',
    title: 'Tam Değer Fonksiyonu Türevi (⌊5x − 1⌋)',
    shortModule: 'Modül 5',
    description: 'Tam sayı olmayan noktalarda sabitlikten türev=0, tam sayı noktalarında sıçrama/türevsizlik.',
    videoIds: ['3fEn64MDM1c', '9xzVkoNEfiw'],
  },
  {
    id: 'abs-deriv',
    title: 'Mutlak Değer & Yüksek Köklü İfade Türevi',
    shortModule: 'Modül 5',
    description: '|x² − 25| ve yüksek dereceli köklü ifadelerin kritik/kırılma noktalarında türevlenebilirliği.',
    videoIds: ['AF-qZ82eisk'],
  },
  {
    id: 'log-deriv',
    title: 'Logaritmik Türev (Klasik)',
    shortModule: 'Modül 5',
    description: 'Logaritma özellikleriyle çarpım/bölüm/üs yapısını ayırarak türev alma (23–24 Klasik S16).',
    videoIds: ['OnUNEPO7oao'],
  },
  {
    id: 'hyperbolic',
    title: 'Ters Hiperbolik Fonksiyonlar (arcsinh, arccosh)',
    shortModule: 'Modül 3',
    description: 'Hiperbolik ve ters hiperbolik fonksiyonların logaritmik ifadeleri ve değer hesapları.',
    videoIds: ['iHfWQ49MQis'],
  },
];

const TOPIC_MAP: Record<MidtermTopicId, CanonicalMidtermTopic> = CANONICAL_TOPICS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<MidtermTopicId, CanonicalMidtermTopic>
);

function resolveVideo(videoId: string): ResolvedTopicVideo {
  const found = CALCULUS1_ORDERED_PLAYLIST.find((v) => v.id === videoId);
  if (found) {
    return {
      id: found.id,
      orderLabel: found.orderLabel,
      title: found.title,
      topicLabel: found.topicLabel,
      url: videoWatchUrl(found.id, found.playlistId),
    };
  }
  return {
    id: videoId,
    orderLabel: '—',
    title: 'Calculus-1 Konu Anlatımı (BUders)',
    topicLabel: 'MAT101 Oynatma Listesi',
    url: MAT101_YOUTUBE_PLAYLIST_URL,
  };
}

export function classifyTopicTag(topicTag: string): MidtermTopicId[] {
  const t = topicTag.toLocaleLowerCase('tr-TR');
  const matched = new Set<MidtermTopicId>();

  if (t.includes('tam değer fonksiyonu türevi')) {
    matched.add('floor-deriv');
  }
  if (t.includes('mutlak değer & türevlenebilirlik') || t.includes('mutlak değer & yüksek dereceli kök')) {
    matched.add('abs-deriv');
  }
  if (t.includes('logaritmik türev')) {
    matched.add('log-deriv');
  }
  if (t.includes('hiperbolik')) {
    matched.add('hyperbolic');
  }
  if (t.includes('yüksek mertebeden') || t.includes('ikinci mertebeden')) {
    matched.add('higher-order');
  }
  if (t.includes('teğet') || t.includes('normal')) {
    matched.add('tangent-normal');
  }
  if (t.includes('squeeze') || t.includes('sıkıştırma')) {
    matched.add('squeeze');
  }
  if (t.includes('ara değer') || t.includes('ivt')) {
    matched.add('ivt');
  }
  if (t.includes('süreklilik') || t.includes('süreksizlik')) {
    matched.add('continuity');
  }
  if (t.includes('trigonometrik limit') || t.includes('trigonometrik belirsizlik')) {
    matched.add('trig-limit');
  }
  if (t.includes('sonsuzda') || t.includes('sonsuz limit')) {
    matched.add('limit-infinity');
  }
  if (
    t.includes('sağ-sol limit') ||
    t.includes('sol limit') ||
    t.includes('sağ limit') ||
    t.includes('soldan limit') ||
    t.includes('tek taraflı limit') ||
    t.includes('eşlenik') ||
    t.includes("l'hospital yasaklı limit")
  ) {
    matched.add('one-sided-limit');
  }
  if (
    t.includes('birebir') ||
    t.includes('örten') ||
    t.includes('monoton') ||
    t.includes('artan') ||
    t.includes('azalan') ||
    t.includes('tek/çift') ||
    t.includes('grafik dönüşüm')
  ) {
    matched.add('function-props');
  }
  if (
    (t.includes('tanım kümesi') && !t.includes('bileşke')) ||
    t.includes('ters trig tanım')
  ) {
    matched.add('domain');
  }
  if (
    (t.includes('bileşke') && !t.includes('türev') && !t.includes('zincir')) ||
    t.includes('ters fonksiyon') ||
    t.includes('parçalı ters')
  ) {
    matched.add('composite-inverse');
  }
  if (
    t.includes('limit ile türev') ||
    t.includes('türev limiti') ||
    t.includes('türev teorisi') ||
    (t.includes('türevlenebilirlik') && !t.includes('mutlak değer'))
  ) {
    matched.add('deriv-def');
  }
  if (
    t.includes('çarpım') ||
    t.includes('bölüm') ||
    t.includes('zincir') ||
    t.includes('üstel türev')
  ) {
    matched.add('deriv-rules');
  }

  // Güvenlik için eşleşmemiş bir etiket kalırsa genel türev/limit eşlemesi yap
  if (matched.size === 0) {
    if (t.includes('türev')) matched.add('deriv-rules');
    else if (t.includes('limit')) matched.add('one-sided-limit');
    else matched.add('composite-inverse');
  }

  return Array.from(matched);
}

export function getPaperTopicSummary(paper: MAT101PastMidtermPaper): PaperTopicSummary {
  const byTopic = new Map<MidtermTopicId, PaperTopicBreakdownItem>();

  paper.questions.forEach((q, idx) => {
    const topicIds = classifyTopicTag(q.topicTag);
    topicIds.forEach((topicId) => {
      const canonical = TOPIC_MAP[topicId];
      if (!canonical) return;

      let entry = byTopic.get(topicId);
      if (!entry) {
        entry = {
          topicId,
          title: canonical.title,
          shortModule: canonical.shortModule,
          description: canonical.description,
          originalTags: [],
          questions: [],
          videos: canonical.videoIds.map(resolveVideo),
        };
        byTopic.set(topicId, entry);
      }

      if (!entry.originalTags.includes(q.topicTag)) {
        entry.originalTags.push(q.topicTag);
      }
      entry.questions.push({
        num: q.num,
        idx,
        type: q.type,
        topicTag: q.topicTag,
      });
    });
  });

  const topics = Array.from(byTopic.values());

  // Build deduplicated video list across all topics in this paper
  const videoMap = new Map<string, PaperVideoItem>();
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

function getPaperAcademicYearKey(paperId: string): AcademicYearKey {
  if (paperId.startsWith('26-27')) return '26-27';
  if (paperId.startsWith('25-26')) return '25-26';
  if (paperId.startsWith('24-25')) return '24-25';
  if (paperId.startsWith('23-24')) return '23-24';
  return '22-23';
}

export function getOverallMidtermTopicStats(): OverallMidtermTopicStats {
  const countsByTopic = new Map<
    MidtermTopicId,
    {
      yearCounts: Record<AcademicYearKey, number>;
      totalQuestions: number;
    }
  >();

  CANONICAL_TOPICS.forEach((ct) => {
    countsByTopic.set(ct.id, {
      yearCounts: { '22-23': 0, '23-24': 0, '24-25': 0, '25-26': 0, '26-27': 0 },
      totalQuestions: 0,
    });
  });

  MAT101_PAST_MIDTERMS.forEach((paper) => {
    const yKey = getPaperAcademicYearKey(paper.id);
    paper.questions.forEach((q) => {
      const topicIds = classifyTopicTag(q.topicTag);
      topicIds.forEach((tid) => {
        const rec = countsByTopic.get(tid);
        if (rec) {
          rec.yearCounts[yKey] += 1;
          rec.totalQuestions += 1;
        }
      });
    });
  });

  const totalYears = ACADEMIC_YEARS.length;

  const rows: OverallTopicStatRow[] = CANONICAL_TOPICS.map((ct) => {
    const rec = countsByTopic.get(ct.id)!;
    const yearsPresent: Record<AcademicYearKey, boolean> = {
      '22-23': rec.yearCounts['22-23'] > 0,
      '23-24': rec.yearCounts['23-24'] > 0,
      '24-25': rec.yearCounts['24-25'] > 0,
      '25-26': rec.yearCounts['25-26'] > 0,
      '26-27': rec.yearCounts['26-27'] > 0,
    };

    const presentKeys = ACADEMIC_YEARS.filter((y) => yearsPresent[y.key]);
    const yearCount = presentKeys.length;

    let frequencyCategory: FrequencyCategory = 'every-year';
    let frequencyLabel = `Her Sene Düzenli Soruldu (${totalYears}/${totalYears} Yıl)`;

    if (yearCount === totalYears) {
      frequencyCategory = 'every-year';
      frequencyLabel = `Her Sene Düzenli Soruldu (${totalYears}/${totalYears} Yıl)`;
    } else if (yearCount >= 3) {
      frequencyCategory = 'frequent';
      const missingYears = ACADEMIC_YEARS.filter((y) => !yearsPresent[y.key]);
      frequencyLabel =
        missingYears.length === 1
          ? `${yearCount}/${totalYears} Yıl Soruldu (${missingYears[0].label} Hariç)`
          : `Sık Soruldu (${yearCount}/${totalYears} Yıl)`;
    } else if (yearCount === 2) {
      frequencyCategory = 'occasional';
      frequencyLabel = `Ara Sıra Soruldu (${presentKeys.map((y) => y.shortLabel).join(' & ')})`;
    } else if (yearCount === 1) {
      frequencyCategory = 'single-year';
      const onlyYear = presentKeys[0];
      const suffix =
        onlyYear.key === '25-26' || onlyYear.key === '24-25' || onlyYear.key === '26-27' ? "'da" : "'te";
      frequencyLabel = `Sadece ${onlyYear.label}${suffix} Soruldu`;
    }

    const videos = ct.videoIds.map(resolveVideo);

    return {
      topicId: ct.id,
      title: ct.title,
      shortModule: ct.shortModule,
      description: ct.description,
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

  // Sort: 4/4 first, then 3/4, then 2/4, then 1/4 (newest single year first)
  rows.sort((a, b) => {
    if (b.yearCount !== a.yearCount) return b.yearCount - a.yearCount;
    if (a.yearCount === 1 && b.yearCount === 1) {
      const aLatest = ACADEMIC_YEARS.slice().reverse().findIndex((y) => a.yearsPresent[y.key]);
      const bLatest = ACADEMIC_YEARS.slice().reverse().findIndex((y) => b.yearsPresent[y.key]);
      if (aLatest !== bLatest) return aLatest - bLatest;
    }
    return b.totalQuestions - a.totalQuestions;
  });

  return {
    years: ACADEMIC_YEARS,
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
