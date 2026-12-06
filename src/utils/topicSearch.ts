import { CourseChoice } from '../types/bm101';
import { WEEKS, EXAM_SCENARIOS } from '../data/bm103Data';
import { BM101_WEEKS } from '../data/bm101Weeks';
import {
  BM101_EXAM_SCENARIOS,
  BM101_EXTRA_EXERCISES,
  BM101_SOLVED_EXAMPLES,
} from '../data/bm101PracticeAndExams';
import { BM101_PLAYLIST_VIDEOS } from '../data/bm101Youtube';
import {
  LECTURE_NOTES_LABEL,
  LECTURE_NOTES_PDF,
  MAT101_MODULES,
} from '../data/mat101Modules';
import { MAT101_PAST_MIDTERMS } from '../data/mat101PastMidterms';
import { MAT101_STUDY_SETS } from '../data/mat101StudyQuestions';
import { CALCULUS1_ORDERED_PLAYLIST } from '../data/mat101Youtube';
import {
  FIZ103_MODULES,
  SERWAY_PDF_FILE,
  SERWAY_PDF_LABEL,
} from '../data/fiz103Modules';
import { FIZ103_PAST_MIDTERMS } from '../data/fiz103PastMidterms';
import { FIZ103_STUDY_SETS } from '../data/fiz103StudySets';
import { FIZ103_HILAL_VIDEOS, FIZ103_LECTURE_VIDEOS } from '../data/fiz103Youtube';
import { loadPdfDocument } from './pdfLoader';

export type SearchResultKind =
  | 'topic'
  | 'slide'
  | 'pdf-page'
  | 'hap'
  | 'a4'
  | 'exam'
  | 'video';

export interface SearchNavigationTarget {
  course: CourseChoice;
  kind: SearchResultKind;
  unitId?: string; // weekId for bm103/bm101, moduleId for mat101
  slideIdx?: number;
  pdfFile?: string;
  pdfLabel?: string;
  pageNumber?: number;
  subTab?: 'interactive' | 'hap' | 'a4' | 'slides' | 'examples';
  topMode?:
    | 'learn'
    | 'slides'
    | 'a4'
    | 'exam'
    | 'examples'
    | 'extra'
    | 'midterms'
    | 'study-questions'
    | 'videos';
  studySetId?:
    | 'exercise-1'
    | 'problem-set-1'
    | 'problem-set-2'
    | 'baskent-quiz-1'
    | 'serway-ch1-4-classics'
    | 'serway-ch5-7-work-energy';
}

export interface SearchResultItem {
  id: string;
  course: CourseChoice;
  kind: SearchResultKind;
  badge: string;
  title: string;
  subtitle: string;
  snippet: string;
  score: number;
  nav: SearchNavigationTarget;
}

interface IndexedEntry {
  id: string;
  course: CourseChoice;
  kind: SearchResultKind;
  badge: string;
  title: string;
  subtitle: string;
  searchableTitle: string;
  searchableBody: string;
  normTitle: string;
  normBody: string;
  displayText: string;
  dedupKey?: string;
  nav: SearchNavigationTarget;
}

interface PdfManifestEntry {
  course: CourseChoice;
  pdfFile: string;
  pdfLabel: string;
  unitId?: string;
  kindLabel: string;
}

const PDF_MANIFEST: PdfManifestEntry[] = [
  // BM101 Lecture & Lab PDFs (17 files)
  { course: 'bm101', pdfFile: '1__Giri__af4dadda.pdf', pdfLabel: '1_ Giriş.pdf', unitId: 'w1', kindLabel: 'BM101 Ders 1' },
  { course: 'bm101', pdfFile: 'lab_260928_1e9ffad1.pdf', pdfLabel: 'lab_260928.pdf (Lab 1)', unitId: 'w1', kindLabel: 'BM101 Lab 1' },
  { course: 'bm101', pdfFile: '2-_Algoritma_ve_Ak___Diyagramlar__5171d132.pdf', pdfLabel: '2- Algoritma ve Akış Diyagramları.pdf', unitId: 'w2', kindLabel: 'BM101 Ders 2' },
  { course: 'bm101', pdfFile: 'lab_261005_bac67355.pdf', pdfLabel: 'lab_261005.pdf (Lab 2)', unitId: 'w2', kindLabel: 'BM101 Lab 2' },
  { course: 'bm101', pdfFile: '3-_Degiskenler__Temel_I_O_9662527d.pdf', pdfLabel: '3- Degiskenler, Temel I_O.pdf', unitId: 'w3', kindLabel: 'BM101 Ders 3' },
  { course: 'bm101', pdfFile: 'lab_261012_77753471.pdf', pdfLabel: 'lab_261012.pdf (Lab 3)', unitId: 'w3', kindLabel: 'BM101 Lab 3' },
  { course: 'bm101', pdfFile: '4-_Program_Denetimi_a066062c.pdf', pdfLabel: '4- Program Denetimi.pdf', unitId: 'w4', kindLabel: 'BM101 Ders 4' },
  { course: 'bm101', pdfFile: 'lab_261019_d96f8c28.pdf', pdfLabel: 'lab_261019.pdf (Lab 4)', unitId: 'w4', kindLabel: 'BM101 Lab 4' },
  { course: 'bm101', pdfFile: '5-_Fonksiyonlar_-_Temel_b14f8ed4.pdf', pdfLabel: '5- Fonksiyonlar - Temel.pdf', unitId: 'w5', kindLabel: 'BM101 Ders 5' },
  { course: 'bm101', pdfFile: 'lab_261026_b58eb079.pdf', pdfLabel: 'lab_261026.pdf (Lab 5)', unitId: 'w5', kindLabel: 'BM101 Lab 5' },
  { course: 'bm101', pdfFile: '6-_Fonksiyonlar_-_2_709f35c9.pdf', pdfLabel: '6- Fonksiyonlar - 2.pdf', unitId: 'w6', kindLabel: 'BM101 Ders 6' },
  { course: 'bm101', pdfFile: 'lab_261109_edd840a7.pdf', pdfLabel: 'lab_261109.pdf (Lab 6)', unitId: 'w6', kindLabel: 'BM101 Lab 6' },
  { course: 'bm101', pdfFile: '/assets/aistudio/7-_Diziler_1f537b11.pdf', pdfLabel: '7- Diziler.pdf (Ders 7)', unitId: 'w7', kindLabel: 'BM101 Ders 7' },
  { course: 'bm101', pdfFile: '/assets/aistudio/lab_261123_7230ab3c.pdf', pdfLabel: 'lab_261123.pdf (Lab 7 - Diziler)', unitId: 'w7', kindLabel: 'BM101 Lab 7' },
  { course: 'bm101', pdfFile: '/assets/aistudio/8-_Diziler__S_ralama__Arama_bcfb0ff8.pdf', pdfLabel: '8- Diziler, Sıralama, Arama.pdf (Ders 8)', unitId: 'w8', kindLabel: 'BM101 Ders 8' },
  { course: 'bm101', pdfFile: '/assets/aistudio/9-_G_stergeler_-_Pointers_51352aef.pdf', pdfLabel: '9- Göstergeler - Pointers.pdf (Ders 9)', unitId: 'w9', kindLabel: 'BM101 Ders 9' },
  { course: 'bm101', pdfFile: '/assets/aistudio/10-_G_stergeler_-_Pointers_-_2_72006315.pdf', pdfLabel: '10- Göstergeler - Pointers - 2.pdf (Ders 10)', unitId: 'w10', kindLabel: 'BM101 Ders 10' },
  // MAT101 Lecture Notes & Past Midterms (7 files)
  { course: 'mat101', pdfFile: LECTURE_NOTES_PDF, pdfLabel: LECTURE_NOTES_LABEL, kindLabel: 'MAT101 Lecture Notes' },
  { course: 'mat101', pdfFile: '25-26__MATH101__Vize_940b10aa.pdf', pdfLabel: 'MATH101 2025-26 Midterm (A & B)', kindLabel: 'Çıkmış Vize PDF' },
  { course: 'mat101', pdfFile: 'MATH101_24-25_MIDTERM_ed52a673.pdf', pdfLabel: 'MATH101 2024-25 Midterm', kindLabel: 'Çıkmış Vize PDF' },
  { course: 'mat101', pdfFile: 'MATH101_23-24_MIDTERM_A__0db31124.pdf', pdfLabel: 'MATH101 2023-24 Midterm (A)', kindLabel: 'Çıkmış Vize PDF' },
  { course: 'mat101', pdfFile: 'MATH101_23-24_MIDTERM_B__4e078f25.pdf', pdfLabel: 'MATH101 2023-24 Midterm (B)', kindLabel: 'Çıkmış Vize PDF' },
  { course: 'mat101', pdfFile: 'MATH101_22-23_MIDTERM_A__100cea37.pdf', pdfLabel: 'MATH101 2022-23 Midterm (A) + Key', kindLabel: 'Çıkmış Vize PDF' },
  { course: 'mat101', pdfFile: 'MATH101_22-23_MIDTERM_B__1576ce8b.pdf', pdfLabel: 'MATH101 2022-23 Midterm (B) + Key', kindLabel: 'Çıkmış Vize PDF' },
  // MAT101 Study Question Sets (4 files)
  { course: 'mat101', pdfFile: 'Exercise_1_58f59e55.pdf', pdfLabel: 'MAT101 Exercises 1 (El Yazısı)', kindLabel: 'Hocanın Çalışma Soruları PDF' },
  { course: 'mat101', pdfFile: 'Problem_Set_1_64ce7809.pdf', pdfLabel: 'MAT101 Problem Set 1', kindLabel: 'Hocanın Çalışma Soruları PDF' },
  { course: 'mat101', pdfFile: 'Problem_Set_2_36272c5b.pdf', pdfLabel: 'MAT101 Problem Set 2', kindLabel: 'Hocanın Çalışma Soruları PDF' },
  { course: 'mat101', pdfFile: 'Solns_for_Prob_Set_2_62d135cd.pdf', pdfLabel: 'MAT101 Problem Set 2 Çözümleri', kindLabel: 'Hocanın Çalışma Soruları PDF' },
  // FIZ103 Serway Textbook, Past Midterms & Classical Study PDFs
  { course: 'fiz103', pdfFile: SERWAY_PDF_FILE, pdfLabel: SERWAY_PDF_LABEL, kindLabel: 'FIZ103 Serway Kitap' },
  { course: 'fiz103', pdfFile: 'FIZ103_2025_VI_ZE-A_Ver4_3dd32aa9.pdf', pdfLabel: 'FIZ103 2025 Vize A (Ver4)', kindLabel: 'Çıkmış Vize PDF' },
  { course: 'fiz103', pdfFile: 'FIZ103_Vize_23-24_a3c91b2c.PDF', pdfLabel: 'FIZ103 2023–24 Vize A (TR)', kindLabel: 'Çıkmış Vize PDF' },
  { course: 'fiz103', pdfFile: 'Phys103_2023_Exam_-_Midterm_e326cae5.pdf', pdfLabel: 'PHYS103 2023–24 Midterm A (EN)', kindLabel: 'Çıkmış Vize PDF (EN)' },
  { course: 'fiz103', pdfFile: 'FIZ103_Vize_22-23_9f9c043a.pdf', pdfLabel: 'FIZ103 2022–23 Vize A', kindLabel: 'Çıkmış Vize PDF' },
  { course: 'fiz103', pdfFile: 'FIZ103_PAST_EXAMS__1__534ca3c6.pdf', pdfLabel: 'FIZ103 Klasik & Vize Arşivi (36 s.)', kindLabel: 'Çıkmış & Klasik Sınav Arşivi' },
  { course: 'fiz103', pdfFile: 'Ba_kent-Quiz-1-__z_mler_e7e6c231.pdf', pdfLabel: 'Başkent Genel Fizik I Quiz-I Çözümler', kindLabel: 'Klasik Çalışma Soruları PDF' },
  { course: 'fiz103', pdfFile: 'rvqfdf1benqlbk4jr13brzpdfa5bfcab6a7b431bb91db2d4a8b5055doemesaj_c314c8e2.pdf', pdfLabel: 'Gazi PHYS103 Klasik Sınav Çözümleri', kindLabel: 'Klasik Çalışma Soruları PDF' },
];

export function stripMarkup(text: string): string {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$?/g, ' ')
    .replace(/\\(frac|sqrt|lim|int|sum|cdot|times|leq|geq|neq|approx|infty|to|rightarrow|left|right|text|mathrm|mathbf|ln|log|sin|cos|tan|cot|sec|csc|sinh|cosh|tanh)\b/g, ' $1 ')
    .replace(/[{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeTurkish(text: string): string {
  return text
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
    .replace(/\s+/g, ' ')
    .trim();
}

function mapMat101PageToModule(page: number): { id: string; tag: string; title: string } {
  if (page <= 27) return { id: 'm1', tag: 'Modül 1', title: 'Temel Cebir & Eşitsizlikler' };
  if (page <= 49) return { id: 'm2', tag: 'Modül 2', title: 'Fonksiyonlar' };
  if (page <= 75) return { id: 'm3', tag: 'Modül 3', title: 'Trigonometrik, Üstel & Hiperbolik' };
  if (page <= 106) return { id: 'm4', tag: 'Modül 4', title: 'Limit ve Süreklilik' };
  if (page <= 133) return { id: 'm5', tag: 'Modül 5', title: 'Türev ve Teknikler' };
  if (page <= 182) return { id: 'm6', tag: 'Modül 6', title: 'Türev Uygulamaları' };
  return { id: 'm7', tag: 'Modül 7', title: 'İntegral' };
}

function mapFiz103PageToModule(page: number): { id: string; tag: string; title: string } {
  if (page <= 56) return { id: 'f1', tag: 'Modül 1', title: 'Fizik ve Ölçme (Ch. 1)' };
  if (page <= 94) return { id: 'f2', tag: 'Modül 2', title: 'Bir Boyutta Hareket (Ch. 2)' };
  if (page <= 113) return { id: 'f3', tag: 'Modül 3', title: 'Vektörler (Ch. 3)' };
  if (page <= 146) return { id: 'f4', tag: 'Modül 4', title: 'İki Boyutta Hareket (Ch. 4)' };
  if (page <= 185) return { id: 'f5', tag: 'Modül 5', title: 'Hareket Yasaları (Ch. 5)' };
  if (page <= 212) return { id: 'f6', tag: 'Modül 6', title: 'Dairesel Hareket & Newton Uygulamaları (Ch. 6)' };
  return { id: 'f7', tag: 'Modül 7', title: 'Enerji, İş ve Potansiyel Enerji (Ch. 7)' };
}

let cachedStructuredIndex: IndexedEntry[] | null = null;

function buildStructuredIndex(): IndexedEntry[] {
  if (cachedStructuredIndex) return cachedStructuredIndex;

  const entries: IndexedEntry[] = [];
  const pushEntry = (
    raw: Omit<IndexedEntry, 'normTitle' | 'normBody'>
  ) => {
    entries.push({
      ...raw,
      normTitle: normalizeTurkish(raw.searchableTitle),
      normBody: normalizeTurkish(raw.searchableBody),
    });
  };

  // --- 1. BM103 ---
  WEEKS.forEach((w) => {
    const descClean = stripMarkup(w.desc);
    pushEntry({
      id: `bm103-topic-${w.id}`,
      course: 'bm103',
      kind: 'topic',
      badge: 'Konu Başlığı',
      title: `${w.tag}: ${w.title}`,
      subtitle: w.pdfName,
      searchableTitle: `${w.tag} ${w.title} ${w.pdfName}`,
      searchableBody: descClean,
      displayText: descClean,
      nav: { course: 'bm103', kind: 'topic', unitId: w.id, topMode: 'learn', subTab: 'interactive' },
    });

    w.slides.forEach((s, idx) => {
      const bodyClean = stripMarkup(s.body);
      pushEntry({
        id: `bm103-slide-${w.id}-${s.n}-${idx}`,
        course: 'bm103',
        kind: 'slide',
        badge: 'PDF Sayfa',
        title: `${s.t}`,
        subtitle: `${w.tag} · ${w.pdfName} · s.${s.n}`,
        searchableTitle: `${s.t} ${w.tag} sayfa ${s.n}`,
        searchableBody: bodyClean,
        displayText: bodyClean,
        nav: { course: 'bm103', kind: 'slide', unitId: w.id, slideIdx: idx, pageNumber: s.n, topMode: 'learn', subTab: 'slides' },
      });
    });

    w.hapBilgiler.forEach((h, idx) => {
      const text = `${h.q} ${h.a}`;
      pushEntry({
        id: `bm103-hap-${w.id}-${idx}`,
        course: 'bm103',
        kind: 'hap',
        badge: 'Hap Bilgi',
        title: `${h.badge}: ${h.q}`,
        subtitle: `${w.tag} · s.${h.slide}`,
        searchableTitle: `${h.badge} ${h.q}`,
        searchableBody: h.a,
        displayText: text,
        nav: { course: 'bm103', kind: 'hap', unitId: w.id, topMode: 'learn', subTab: 'hap' },
      });
    });

    w.summaryA4.forEach((sec, idx) => {
      const itemsText = sec.items.join(' • ');
      pushEntry({
        id: `bm103-a4-${w.id}-${idx}`,
        course: 'bm103',
        kind: 'a4',
        badge: 'A4 Özet',
        title: sec.h,
        subtitle: `${w.tag} · ${w.title}`,
        searchableTitle: `${sec.h} ${w.title}`,
        searchableBody: itemsText,
        displayText: itemsText,
        nav: { course: 'bm103', kind: 'a4', unitId: w.id, topMode: 'learn', subTab: 'a4' },
      });
    });
  });

  EXAM_SCENARIOS.forEach((sc) => {
    sc.questions.forEach((q, idx) => {
      const text = `${q.q} ${q.exp}`;
      pushEntry({
        id: `bm103-exam-${sc.id}-${idx}`,
        course: 'bm103',
        kind: 'exam',
        badge: 'Vize Senaryosu',
        title: q.q,
        subtitle: `${sc.title} · ${q.src}`,
        searchableTitle: `${sc.title} ${q.src} ${q.q}`,
        searchableBody: text,
        displayText: text,
        nav: { course: 'bm103', kind: 'exam', topMode: 'exam' },
      });
    });
  });

  // --- 2. BM101 ---
  BM101_WEEKS.forEach((w) => {
    const descClean = stripMarkup(w.desc);
    pushEntry({
      id: `bm101-topic-${w.id}`,
      course: 'bm101',
      kind: 'topic',
      badge: 'Konu Başlığı',
      title: `${w.tag}: ${w.title}`,
      subtitle: `${w.pdfName} + ${w.labPdfName}`,
      searchableTitle: `${w.tag} ${w.title} ${w.pdfName} ${w.labPdfName}`,
      searchableBody: descClean,
      displayText: descClean,
      nav: { course: 'bm101', kind: 'topic', unitId: w.id, topMode: 'learn', subTab: 'interactive' },
    });

    w.slides.forEach((s, idx) => {
      const bodyText = `${s.explanation} ${s.summaryPoints.join(' ')} ${s.visualCaption || ''} ${s.codeSnippet || ''}`;
      pushEntry({
        id: `bm101-slide-${w.id}-${idx}`,
        course: 'bm101',
        kind: 'slide',
        badge: s.sourceKind === 'lab' ? 'Lab PDF' : 'Ders PDF',
        title: s.t,
        subtitle: `${w.tag} · ${s.pdfLabel} · s.${s.n}`,
        searchableTitle: `${s.t} ${s.pdfLabel} ${w.tag} sayfa ${s.n}`,
        searchableBody: bodyText,
        displayText: `${s.explanation} ${s.summaryPoints.join(' • ')}`,
        dedupKey: `bm101::${s.pdfFile}::${s.n}`,
        nav: {
          course: 'bm101',
          kind: 'slide',
          unitId: w.id,
          slideIdx: idx,
          pdfFile: s.pdfFile,
          pdfLabel: s.pdfLabel,
          pageNumber: s.n,
          topMode: 'learn',
          subTab: 'slides',
        },
      });
    });

    w.hapBilgiler.forEach((h, idx) => {
      pushEntry({
        id: `bm101-hap-${w.id}-${idx}`,
        course: 'bm101',
        kind: 'hap',
        badge: 'Hap Bilgi',
        title: `${h.badge}: ${h.q}`,
        subtitle: `${w.tag} · ${h.pdfLabel} s.${h.slide}`,
        searchableTitle: `${h.badge} ${h.q}`,
        searchableBody: h.a,
        displayText: `${h.q} ${h.a}`,
        nav: { course: 'bm101', kind: 'hap', unitId: w.id, topMode: 'learn', subTab: 'hap' },
      });
    });

    w.summaryA4.forEach((sec, idx) => {
      const itemsText = sec.items.join(' • ');
      pushEntry({
        id: `bm101-a4-${w.id}-${idx}`,
        course: 'bm101',
        kind: 'a4',
        badge: 'A4 Özet',
        title: sec.h,
        subtitle: `${w.tag} · ${w.title}`,
        searchableTitle: `${sec.h} ${w.title}`,
        searchableBody: itemsText,
        displayText: itemsText,
        nav: { course: 'bm101', kind: 'a4', unitId: w.id, topMode: 'learn', subTab: 'a4' },
      });
    });
  });

  BM101_SOLVED_EXAMPLES.forEach((ex) => {
    const bodyText = `${ex.problem} ${ex.codeOrPseudo} ${ex.stepByStepSolution.join(' ')}`;
    pushEntry({
      id: `bm101-ex-${ex.id}`,
      course: 'bm101',
      kind: 'exam',
      badge: 'Örnek Çözüm',
      title: ex.title,
      subtitle: `${ex.pdfLabel} · s.${ex.slideNum}`,
      searchableTitle: `${ex.title} ${ex.category}`,
      searchableBody: bodyText,
      displayText: ex.problem,
      nav: { course: 'bm101', kind: 'exam', unitId: ex.weekId, topMode: 'learn', subTab: 'examples' },
    });
  });

  BM101_EXTRA_EXERCISES.forEach((ext) => {
    const bodyText = `${ext.prompt} ${ext.code} ${ext.solutionSteps.join(' ')}`;
    pushEntry({
      id: `bm101-ext-${ext.id}`,
      course: 'bm101',
      kind: 'exam',
      badge: 'Harici Soru',
      title: ext.title,
      subtitle: `${ext.relatedPdf} · s.${ext.relatedSlide}`,
      searchableTitle: `${ext.title} ${ext.kind}`,
      searchableBody: bodyText,
      displayText: ext.prompt,
      nav: { course: 'bm101', kind: 'exam', topMode: 'extra' },
    });
  });

  BM101_EXAM_SCENARIOS.forEach((sc) => {
    const bodyText = `${sc.q1Output.prompt} ${sc.q2Coding.prompt} ${sc.q3Memory.prompt}`;
    pushEntry({
      id: `bm101-exam-${sc.id}`,
      course: 'bm101',
      kind: 'exam',
      badge: 'Vize Senaryosu',
      title: sc.title,
      subtitle: sc.formatSummary,
      searchableTitle: `${sc.title} ${sc.badge}`,
      searchableBody: bodyText,
      displayText: sc.desc,
      nav: { course: 'bm101', kind: 'exam', topMode: 'exam' },
    });
  });

  BM101_PLAYLIST_VIDEOS.forEach((v) => {
    pushEntry({
      id: `bm101-video-${v.order}-${v.id}`,
      course: 'bm101',
      kind: 'video',
      badge: `Video #${v.order}`,
      title: v.title,
      subtitle: `${v.topicLabel} · ${v.duration}`,
      searchableTitle: `${v.title} ${v.topicLabel} ${v.order} C Programlama Fehmi Uyar`,
      searchableBody: `${v.topicLabel} ${v.group}`,
      displayText: `${v.topicLabel} — ${v.title}`,
      nav: {
        course: 'bm101',
        kind: 'video',
        unitId: v.weekId,
        topMode: 'videos',
      },
    });
  });

  // --- 3. MAT101 ---
  MAT101_MODULES.forEach((m) => {
    const descClean = stripMarkup(m.desc);
    pushEntry({
      id: `mat101-topic-${m.id}`,
      course: 'mat101',
      kind: 'topic',
      badge: 'Konu Başlığı',
      title: `${m.tag}: ${m.title}`,
      subtitle: `${m.chapterLabel} · ${m.pageRange} · ${m.midtermScope === 'after-midterm' ? 'Final' : 'Vize'}`,
      searchableTitle: `${m.tag} ${m.title} ${m.chapterLabel} ${m.pageRange}`,
      searchableBody: `${descClean} ${m.midtermCutoffNote || ''}`,
      displayText: descClean,
      nav: { course: 'mat101', kind: 'topic', unitId: m.id, topMode: 'learn', subTab: 'interactive' },
    });

    m.slides.forEach((s, idx) => {
      const bodyClean = stripMarkup(
        `${s.explanation} ${s.summaryPoints.join(' ')} ${s.visualCaption || ''} ${s.keyFormula || ''}`
      );
      pushEntry({
        id: `mat101-slide-${m.id}-${s.n}-${idx}`,
        course: 'mat101',
        kind: 'slide',
        badge: 'Lecture Notes',
        title: stripMarkup(s.t),
        subtitle: `${m.tag} · ${LECTURE_NOTES_LABEL} · s.${s.n}`,
        searchableTitle: `${stripMarkup(s.t)} ${m.tag} sayfa ${s.n}`,
        searchableBody: bodyClean,
        displayText: stripMarkup(s.explanation),
        dedupKey: `mat101::${LECTURE_NOTES_PDF}::${s.n}`,
        nav: {
          course: 'mat101',
          kind: 'slide',
          unitId: m.id,
          slideIdx: idx,
          pdfFile: LECTURE_NOTES_PDF,
          pdfLabel: LECTURE_NOTES_LABEL,
          pageNumber: s.n,
          topMode: 'learn',
          subTab: 'slides',
        },
      });
    });

    m.hapBilgiler.forEach((h, idx) => {
      const qClean = stripMarkup(h.q);
      const aClean = stripMarkup(h.a);
      pushEntry({
        id: `mat101-hap-${m.id}-${idx}`,
        course: 'mat101',
        kind: 'hap',
        badge: 'Hap Bilgi',
        title: `${h.badge}: ${qClean}`,
        subtitle: `${m.tag} · s.${h.pdfPage}`,
        searchableTitle: `${h.badge} ${qClean}`,
        searchableBody: aClean,
        displayText: `${qClean} ${aClean}`,
        nav: { course: 'mat101', kind: 'hap', unitId: m.id, topMode: 'learn', subTab: 'hap' },
      });
    });

    m.summaryA4.forEach((sec, idx) => {
      const itemsClean = stripMarkup(sec.items.join(' • '));
      pushEntry({
        id: `mat101-a4-${m.id}-${idx}`,
        course: 'mat101',
        kind: 'a4',
        badge: 'A4 Özet',
        title: stripMarkup(sec.h),
        subtitle: `${m.tag} · ${m.title}`,
        searchableTitle: `${stripMarkup(sec.h)} ${m.title}`,
        searchableBody: itemsClean,
        displayText: itemsClean,
        nav: { course: 'mat101', kind: 'a4', unitId: m.id, topMode: 'learn', subTab: 'a4' },
      });
    });
  });

  MAT101_PAST_MIDTERMS.forEach((paper) => {
    paper.questions.forEach((q) => {
      const bodyClean = stripMarkup(
        `${q.questionLatex} ${q.stepByStepSolution.join(' ')} ${q.keyTakeaway}`
      );
      pushEntry({
        id: `mat101-midterm-${paper.id}-q${q.num}`,
        course: 'mat101',
        kind: 'exam',
        badge: 'Çıkmış Vize',
        title: `${paper.yearLabel} (${paper.groupLabel}) · Soru ${q.num}: ${q.topicTag}`,
        subtitle: `${paper.pdfLabel} · s.${q.questionPage}`,
        searchableTitle: `${paper.yearLabel} ${paper.groupLabel} ${q.topicTag} Soru ${q.num}`,
        searchableBody: bodyClean,
        displayText: bodyClean,
        nav: {
          course: 'mat101',
          kind: 'exam',
          pdfFile: paper.pdfFile,
          pdfLabel: paper.pdfLabel,
          pageNumber: q.questionPage,
          topMode: 'midterms',
        },
      });
    });
  });

  CALCULUS1_ORDERED_PLAYLIST.forEach((v) => {
    pushEntry({
      id: `mat101-video-${v.orderLabel}-${v.id}`,
      course: 'mat101',
      kind: 'video',
      badge: `Video #${v.orderLabel}`,
      title: v.title,
      subtitle: `${v.topicLabel}${v.slidePage ? ` · s.${v.slidePage}` : ''}`,
      searchableTitle: `${v.title} ${v.topicLabel} ${v.orderLabel}`,
      searchableBody: v.topicLabel,
      displayText: `${v.topicLabel} — ${v.title}`,
      nav: {
        course: 'mat101',
        kind: 'video',
        unitId: v.moduleId,
        pageNumber: v.slidePage,
        topMode: 'videos',
      },
    });
  });

  // MAT101 Study Question Sets (Exercise 1, Problem Set 1, Problem Set 2)
  MAT101_STUDY_SETS.forEach((studySet) => {
    studySet.questions.forEach((q) => {
      const combinedParts = stripMarkup(
        q.parts
          .map((pt) => `${pt.label} ${pt.promptLatex} ${pt.finalAnswerLatex} ${pt.steps.join(' ')}`)
          .join(' ')
      );
      const overviewClean = stripMarkup(q.overviewLatex || '');
      const takeawayClean = stripMarkup(q.keyTakeaway);
      pushEntry({
        id: `mat101-study-${studySet.id}-q${q.num}`,
        course: 'mat101',
        kind: 'exam',
        badge: 'Çalışma Sorusu',
        title: `${studySet.title} · S${q.num}: ${q.title}`,
        subtitle: `${q.topicTag} · ${studySet.moduleRange} · s.${q.questionPage}`,
        searchableTitle: `${studySet.title} ${q.title} ${q.topicTag} soru ${q.num}`,
        searchableBody: `${overviewClean} ${combinedParts} ${takeawayClean}`,
        displayText: `${q.title} — ${takeawayClean}`,
        nav: {
          course: 'mat101',
          kind: 'exam',
          topMode: 'study-questions',
          studySetId: studySet.id,
        },
      });
    });
  });

  // --- 4. FIZ103 (Bilingual TR + EN) ---
  FIZ103_MODULES.forEach((m) => {
    const descTr = stripMarkup(m.desc.tr);
    const descEn = stripMarkup(m.desc.en);
    pushEntry({
      id: `fiz103-topic-${m.id}`,
      course: 'fiz103',
      kind: 'topic',
      badge: 'Konu Başlığı',
      title: `${m.tag.tr}: ${m.title.tr} (${m.title.en})`,
      subtitle: `${m.chapterLabel.tr} · ${m.pageRange}`,
      searchableTitle: `${m.tag.tr} ${m.tag.en} ${m.title.tr} ${m.title.en} ${m.chapterLabel.tr} ${m.chapterLabel.en} ${m.pageRange}`,
      searchableBody: `${descTr} ${descEn} ${m.midtermScopeNote?.tr || ''} ${m.midtermScopeNote?.en || ''}`,
      displayText: descTr,
      nav: { course: 'fiz103', kind: 'topic', unitId: m.id, topMode: 'learn', subTab: 'interactive' },
    });

    m.slides.forEach((s, idx) => {
      const titleTr = stripMarkup(s.t.tr);
      const titleEn = stripMarkup(s.t.en);
      const bodyClean = stripMarkup(
        `${s.explanation.tr} ${s.explanation.en} ${s.summaryPoints.map((p) => `${p.tr} ${p.en}`).join(' ')} ${s.visualCaption?.tr || ''} ${s.visualCaption?.en || ''} ${s.keyFormula || ''}`
      );
      pushEntry({
        id: `fiz103-slide-${m.id}-${s.n}-${idx}`,
        course: 'fiz103',
        kind: 'slide',
        badge: 'Serway PDF',
        title: titleTr,
        subtitle: `${m.tag.tr} · ${SERWAY_PDF_LABEL} · s.${s.n}`,
        searchableTitle: `${titleTr} ${titleEn} ${m.tag.tr} ${m.tag.en} sayfa ${s.n} page ${s.n}`,
        searchableBody: bodyClean,
        displayText: stripMarkup(s.explanation.tr),
        dedupKey: `fiz103::${SERWAY_PDF_FILE}::${s.n}`,
        nav: {
          course: 'fiz103',
          kind: 'slide',
          unitId: m.id,
          slideIdx: idx,
          pdfFile: SERWAY_PDF_FILE,
          pdfLabel: SERWAY_PDF_LABEL,
          pageNumber: s.n,
          topMode: 'learn',
          subTab: 'slides',
        },
      });
    });

    m.hapBilgiler.forEach((h, idx) => {
      const qTr = stripMarkup(h.q.tr);
      const qEn = stripMarkup(h.q.en);
      const aTr = stripMarkup(h.a.tr);
      const aEn = stripMarkup(h.a.en);
      pushEntry({
        id: `fiz103-hap-${m.id}-${idx}`,
        course: 'fiz103',
        kind: 'hap',
        badge: 'Hap Bilgi',
        title: `${h.badge.tr}: ${qTr}`,
        subtitle: `${m.tag.tr} · s.${h.pdfPage}`,
        searchableTitle: `${h.badge.tr} ${h.badge.en} ${qTr} ${qEn}`,
        searchableBody: `${aTr} ${aEn}`,
        displayText: `${qTr} ${aTr}`,
        nav: { course: 'fiz103', kind: 'hap', unitId: m.id, topMode: 'learn', subTab: 'hap' },
      });
    });

    m.summaryA4.forEach((sec, idx) => {
      const hTr = stripMarkup(sec.h.tr);
      const hEn = stripMarkup(sec.h.en);
      const itemsTr = stripMarkup(sec.items.map((it) => it.tr).join(' • '));
      const itemsEn = stripMarkup(sec.items.map((it) => it.en).join(' • '));
      pushEntry({
        id: `fiz103-a4-${m.id}-${idx}`,
        course: 'fiz103',
        kind: 'a4',
        badge: 'A4 Özet',
        title: hTr,
        subtitle: `${m.tag.tr} · ${m.title.tr}`,
        searchableTitle: `${hTr} ${hEn} ${m.title.tr} ${m.title.en}`,
        searchableBody: `${itemsTr} ${itemsEn}`,
        displayText: itemsTr,
        nav: { course: 'fiz103', kind: 'a4', unitId: m.id, topMode: 'learn', subTab: 'a4' },
      });
    });
  });

  FIZ103_PAST_MIDTERMS.forEach((paper) => {
    paper.questions.forEach((q) => {
      const qTr = stripMarkup(q.questionLatex.tr);
      const qEn = stripMarkup(q.questionLatex.en);
      const stepsText = stripMarkup(
        q.stepByStepSolution.map((s) => `${s.tr} ${s.en}`).join(' ')
      );
      const takeawayTr = stripMarkup(q.keyTakeaway.tr);
      const takeawayEn = stripMarkup(q.keyTakeaway.en);
      pushEntry({
        id: `fiz103-midterm-${paper.id}-q${q.num}`,
        course: 'fiz103',
        kind: 'exam',
        badge: 'Çıkmış Vize',
        title: `${paper.yearLabel.tr} (${paper.groupLabel.tr}) · Soru ${q.num}: ${q.topicTag.tr}`,
        subtitle: `${paper.pdfLabel} · s.${q.questionPage}`,
        searchableTitle: `${paper.yearLabel.tr} ${paper.yearLabel.en} ${paper.groupLabel.tr} ${paper.groupLabel.en} ${q.topicTag.tr} ${q.topicTag.en} Soru ${q.num} Q${q.num}`,
        searchableBody: `${qTr} ${qEn} ${stepsText} ${takeawayTr} ${takeawayEn}`,
        displayText: `${qTr} ${takeawayTr}`,
        nav: {
          course: 'fiz103',
          kind: 'exam',
          pdfFile: paper.pdfFile,
          pdfLabel: paper.pdfLabel,
          pageNumber: q.questionPage,
          topMode: 'midterms',
        },
      });
    });
  });

  [...FIZ103_LECTURE_VIDEOS, ...FIZ103_HILAL_VIDEOS].forEach((v) => {
    const labelPrefix = v.source === 'necati-lectures' ? 'Necati Çelik' : 'Hilal Küçük';
    pushEntry({
      id: `fiz103-video-${v.source}-${v.order}-${v.id}`,
      course: 'fiz103',
      kind: 'video',
      badge: `${labelPrefix} #${v.order}`,
      title: v.title,
      subtitle: `${v.topicLabel.tr}${v.serwayPage ? ` · s.${v.serwayPage}` : ''}`,
      searchableTitle: `${v.title} ${v.author} ${v.topicLabel.tr} ${v.topicLabel.en}`,
      searchableBody: `${v.topicLabel.tr} ${v.topicLabel.en}`,
      displayText: `${v.topicLabel.tr} — ${v.title}`,
      nav: {
        course: 'fiz103',
        kind: 'video',
        unitId: v.moduleId,
        pageNumber: v.serwayPage,
        topMode: 'videos',
      },
    });
  });

  FIZ103_STUDY_SETS.forEach((studySet) => {
    studySet.questions.forEach((q) => {
      const combinedParts = stripMarkup(
        q.parts
          .map(
            (pt) =>
              `${pt.label} ${pt.promptLatex.tr} ${pt.promptLatex.en} ${pt.finalAnswerLatex.tr} ${pt.finalAnswerLatex.en} ${pt.steps
                .map((st) => `${st.tr} ${st.en}`)
                .join(' ')}`
          )
          .join(' ')
      );
      const overviewClean = stripMarkup(
        `${q.overviewLatex?.tr || ''} ${q.overviewLatex?.en || ''}`
      );
      const takeawayTr = stripMarkup(q.keyTakeaway.tr);
      const takeawayEn = stripMarkup(q.keyTakeaway.en);
      pushEntry({
        id: `fiz103-study-${studySet.id}-q${q.num}`,
        course: 'fiz103',
        kind: 'exam',
        badge: 'Klasik Çalışma',
        title: `${studySet.title.tr} · S${q.num}: ${q.title.tr}`,
        subtitle: `${q.topicTag.tr} · ${studySet.moduleRange} · s.${q.questionPage}`,
        searchableTitle: `${studySet.title.tr} ${studySet.title.en} ${q.title.tr} ${q.title.en} ${q.topicTag.tr} ${q.topicTag.en} soru ${q.num}`,
        searchableBody: `${overviewClean} ${combinedParts} ${takeawayTr} ${takeawayEn}`,
        displayText: `${q.title.tr} — ${takeawayTr}`,
        nav: {
          course: 'fiz103',
          kind: 'exam',
          topMode: 'study-questions',
          studySetId: studySet.id,
        },
      });
    });
  });

  cachedStructuredIndex = entries;
  return entries;
}

// --- Real Full-Text PDF Page Extraction Engine (pdfjs-dist) ---
const pdfEntriesCache = new Map<string, IndexedEntry[]>();
const pdfDoneSet = new Set<string>();
let pdfIndexingPromise: Promise<void> | null = null;
const progressListeners = new Set<() => void>();

export interface PdfIndexStatus {
  done: number;
  total: number;
  isIndexing: boolean;
}

export function getPdfIndexStatus(): PdfIndexStatus {
  return {
    done: pdfDoneSet.size,
    total: PDF_MANIFEST.length,
    isIndexing: pdfIndexingPromise !== null && pdfDoneSet.size < PDF_MANIFEST.length,
  };
}

export function subscribePdfIndexUpdates(cb: () => void): () => void {
  progressListeners.add(cb);
  return () => {
    progressListeners.delete(cb);
  };
}

function notifyProgress() {
  progressListeners.forEach((cb) => cb());
}

async function extractSinglePdf(entry: PdfManifestEntry): Promise<void> {
  if (pdfDoneSet.has(entry.pdfFile)) return;
  if (entry.pdfFile === SERWAY_PDF_FILE) {
    pdfDoneSet.add(entry.pdfFile);
    notifyProgress();
    return;
  }
  try {
    const pdfDoc = await loadPdfDocument(entry.pdfFile);
    const numPages = pdfDoc.numPages;
    const pages: IndexedEntry[] = [];

    for (let p = 1; p <= numPages; p++) {
      try {
        const page = await pdfDoc.getPage(p);
        const content = await page.getTextContent();
        const rawText = content.items
          .map((item) => ('str' in item ? item.str : ''))
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();

        if (!rawText) continue;

        let resolvedUnitId = entry.unitId;
        let subtitle = `${entry.pdfLabel} · Sayfa ${p}`;
        let title = `${entry.pdfLabel} — Sayfa ${p}`;

        if (entry.course === 'mat101' && entry.pdfFile === LECTURE_NOTES_PDF) {
          const modInfo = mapMat101PageToModule(p);
          resolvedUnitId = modInfo.id;
          subtitle = `${modInfo.tag} (${modInfo.title}) · s.${p}`;
          title = `${LECTURE_NOTES_LABEL} · Sayfa ${p}`;
        } else if (entry.course === 'fiz103' && entry.pdfFile === SERWAY_PDF_FILE) {
          const modInfo = mapFiz103PageToModule(p);
          resolvedUnitId = modInfo.id;
          subtitle = `${modInfo.tag} (${modInfo.title}) · s.${p}`;
          title = `${SERWAY_PDF_LABEL} · Sayfa ${p}`;
        }

        const firstLineSnippet = rawText.slice(0, 72).trim();
        if (firstLineSnippet.length > 8) {
          title = `${entry.pdfLabel} · s.${p}`;
        }

        pages.push({
          id: `rawpdf-${entry.course}-${entry.pdfFile}-p${p}`,
          course: entry.course,
          kind: 'pdf-page',
          badge: 'PDF İçeriği',
          title,
          subtitle,
          searchableTitle: `${entry.pdfLabel} sayfa ${p} ${entry.kindLabel}`,
          searchableBody: rawText,
          normTitle: normalizeTurkish(`${entry.pdfLabel} sayfa ${p} ${entry.kindLabel}`),
          normBody: normalizeTurkish(rawText),
          displayText: rawText,
          dedupKey: `${entry.course}::${entry.pdfFile}::${p}`,
          nav: {
            course: entry.course,
            kind: 'pdf-page',
            unitId: resolvedUnitId,
            pdfFile: entry.pdfFile,
            pdfLabel: entry.pdfLabel,
            pageNumber: p,
          },
        });
      } catch {
        // Ignore single-page extraction issues
      }
    }

    pdfEntriesCache.set(entry.pdfFile, pages);
  } catch {
    // Ignore failed PDF load
  } finally {
    pdfDoneSet.add(entry.pdfFile);
    notifyProgress();
  }
}

export function startPdfFullTextIndexing(priorityCourse?: CourseChoice): void {
  if (pdfDoneSet.size >= PDF_MANIFEST.length) return;
  if (pdfIndexingPromise) return;

  const ordered = [...PDF_MANIFEST].sort((a, b) => {
    if (priorityCourse) {
      if (a.course === priorityCourse && b.course !== priorityCourse) return -1;
      if (b.course === priorityCourse && a.course !== priorityCourse) return 1;
    }
    return 0;
  });

  pdfIndexingPromise = (async () => {
    for (const item of ordered) {
      if (!pdfDoneSet.has(item.pdfFile)) {
        await extractSinglePdf(item);
        // Yield to main thread between PDFs so typing stays responsive
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
    }
  })().finally(() => {
    if (pdfDoneSet.size >= PDF_MANIFEST.length) {
      pdfIndexingPromise = null;
    }
  });
}

function buildSnippet(text: string, normTokens: string[]): string {
  if (!text) return '';
  const normText = normalizeTurkish(text);
  let bestIdx = -1;
  for (const tok of normTokens) {
    const idx = normText.indexOf(tok);
    if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) {
      bestIdx = idx;
    }
  }
  if (bestIdx === -1) {
    return text.length > 120 ? `${text.slice(0, 117).trim()}...` : text;
  }

  // Approximate character offset back onto display text
  const ratio = text.length / Math.max(1, normText.length);
  const approxIdx = Math.floor(bestIdx * ratio);
  const start = Math.max(0, approxIdx - 38);
  const end = Math.min(text.length, start + 125);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < text.length ? '...' : '';
  return `${prefix}${text.slice(start, end).trim()}${suffix}`;
}

export function searchCourseTopicsAndPdfs(
  query: string,
  scopeCourse: CourseChoice | 'all',
  limit = 30
): SearchResultItem[] {
  const cleanQuery = query.trim();
  const normQuery = normalizeTurkish(cleanQuery);
  if (!normQuery) return [];

  const tokens = normQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const structured = buildStructuredIndex();
  const rawPdfPages: IndexedEntry[] = [];
  pdfEntriesCache.forEach((pages) => {
    for (const p of pages) rawPdfPages.push(p);
  });

  const allEntries = [...structured, ...rawPdfPages];
  const rawExactLower = cleanQuery.toLocaleLowerCase('tr-TR');

  const scored: Array<SearchResultItem & { dedupKey?: string }> = [];

  for (const entry of allEntries) {
    if (scopeCourse !== 'all' && entry.course !== scopeCourse) continue;

    const combinedNorm = `${entry.normTitle} ${entry.normBody}`;
    const allTokensMatch = tokens.every((tok) => combinedNorm.includes(tok));
    if (!allTokensMatch) continue;

    let score = 0;

    // Kind baseline priority
    if (entry.kind === 'topic') score += 90;
    else if (entry.kind === 'slide') score += 65;
    else if (entry.kind === 'hap') score += 55;
    else if (entry.kind === 'a4') score += 48;
    else if (entry.kind === 'exam') score += 40;
    else if (entry.kind === 'video') score += 35;
    else if (entry.kind === 'pdf-page') score += 28;

    // Title match boosts
    if (entry.normTitle.includes(normQuery)) score += 110;
    const titleTokenHits = tokens.filter((t) => entry.normTitle.includes(t)).length;
    score += titleTokenHits * 35;

    // Exact phrase match in body
    if (entry.normBody.includes(normQuery)) score += 35;

    // Exact Turkish diacritics match bonus
    const origCombined = `${entry.searchableTitle} ${entry.searchableBody}`.toLocaleLowerCase('tr-TR');
    if (origCombined.includes(rawExactLower)) score += 20;

    scored.push({
      id: entry.id,
      course: entry.course,
      kind: entry.kind,
      badge: entry.badge,
      title: entry.title,
      subtitle: entry.subtitle,
      snippet: buildSnippet(entry.displayText, tokens),
      score,
      nav: entry.nav,
      dedupKey: entry.dedupKey,
    });
  }

  // Sort by descending score
  scored.sort((a, b) => b.score - a.score);

  // Deduplicate curated slide vs raw PDF page on the exact same (course, pdfFile, pageNumber),
  // keeping the highest-scored entry (typically the curated slide if matched, or raw PDF page otherwise).
  const seenDedup = new Set<string>();
  const results: SearchResultItem[] = [];

  for (const item of scored) {
    if (item.dedupKey) {
      if (seenDedup.has(item.dedupKey)) continue;
      seenDedup.add(item.dedupKey);
    }
    results.push({
      id: item.id,
      course: item.course,
      kind: item.kind,
      badge: item.badge,
      title: item.title,
      subtitle: item.subtitle,
      snippet: item.snippet,
      score: item.score,
      nav: item.nav,
    });
    if (results.length >= limit) break;
  }

  return results;
}
