import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  BookOpen,
  Layers,
  Cpu,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Terminal,
} from 'lucide-react';
import { BM101WeekModule } from '../types/bm101';
import { InteractiveCardStack } from './SwipeDeckPrimitives';

interface BM101InteractiveLabsProps {
  week: BM101WeekModule;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number) => void;
}

interface TraceStep {
  stepNum: number;
  activeLine: number;
  title: string;
  whatHappens: string;
  memory: Array<{ scope: string; name: string; val: string; highlight?: boolean }>;
  stack?: Array<{ fn: string; vars: string; retAddr: string; active?: boolean }>;
  consoleOut: string;
  phase?: 'push' | 'base' | 'pop' | 'normal';
}

/* ============================================================
   HELPER: Generic Step-by-Step Execution & Memory Tracer UI
   ============================================================ */
const ExecutionTracerPanel: React.FC<{
  heading: string;
  codeLines: string[];
  steps: TraceStep[];
  accentLabel?: string;
}> = ({ heading, codeLines, steps, accentLabel }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [heading]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => {
      setStepIdx((s) => Math.min(steps.length - 1, s + 1));
    }, 1450);
    return () => window.clearTimeout(t);
  }, [playing, stepIdx, steps.length]);

  const cur = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      {/* Header & Controls */}
      <div className="flex flex-col items-center justify-between gap-3 border-b border-slate-200 pb-3 sm:flex-row sm:flex-wrap">
        <div className="min-w-0 text-center sm:text-left">
          {accentLabel && (
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#A55704]">
              {accentLabel}
            </div>
          )}
          <h3 className="text-sm sm:text-base font-extrabold text-[#09251C]">{heading}</h3>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Başa Al
          </button>
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <SkipBack className="h-3.5 w-3.5" />
            Önceki
          </button>
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg bg-[#09251C] px-3 py-1.5 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c]"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Durdur' : 'Oynat'}
          </button>
          <button
            type="button"
            disabled={stepIdx >= steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(steps.length - 1, s + 1));
            }}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg bg-[#A55704] px-3 py-1.5 text-xs font-bold text-[#F8EADC] hover:bg-[#894603] disabled:opacity-40"
          >
            Sonraki Adım
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Step Indicator Strip */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {steps.map((st, idx) => (
          <button
            key={st.stepNum}
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(idx);
            }}
            className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition-colors ${
              idx === stepIdx
                ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                : idx < stepIdx
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-slate-200 bg-[#FAF6F0] text-slate-600 hover:bg-[#F5ECE0]'
            }`}
          >
            Adım {st.stepNum}
          </button>
        ))}
      </div>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Code Column */}
        <div
          data-no-card-swipe="true"
          className="min-w-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-300">
            <span>C Kaynak Kodu</span>
            <span className="font-mono text-[#F3D2AF]">Satır {cur.activeLine}</span>
          </div>
          <div className="overflow-x-auto p-3 font-mono text-xs leading-6">
            {codeLines.map((line, i) => {
              const lineNum = i + 1;
              const isActive = lineNum === cur.activeLine;
              return (
                <div
                  key={lineNum}
                  className={`flex items-start gap-2.5 rounded px-2 ${
                    isActive ? 'bg-amber-500/25 font-bold text-amber-200 ring-1 ring-amber-400/50' : 'text-slate-300'
                  }`}
                >
                  <span className="w-5 shrink-0 select-none text-right text-slate-500">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">{line || ' '}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Stage: What happens + Memory + Call Stack + Console */}
        <div className="min-w-0 space-y-3.5 lg:col-span-7">
          {/* Step Explanation Banner */}
          <div
            className={`rounded-xl border p-3.5 ${
              cur.phase === 'base'
                ? 'border-emerald-300 bg-emerald-50'
                : cur.phase === 'pop'
                ? 'border-sky-300 bg-sky-50'
                : 'border-amber-300 bg-amber-50/80'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-extrabold uppercase text-[#09251C]">
                Adım {cur.stepNum} / {steps.length} · {cur.title}
              </span>
              {cur.phase && cur.phase !== 'normal' && (
                <span
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold ${
                    cur.phase === 'push'
                      ? 'bg-[#09251C] text-[#F8EADC]'
                      : cur.phase === 'base'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-sky-700 text-white'
                  }`}
                >
                  {cur.phase === 'push' && (
                    <>
                      <ArrowDown className="h-3 w-3" /> Yığıta Ekle (PUSH)
                    </>
                  )}
                  {cur.phase === 'base' && 'Temel Durum (BASE CASE)'}
                  {cur.phase === 'pop' && (
                    <>
                      <ArrowUp className="h-3 w-3" /> Geri Dön &amp; Çıkar (POP)
                    </>
                  )}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{cur.whatHappens}</p>
          </div>

          {/* Live Memory Cells */}
          <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3.5">
            <div className="mb-2 text-xs font-extrabold uppercase tracking-wide text-[#09251C]">
              Bu Adımda Bellekteki (RAM) Geçerli Değerler
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {cur.memory.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                    m.highlight
                      ? 'border-red-400 bg-red-50 font-bold text-red-950'
                      : 'border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold text-slate-500">{m.scope}</div>
                    <div className="font-mono font-bold text-[#09251C]">{m.name}</div>
                  </div>
                  <span className="shrink-0 rounded bg-[#09251C] px-2 py-0.5 font-mono text-xs font-bold text-[#F3D2AF]">
                    {m.val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Call Stack (if present for this tracer) */}
          {cur.stack && cur.stack.length > 0 && (
            <div className="rounded-xl border border-[#09251C]/25 bg-white p-3.5">
              <div className="mb-2 flex items-center justify-between text-xs font-extrabold uppercase tracking-wide text-[#09251C]">
                <span>Function Call Stack (Üstten Alta · LIFO)</span>
                <span className="font-mono text-[11px] text-slate-500">
                  Aktif Çerçeve: {cur.stack.length}
                </span>
              </div>
              <div className="space-y-1.5">
                {[...cur.stack].reverse().map((frame, fIdx) => (
                  <div
                    key={fIdx}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-xs ${
                      frame.active || fIdx === 0
                        ? 'border-[#A55704] bg-[#F8EADC]/70 font-bold text-[#09251C]'
                        : 'border-slate-200 bg-[#FAF6F0] text-slate-700'
                    }`}
                  >
                    <div>
                      <span className="text-[#A55704]">{fIdx === 0 ? '▶ ' : ''}</span>
                      <span>{frame.fn}</span>
                      <span className="ml-2 text-slate-600">[{frame.vars}]</span>
                    </div>
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] text-slate-700">
                      Dönüş: {frame.retAddr}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Console Output */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5 text-emerald-300">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">
              <Terminal className="h-3.5 w-3.5" />
              Bu Ana Kadar Konsol Ekran Çıktısı
            </div>
            <pre className="min-h-[36px] overflow-x-auto font-mono text-xs leading-relaxed">
              {cur.consoleOut || '(Henüz ekrana çıktı basılmadı)'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   WEEK 1 LAB: CPU/Memory + Lab 1 Average Simulator
   ============================================================ */
const Week1Lab: React.FC<{ onPeek: BM101InteractiveLabsProps['onPeekSlide'] }> = ({ onPeek }) => {
  const [n1, setN1] = useState(5);
  const [n2, setN2] = useState(8);
  const [useFloat, setUseFloat] = useState(true);
  const [activeComp, setActiveComp] = useState<'alu' | 'cu' | 'reg' | 'ram' | 'disk'>('alu');

  const compInfo = {
    alu: {
      title: 'ALU (Arithmetic Logic Unit)',
      desc: 'Toplama, çıkarma, çarpma, bölme gibi aritmetik işlemler ile (<, >, ==) karşılaştırma işlemlerini yürütür.',
    },
    cu: {
      title: 'CU (Control Unit — Kontrol Birimi)',
      desc: 'Bellekten komutları sırayla getirir, çözer ve ALU ile bellek arasındaki veri trafiğini koordine eder.',
    },
    reg: {
      title: 'Registers (Yazmaçlar)',
      desc: 'CPU içindeki en hızlı ancak en küçük kapasiteli geçici veri hücreleridir (PC, CIR, AC, MAR, MDR).',
    },
    ram: {
      title: 'Birincil Bellek (RAM — Volatile)',
      desc: 'Çalışan C programlarının değişkenlerini tutar. Elektrik kesildiğinde tüm veri silinir.',
    },
    disk: {
      title: 'İkincil Bellek (SSD / HDD — Non-volatile)',
      desc: 'Kaynak kodları (.c) ve derlenmiş .exe dosyalarını elektrik kesilse bile kalıcı olarak saklar.',
    },
  };

  const intAvg = Math.trunc((n1 + n2) / 2);
  const floatAvg = ((n1 + n2) / 2).toFixed(2);

  return (
    <InteractiveCardStack
      resetKey="w1"
      cards={[
        {
          id: 'w1-arch',
          badge: '1. Kart · Mimari',
          title: 'Bilgisayar Mimarisi: CPU & Bellek Etkileşimi',
          subtitle: 'Bileşene tıklayarak görevini ve geçicilik durumunu inceleyin.',
          headerRight: (
            <button
              type="button"
              onClick={() => onPeek('1__Giri__af4dadda.pdf', '1_ Giriş.pdf', 8)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
              1_ Giriş.pdf s.8
            </button>
          ),
          content: (
            <div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {(
                  [
                    { id: 'cu', label: 'Control Unit' },
                    { id: 'alu', label: 'ALU' },
                    { id: 'reg', label: 'Registers' },
                    { id: 'ram', label: 'RAM (Volatile)' },
                    { id: 'disk', label: 'SSD/HDD (Kalıcı)' },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setActiveComp(b.id)}
                    className={`rounded-lg border px-3 py-2.5 text-xs font-bold transition-colors ${
                      activeComp === b.id
                        ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                        : 'border-slate-200 bg-[#FAF6F0] text-slate-700 hover:bg-[#F5ECE0]'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 rounded-lg border border-[#A55704]/30 bg-[#FAF6F0] p-3.5">
                <div className="text-sm font-bold text-[#09251C]">{compInfo[activeComp].title}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{compInfo[activeComp].desc}</p>
              </div>
            </div>
          ),
        },
        {
          id: 'w1-avg',
          badge: '2. Kart · Lab 1',
          title: 'Lab 1 Simülatörü: İki Sayının Ortalaması (float vs int)',
          subtitle: 'Sayıları ve veri tipini değiştirerek %.2f çıktısının nasıl etkilendiğini görün.',
          headerRight: (
            <button
              type="button"
              onClick={() => onPeek('lab_260928_1e9ffad1.pdf', 'lab_260928.pdf', 10)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
              lab_260928.pdf s.10
            </button>
          ),
          content: (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <label className="mb-1 flex justify-between text-xs font-bold text-slate-700">
                    <span>1. Sayı (sayi1):</span>
                    <span className="font-mono text-[#09251C]">{n1}</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    value={n1}
                    onChange={(e) => setN1(Number(e.target.value))}
                    className="w-full accent-[#09251C]"
                  />
                </div>
                <div>
                  <label className="mb-1 flex justify-between text-xs font-bold text-slate-700">
                    <span>2. Sayı (sayi2):</span>
                    <span className="font-mono text-[#09251C]">{n2}</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    value={n2}
                    onChange={(e) => setN2(Number(e.target.value))}
                    className="w-full accent-[#09251C]"
                  />
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setUseFloat(true)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-xs font-bold ${
                      useFloat ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    float kullan (%.2f)
                  </button>
                  <button
                    type="button"
                    onClick={() => setUseFloat(false)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-xs font-bold ${
                      !useFloat ? 'border-red-700 bg-red-700 text-white' : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    int kullan (Tam Bölme)
                  </button>
                </div>
              </div>
              <div className="rounded-xl bg-slate-900 p-4 font-mono text-xs text-slate-100">
                <div className="text-slate-400">// Aktif Hesaplama</div>
                <div className="mt-1 text-sky-300">
                  {useFloat ? `float ort = (${n1}.0 + ${n2}.0) / 2;` : `int ort = (${n1} + ${n2}) / 2;`}
                </div>
                <div className="mt-3 border-t border-slate-700 pt-2 text-emerald-300">
                  Konsol Çıktısı: Ortalama: {useFloat ? floatAvg : intAvg}
                </div>
                {!useFloat && (n1 + n2) % 2 !== 0 && (
                  <div className="mt-2 text-amber-300">
                    Dikkat: ({n1}+{n2})/2 = {(n1 + n2) / 2} iken int kullanıldığı için .5 kesilip atıldı!
                  </div>
                )}
              </div>
            </div>
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 2 LAB: 6-Phase C Cycle + Flowchart Factorial Tracer
   ============================================================ */
const Week2Lab: React.FC<{ onPeek: BM101InteractiveLabsProps['onPeekSlide'] }> = ({ onPeek }) => {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [factInput, setFactInput] = useState(4);

  const phases = [
    { name: '1. Edit', file: 'prog.c', desc: 'Kaynak kod editörde yazılır ve diske kaydedilir.' },
    { name: '2. Preprocess', file: 'prog.i', desc: '#include ve #define önişlemci komutları koda açılır.' },
    { name: '3. Compile', file: 'prog.obj', desc: 'Derleyici söz dizimini kontrol edip makine/nesne koduna çevirir.' },
    { name: '4. Link', file: 'prog.exe', desc: 'printf, scanf gibi kütüphane fonksiyonları bağlanarak çalıştırılabilir dosya üretilir.' },
    { name: '5. Load', file: 'RAM', desc: 'Loader programı ikincil bellekten ana belleğe (RAM) yükler.' },
    { name: '6. Execute', file: 'CPU', desc: 'CPU komutları tek tek alır, çözer ve çalıştırır.' },
  ];

  // Dynamic Factorial Flowchart trace for chosen x
  const factSteps: TraceStep[] = [];
  let stepN = 1;
  factSteps.push({
    stepNum: stepN++,
    activeLine: 1,
    title: 'Başla & x Okuma',
    whatHappens: `Kullanıcıdan x = ${factInput} okundu ve sonuc = 1 olarak başlatıldı.`,
    memory: [
      { scope: 'Akış', name: 'x', val: String(factInput), highlight: true },
      { scope: 'Akış', name: 'sonuc', val: '1', highlight: true },
    ],
    consoleOut: '',
  });
  let curX = factInput;
  let curRes = 1;
  while (curX >= 1) {
    const prevRes = curRes;
    curRes = curX * curRes;
    factSteps.push({
      stepNum: stepN++,
      activeLine: 3,
      title: `Karar: x (${curX}) >= 1 → EVET`,
      whatHappens: `sonuc = ${curX} * ${prevRes} = ${curRes} hesaplandı; sonra x bir azaltılarak ${curX - 1} yapıldı.`,
      memory: [
        { scope: 'Akış', name: 'x (yeni)', val: String(curX - 1), highlight: true },
        { scope: 'Akış', name: 'sonuc', val: String(curRes), highlight: true },
      ],
      consoleOut: '',
    });
    curX -= 1;
  }
  factSteps.push({
    stepNum: stepN,
    activeLine: 5,
    title: `Karar: x (${curX}) >= 1 → HAYIR (Döngü Biter)`,
    whatHappens: `Koşul yanlış olduğu için döngüden çıkılır ve ekrana sonuc = ${curRes} yazdırılır.`,
    memory: [
      { scope: 'Akış', name: 'x', val: '0' },
      { scope: 'Akış', name: 'sonuc', val: String(curRes), highlight: true },
    ],
    consoleOut: `${factInput}! = ${curRes}`,
  });

  return (
    <InteractiveCardStack
      resetKey="w2"
      cards={[
        {
          id: 'w2-phases',
          badge: '1. Kart · 6 Faz',
          title: 'C Programı Geliştirme 6 Fazı (Ders 2 s.36)',
          subtitle: 'Her faza tıklayarak hangi dosyanın oluştuğunu ve hangi hataların nerede çıktığını inceleyin.',
          headerRight: (
            <button
              type="button"
              onClick={() => onPeek('2-_Algoritma_ve_Ak___Diyagramlar__5171d132.pdf', '2- Algoritma ve Akış Diyagramları.pdf', 36)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Ders 2 s.36
            </button>
          ),
          content: (
            <div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {phases.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setPhaseIdx(idx)}
                    className={`rounded-lg border p-2.5 text-left transition-colors ${
                      phaseIdx === idx
                        ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                        : 'border-slate-200 bg-[#FAF6F0] text-slate-800 hover:bg-[#F5ECE0]'
                    }`}
                  >
                    <div className="text-xs font-bold">{p.name}</div>
                    <div className={`mt-0.5 font-mono text-[11px] ${phaseIdx === idx ? 'text-[#F3D2AF]' : 'text-[#A55704]'}`}>
                      {p.file}
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-3 rounded-lg border border-slate-200 bg-[#FAF6F0] p-3 text-xs leading-relaxed text-slate-800">
                <strong className="text-[#09251C]">{phases[phaseIdx].name}:</strong> {phases[phaseIdx].desc}
              </div>
            </div>
          ),
        },
        {
          id: 'w2-fact',
          badge: '2. Kart · Akış Şeması',
          title: 'Lab 2 Faktöriyel Akışı & Bellek İzleyici',
          subtitle: 'Girdi değerini seçerek faktöriyel akış şemasını adım adım çalıştırın.',
          headerRight: (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {[3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setFactInput(n)}
                  className={`rounded-lg px-3 py-1 font-mono text-xs font-bold ${
                    factInput === n ? 'bg-[#09251C] text-[#F8EADC]' : 'border border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  x = {n}
                </button>
              ))}
            </div>
          ),
          content: (
            <ExecutionTracerPanel
              accentLabel="Lab 2 s.12 Akış Şeması Adım Takibi"
              heading={`Faktöriyel Akış Diyagramı Bellek İzleyici (x = ${factInput})`}
              codeLines={[
                'Oku x;  sonuc = 1;',
                'while (x >= 1) {',
                '    sonuc = x * sonuc;',
                '    x = x - 1;',
                '}  Yaz(sonuc);',
              ]}
              steps={factSteps}
            />
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 3 LAB: Scanf Memory Arrows + ++a/a++ + ASCII
   ============================================================ */
const Week3Lab: React.FC<{ onPeek: BM101InteractiveLabsProps['onPeekSlide'] }> = ({ onPeek }) => {
  const [asciiChar, setAsciiChar] = useState<'0' | 'A' | 'a' | '2'>('0');
  const [prefixInit, setPrefixInit] = useState(10);

  const asciiMap = {
    '0': { dec: 48, bin: '00110000' },
    '2': { dec: 50, bin: '00110010' },
    A: { dec: 65, bin: '01000001' },
    a: { dec: 97, bin: '01100001' },
  };

  const scanfSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 1,
      title: 'Değişken Tanımlama (RAM Yer Ayırma)',
      whatHappens: 'int a, b, c; ile bellekte 3 adet 4-byte tam sayı kutusu ayrılır. İlk değerleri henüz tanımsız (çöp değer) durumdadır.',
      memory: [
        { scope: 'Adres 0x1000', name: 'a', val: '? (tanımsız)' },
        { scope: 'Adres 0x1004', name: 'b', val: '? (tanımsız)' },
        { scope: 'Adres 0x1008', name: 'c', val: '? (tanımsız)' },
      ],
      consoleOut: '',
    },
    {
      stepNum: 2,
      activeLine: 3,
      title: 'scanf("%d", &a) Çalışması',
      whatHappens: 'Kullanıcı klavyeden 5 yazar. &a adresi (0x1000) scanf’e verildiği için 5 doğrudan a hücresine yazılır!',
      memory: [
        { scope: 'Adres 0x1000', name: 'a', val: '5', highlight: true },
        { scope: 'Adres 0x1004', name: 'b', val: '?' },
        { scope: 'Adres 0x1008', name: 'c', val: '?' },
      ],
      consoleOut: '1. sayiyi girin: 5',
    },
    {
      stepNum: 3,
      activeLine: 5,
      title: 'scanf("%d", &b) Çalışması',
      whatHappens: 'Kullanıcı klavyeden 7 yazar. &b adresi (0x1004) üzerinden b hücresi 7 olarak güncellenir.',
      memory: [
        { scope: 'Adres 0x1000', name: 'a', val: '5' },
        { scope: 'Adres 0x1004', name: 'b', val: '7', highlight: true },
        { scope: 'Adres 0x1008', name: 'c', val: '?' },
      ],
      consoleOut: '1. sayiyi girin: 5\n2. sayiyi girin: 7',
    },
    {
      stepNum: 4,
      activeLine: 6,
      title: 'c = a + b Hesaplaması',
      whatHappens: 'Bellekten a (5) ve b (7) okunup ALU’da toplanır; 12 sonucu c (0x1008) hücresine yazılır.',
      memory: [
        { scope: 'Adres 0x1000', name: 'a', val: '5' },
        { scope: 'Adres 0x1004', name: 'b', val: '7' },
        { scope: 'Adres 0x1008', name: 'c', val: '12', highlight: true },
      ],
      consoleOut: '1. sayiyi girin: 5\n2. sayiyi girin: 7',
    },
    {
      stepNum: 5,
      activeLine: 7,
      title: 'printf("%d+%d=%d", a, b, c)',
      whatHappens: 'Üç değişkenin güncel bellek değerleri okunarak formatlı şekilde konsola basılır.',
      memory: [
        { scope: 'Adres 0x1000', name: 'a', val: '5' },
        { scope: 'Adres 0x1004', name: 'b', val: '7' },
        { scope: 'Adres 0x1008', name: 'c', val: '12' },
      ],
      consoleOut: '1. sayiyi girin: 5\n2. sayiyi girin: 7\n5+7=12',
    },
  ];

  return (
    <InteractiveCardStack
      resetKey="w3"
      cards={[
        {
          id: 'w3-scanf',
          badge: '1. Kart · scanf & RAM',
          title: 'scanf ve RAM Hücresi Adım Adım Güncelleme',
          subtitle: 'Lab 3 Sayfa 30 Scanf Bellek Diyagramının Birebir Adım Simülasyonu',
          headerRight: (
            <button
              type="button"
              onClick={() => onPeek('lab_261012_77753471.pdf', 'lab_261012.pdf', 30)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Slaytı Gör (lab_261012.pdf s.30)
            </button>
          ),
          content: (
            <ExecutionTracerPanel
              accentLabel="Lab 3 s.30 Bellek ve İşaretçi (&) İzleme"
              heading="scanf(&a) Bellek Güncellemesi"
              codeLines={[
                'int a, b, c;',
                'printf("1. sayiyi girin: ");',
                'scanf("%d", &a);',
                'printf("2. sayiyi girin: ");',
                'scanf("%d", &b);',
                'c = a + b;',
                'printf("%d+%d=%d", a, b, c);',
              ]}
              steps={scanfSteps}
            />
          ),
        },
        {
          id: 'w3-ascii',
          badge: '2. Kart · ASCII',
          title: 'ASCII %c / %d Dönüştürücü (Lab 3 s.26–27)',
          subtitle: 'Karakter seçerek %c, %d ve 8-bit ikili gösterim farkını inceleyin.',
          content: (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {(['0', '2', 'A', 'a'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setAsciiChar(c)}
                    className={`min-h-[40px] rounded-lg border px-4 py-2 font-mono text-xs font-bold ${
                      asciiChar === c ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]' : 'bg-[#FAF6F0] text-slate-700'
                    }`}
                  >
                    &apos;{c}&apos;
                  </button>
                ))}
              </div>
              <div className="rounded-lg bg-slate-900 p-4 font-mono text-xs text-slate-100 space-y-1.5">
                <div>printf(&quot;%c&quot;, c) → <span className="text-emerald-300">{asciiChar}</span></div>
                <div>printf(&quot;%d&quot;, c) → <span className="text-sky-300">{asciiMap[asciiChar].dec}</span></div>
                <div>8-bit İkili → <span className="text-amber-300">{asciiMap[asciiChar].bin}</span></div>
              </div>
            </div>
          ),
        },
        {
          id: 'w3-inc',
          badge: '3. Kart · ++a / a++',
          title: 'Ön vs Son Artırım (++a ve a++)',
          subtitle: 'Başlangıç değerini değiştirerek ön ve son artırım farkını karşılaştırın.',
          content: (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-extrabold text-[#09251C]">
                <span>Başlangıç Değeri a =</span>
                <input
                  type="number"
                  value={prefixInit}
                  onChange={(e) => setPrefixInit(Number(e.target.value) || 0)}
                  className="w-20 rounded-lg border border-slate-300 px-3 py-1.5 text-center font-mono text-sm"
                />
              </div>
              <div className="space-y-2 rounded-lg bg-slate-900 p-4 font-mono text-xs text-slate-100">
                <div>Başlangıç: a = {prefixInit}</div>
                <div className="text-sky-300">b = ++a; → Önce a={prefixInit + 1}, sonra b={prefixInit + 1}</div>
                <div className="text-amber-300">b = a++; (sıfırdan) → Önce b={prefixInit}, sonra a={prefixInit + 1}</div>
              </div>
            </div>
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 4 LAB: Control Flow, Nested Loop & == vs = Tracer
   ============================================================ */
const Week4Lab: React.FC<{ onPeek: BM101InteractiveLabsProps['onPeekSlide'] }> = ({ onPeek }) => {

  const whileSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 1,
      title: 'Başlangıç Ataması',
      whatHappens: 'product değişkeni 3 olarak bellekte oluşturulur.',
      memory: [{ scope: 'main', name: 'product', val: '3', highlight: true }],
      consoleOut: '',
    },
    {
      stepNum: 2,
      activeLine: 2,
      title: '1. Koşul: 3 <= 100 (DOĞRU)',
      whatHappens: '3 <= 100 sağlandığı için gövde çalışır: product = 3 * 3 = 9.',
      memory: [{ scope: 'main', name: 'product', val: '9', highlight: true }],
      consoleOut: '',
    },
    {
      stepNum: 3,
      activeLine: 3,
      title: '2. Koşul: 9 <= 100 (DOĞRU)',
      whatHappens: 'product = 3 * 9 = 27 olur.',
      memory: [{ scope: 'main', name: 'product', val: '27', highlight: true }],
      consoleOut: '',
    },
    {
      stepNum: 4,
      activeLine: 3,
      title: '3. Koşul: 27 <= 100 (DOĞRU)',
      whatHappens: 'product = 3 * 27 = 81 olur.',
      memory: [{ scope: 'main', name: 'product', val: '81', highlight: true }],
      consoleOut: '',
    },
    {
      stepNum: 5,
      activeLine: 3,
      title: '4. Koşul: 81 <= 100 (DOĞRU)',
      whatHappens: '81 hâlâ 100’den küçük olduğu için döngü bir kez daha çalışır: product = 3 * 81 = 243!',
      memory: [{ scope: 'main', name: 'product', val: '243', highlight: true }],
      consoleOut: '',
    },
    {
      stepNum: 6,
      activeLine: 5,
      title: '5. Koşul: 243 <= 100 (YANLIŞ → Çıkış)',
      whatHappens: 'Koşul sağlanmaz ve döngüden çıkılır. Sınavda sık sorulan sonuç: product = 243.',
      memory: [{ scope: 'main', name: 'product', val: '243', highlight: true }],
      consoleOut: 'Sonuc: 243',
    },
  ];

  const nestedSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 1,
      title: 'm = 0 Başlangıcı',
      whatHappens: 'Dış döngü m=0 ile başlar. İç döngü n=0 için n < m (0 < 0) YANLIŞ olduğundan hiç çalışmaz.',
      memory: [
        { scope: 'Dış for', name: 'm', val: '0', highlight: true },
        { scope: 'İç for', name: 'n', val: '0 (girmedi)' },
      ],
      consoleOut: 'B',
    },
    {
      stepNum: 2,
      activeLine: 3,
      title: 'm = 1 Turu (n=0 → 1 kez A)',
      whatHappens: 'n=0 (< 1) için 1 kez "A" basılır. n=1 olunca iç döngü biter ve "B\\n" basılır.',
      memory: [
        { scope: 'Dış for', name: 'm', val: '1', highlight: true },
        { scope: 'İç for', name: 'n', val: '1 (çıkış)' },
      ],
      consoleOut: 'B\nAB',
    },
    {
      stepNum: 3,
      activeLine: 3,
      title: 'm = 2 Turu (n=0, 1 → 2 kez A)',
      whatHappens: 'İç döngü n=0 ve n=1 için 2 kez "A" basar, sonra "B\\n" eklenir.',
      memory: [
        { scope: 'Dış for', name: 'm', val: '2', highlight: true },
        { scope: 'İç for', name: 'n', val: '2 (çıkış)' },
      ],
      consoleOut: 'B\nAB\nAAB',
    },
    {
      stepNum: 4,
      activeLine: 5,
      title: 'm = 3 Turu (n=0, 1, 2 → 3 kez A)',
      whatHappens: 'İç döngü 3 kez "A" basar ve "B\\n" ile 4. satır tamamlanır. Ardından m=4 olunca dış döngü biter.',
      memory: [
        { scope: 'Dış for', name: 'm', val: '4 (bitti)', highlight: true },
        { scope: 'İç for', name: 'n', val: '3' },
      ],
      consoleOut: 'B\nAB\nAAB\nAAAB',
    },
  ];

  const cbSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 2,
      title: 'i = 1, 2 Turları',
      whatHappens: 'i=1 ve i=2 için continue/break koşulu sağlanmaz; 1 ve 2 yazdırılır.',
      memory: [{ scope: 'for', name: 'i', val: '2', highlight: true }],
      consoleOut: '1 2 ',
    },
    {
      stepNum: 2,
      activeLine: 3,
      title: 'i = 3 → continue!',
      whatHappens: 'if (i == 3) continue; çalışır! printf satırı atlanır, i++ ile i=4 olur.',
      memory: [{ scope: 'for', name: 'i', val: '3 (atlandı)', highlight: true }],
      consoleOut: '1 2 ',
    },
    {
      stepNum: 3,
      activeLine: 5,
      title: 'i = 4 → Yazdırılır',
      whatHappens: 'i=4 için hem continue hem break yanlıştır, 4 ekrana basılır.',
      memory: [{ scope: 'for', name: 'i', val: '4', highlight: true }],
      consoleOut: '1 2 4 ',
    },
    {
      stepNum: 4,
      activeLine: 4,
      title: 'i = 5 → break! (Tam Çıkış)',
      whatHappens: 'if (i == 5) break; döngüyü tamamen kırar. 5 ve 6 yazdırılmaz.',
      memory: [{ scope: 'for', name: 'i', val: '5 (kırıldı)', highlight: true }],
      consoleOut: '1 2 4 ',
    },
  ];

  const lab4Btn = (
    <button
      type="button"
      onClick={() => onPeek('lab_261019_d96f8c28.pdf', 'lab_261019.pdf', 30)}
      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C]"
    >
      <BookOpen className="h-3.5 w-3.5" />
      Lab 4 Slaytı
    </button>
  );

  return (
    <InteractiveCardStack
      resetKey="w4"
      cards={[
        {
          id: 'w4-nested',
          badge: '1. Kart · İç İçe Döngü',
          title: 'İç İçe Döngü (B / AB / AAB)',
          subtitle: 'm ve n sayaçları ile adım adım satır oluşumunu izleyin.',
          headerRight: lab4Btn,
          content: (
            <ExecutionTracerPanel
              accentLabel="Lab 4 s.30–31 İç İçe Döngü"
              heading="m ve n Sayaçları ile Adım Adım Satır Oluşumu"
              codeLines={[
                'for (int m = 0; m < 4; m++) {',
                '    for (int n = 0; n < m; n++)',
                '        printf("A");',
                '    printf("B\\n");',
                '}',
              ]}
              steps={nestedSteps}
            />
          ),
        },
        {
          id: 'w4-while',
          badge: '2. Kart · while <= 100',
          title: 'while (product <= 100) Adım Adım Bellek İzleme',
          subtitle: 'Döngü çıkışındaki sınır değerini adım adım görün.',
          headerRight: lab4Btn,
          content: (
            <ExecutionTracerPanel
              accentLabel="Ders 4 s.23 while Örneği"
              heading="while (product <= 100) Bellek İzleme"
              codeLines={[
                'int product = 3;',
                'while (product <= 100) {',
                '    product = 3 * product;',
                '}',
                'printf("Sonuc: %d", product);',
              ]}
              steps={whileSteps}
            />
          ),
        },
        {
          id: 'w4-cb',
          badge: '3. Kart · continue/break',
          title: 'continue vs break Akış İzleme',
          subtitle: 'continue turu atlar, break döngüden tamamen çıkar.',
          headerRight: lab4Btn,
          content: (
            <ExecutionTracerPanel
              accentLabel="Lab 4 s.28–29 Akış Kırıcılar"
              heading="continue ve break Farkı Adım İzleyicisi"
              codeLines={[
                'for (int i = 1; i <= 6; i++) {',
                '    // Tur baslangici',
                '    if (i == 3) continue;',
                '    if (i == 5) break;',
                '    printf("%d ", i);',
                '}',
              ]}
              steps={cbSteps}
            />
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 5 LAB: Scope (Global vs Local vs Block) & Static Tracer
   ============================================================ */
const Week5Lab: React.FC<{ onPeek: BM101InteractiveLabsProps['onPeekSlide'] }> = ({ onPeek }) => {

  const lab5Steps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 8,
      title: 'main() Başlıyor & Yerel a = 10',
      whatHappens: 'main() Stack Frame açılır; yerel a = 10 oluşur. static int a henüz fonk() çağrılmadığı için ilk çağrıyı bekler.',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10', highlight: true },
        { scope: 'Static Bellek (fonk)', name: 'a (static)', val: '3 (hazır)' },
      ],
      stack: [{ fn: 'main()', vars: 'a = 10', retAddr: 'OS', active: true }],
      consoleOut: 'main() a=10',
      phase: 'normal',
    },
    {
      stepNum: 2,
      activeLine: 2,
      title: '1. fonk() Çağrısı (PUSH)',
      whatHappens: 'fonk() yığıta eklenir. static int a = 3 ilk ve SON kez atanır. Ekrana "fonk() a=3" yazılır, ardından a *= 2 ile static a = 6 olur!',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10' },
        { scope: 'Static Bellek (fonk)', name: 'a (static)', val: '3 -> 6', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'a = 10', retAddr: 'OS' },
        { fn: 'fonk()', vars: 'static a = 6', retAddr: 'main Satır 11', active: true },
      ],
      consoleOut: 'main() a=10\nfonk() a=3',
      phase: 'push',
    },
    {
      stepNum: 3,
      activeLine: 11,
      title: 'fonk() Bitti (POP) → main() Devam',
      whatHappens: 'fonk() frame’i stack’ten çıkarılır ANCAK static a=6 değeri kalıcı bellekte YAŞAR! main’deki a hâlâ 10’dur.',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10', highlight: true },
        { scope: 'Static Bellek (fonk)', name: 'a (static)', val: '6 (korunuyor)' },
      ],
      stack: [{ fn: 'main()', vars: 'a = 10', retAddr: 'OS', active: true }],
      consoleOut: 'main() a=10\nfonk() a=3\nmain() a=10',
      phase: 'pop',
    },
    {
      stepNum: 4,
      activeLine: 3,
      title: '2. fonk() Çağrısı (PUSH)',
      whatHappens: 'fonk() tekrar çağrılır. static int a = 3 satırı BİR DAHA ÇALIŞMAZ! Kaldığı 6’yı basar, a *= 2 ile 12 olur.',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10' },
        { scope: 'Static Bellek (fonk)', name: 'a (static)', val: '6 -> 12', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'a = 10', retAddr: 'OS' },
        { fn: 'fonk()', vars: 'static a = 12', retAddr: 'main Satır 13', active: true },
      ],
      consoleOut: 'main() a=10\nfonk() a=3\nmain() a=10\nfonk() a=6',
      phase: 'push',
    },
    {
      stepNum: 5,
      activeLine: 13,
      title: 'KRİTİK TUZAK: printf("main() a=%d", fonk())',
      whatHappens: 'printf yazdırılmadan ÖNCE 3. kez fonk() çağrılır! Kaldığı 12’yi ekrana basar ("fonk() a=12"), a *= 2 ile 24 yapar ve 24 döndürür.',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10 (değişmedi)' },
        { scope: 'Static Bellek (fonk)', name: 'a (static)', val: '12 -> 24', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'a = 10', retAddr: 'OS' },
        { fn: 'fonk()', vars: 'static a = 24, ret = 24', retAddr: 'main printf içi', active: true },
      ],
      consoleOut: 'main() a=10\nfonk() a=3\nmain() a=10\nfonk() a=6\nfonk() a=12',
      phase: 'push',
    },
    {
      stepNum: 6,
      activeLine: 13,
      title: 'fonk() 24 Döndürür → main printf Basar',
      whatHappens: 'fonk()’tan dönen 24 değeri main’deki printf tarafından ekrana yazılır: "main() a=24".',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10' },
        { scope: 'Static Bellek', name: 'fonk.a (static)', val: '24', highlight: true },
      ],
      stack: [{ fn: 'main()', vars: 'a = 10', retAddr: 'OS', active: true }],
      consoleOut: 'main() a=10\nfonk() a=3\nmain() a=10\nfonk() a=6\nfonk() a=12\nmain() a=24',
      phase: 'pop',
    },
  ];

  const deitelSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 10,
      title: 'main Dış Blok (x = 5) & İç Blok (x = 7)',
      whatHappens: 'Global x=1 vardır. main x=5 oluşturur, içindeki { int x = 7; } bloğuna girince iç x=7 main’in x=5’ini geçici olarak gölgeler.',
      memory: [
        { scope: 'Global', name: 'x', val: '1' },
        { scope: 'main Dış', name: 'x', val: '5' },
        { scope: 'main İç Blok', name: 'x', val: '7 (AKTİF)', highlight: true },
      ],
      consoleOut: 'ic blok x=7\nmain dis x=5',
    },
    {
      stepNum: 2,
      activeLine: 3,
      title: '1. Tur: useLocal() → useStaticLocal() → useGlobal()',
      whatHappens: 'useLocal yerel x=25→26 (silinir). useStaticLocal static x=50→51 (kalıcı). useGlobal kendi x’i olmadığı için Global x=1→10 yapar!',
      memory: [
        { scope: 'Global', name: 'x', val: '1 -> 10', highlight: true },
        { scope: 'useStaticLocal', name: 'static x', val: '50 -> 51', highlight: true },
        { scope: 'useLocal', name: 'x (auto)', val: '26 (çıkınca silindi)' },
        { scope: 'main Dış', name: 'x', val: '5' },
      ],
      consoleOut: 'useLocal: 25->26\nuseStatic: 50->51\nuseGlobal: 1->10',
    },
    {
      stepNum: 3,
      activeLine: 6,
      title: '2. Tur: Kalıcı Değerler Devam Eder',
      whatHappens: 'useLocal yeniden 25 başlar! useStaticLocal kaldığı 51’den 52’ye çıkar! useGlobal global 10’u 100 yapar! main x hâlâ 5’tir.',
      memory: [
        { scope: 'Global', name: 'x', val: '10 -> 100', highlight: true },
        { scope: 'useStaticLocal', name: 'static x', val: '51 -> 52', highlight: true },
        { scope: 'useLocal', name: 'x (auto)', val: '25 -> 26' },
        { scope: 'main Dış', name: 'x', val: '5 (DEĞİŞMEDİ)' },
      ],
      consoleOut: 'useLocal: 25->26\nuseStatic: 51->52\nuseGlobal: 10->100\nSon main x=5',
    },
  ];

  return (
    <InteractiveCardStack
      resetKey="w5"
      cards={[
        {
          id: 'w5-static',
          badge: '1. Kart · static & printf',
          title: 'Lab 5: static & printf Değerlendirme Sırası',
          subtitle: 'Static kalıcılığı ve printf içinde fonksiyon çağırma sırasını adım adım izleyin.',
          headerRight: (
            <button
              type="button"
              onClick={() => onPeek('lab_261026_b58eb079.pdf', 'lab_261026.pdf', 24)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Lab 5 Slaytı s.24
            </button>
          ),
          content: (
            <ExecutionTracerPanel
              accentLabel="Lab 5 s.24–25 Sınav Favorisi"
              heading="Static Kalıcılığı ve printf Değerlendirme Sırası"
              codeLines={[
                'int fonk() {',
                '    static int a = 3;',
                '    printf("fonk() a=%d\\n", a);',
                '    a *= 2;',
                '    return a;',
                '}',
                'int main() {',
                '    int a = 10;',
                '    printf("main() a=%d\\n", a);',
                '    fonk();',
                '    printf("main() a=%d\\n", a);',
                '    fonk();',
                '    printf("main() a=%d\\n", fonk());',
                '    return 0;',
                '}',
              ]}
              steps={lab5Steps}
            />
          ),
        },
        {
          id: 'w5-scope',
          badge: '2. Kart · Scope',
          title: 'Ders 5: Global vs Local vs Block vs Static',
          subtitle: 'Global, yerel, iç blok ve static kapsam kopyalarını takip edin.',
          headerRight: (
            <button
              type="button"
              onClick={() => onPeek('5-_Fonksiyonlar_-_Temel_b14f8ed4.pdf', '5- Fonksiyonlar - Temel.pdf', 17)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Ders 5 Slaytı s.17
            </button>
          ),
          content: (
            <ExecutionTracerPanel
              accentLabel="Ders 5 s.17–22 Tam Kapsam (Scope) Programı"
              heading="Global, Yerel, İç Blok ve Static Bellek Kopyaları"
              codeLines={[
                'int x = 1; // Global',
                'void useLocal() { int x = 25; x++; }',
                'void useStaticLocal() { static int x = 50; x++; }',
                'void useGlobal() { x *= 10; }',
                'int main() {',
                '    int x = 5;',
                '    { int x = 7; printf("%d", x); }',
                '    useLocal(); useStaticLocal(); useGlobal();',
                '    useLocal(); useStaticLocal(); useGlobal();',
                '    printf("Son main x=%d", x);',
                '}',
              ]}
              steps={deitelSteps}
            />
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 6 LAB: DETAILED FUNCTION CALL STACK & RECURSION
   ============================================================ */
const Week6Lab: React.FC<{ onPeek: BM101InteractiveLabsProps['onPeekSlide'] }> = ({ onPeek }) => {
  const [factN, setFactN] = useState<3 | 4 | 5>(4);
  const [recKind, setRecKind] = useState<'us' | 'fib'>('us');

  // Call Stack: Deitel fig05_06 (main -> square(a))
  const squareSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 7,
      title: 'Program Başlangıcı: main() Stack Frame PUSH',
      whatHappens: 'İşletim sistemi main() fonksiyonunu çağırır. Stack’e main çerçevesi eklenir: Dönüş adresi R1 (OS) ve yerel otomatik değişken a = 10.',
      memory: [{ scope: 'main() Otomatik Değişken', name: 'a', val: '10', highlight: true }],
      stack: [{ fn: 'main()', vars: 'a = 10', retAddr: 'R1 (OS)', active: true }],
      consoleOut: '',
      phase: 'push',
    },
    {
      stepNum: 2,
      activeLine: 8,
      title: 'square(a) Çağrılıyor → Yeni Frame PUSH (Step 1 -> Step 2)',
      whatHappens: 'main Satır 8’deki printf içinde square(a) çağrılır! a’nın değeri (10) kopyalanarak square içindeki x parametresine verilir. Dönüş noktası R2 (main printf içi) Stack’e kaydedilir.',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10' },
        { scope: 'square() Frame (Tepe)', name: 'x', val: '10', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'a = 10', retAddr: 'R1 (OS)' },
        { fn: 'square(x)', vars: 'x = 10', retAddr: 'R2 (main Satır 8)', active: true },
      ],
      consoleOut: '',
      phase: 'push',
    },
    {
      stepNum: 3,
      activeLine: 3,
      title: 'square İçinde Hesaplama ve Return (x * x = 100)',
      whatHappens: 'square fonksiyonu x * x = 10 * 10 = 100 değerini hesaplar ve R2 dönüş adresine geri dönmek üzere hazırlanır.',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10' },
        { scope: 'square() Frame (Tepe)', name: 'x / return', val: '10 -> 100', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'a = 10', retAddr: 'R1 (OS)' },
        { fn: 'square(x)', vars: 'x = 10, ret = 100', retAddr: 'R2 (main Satır 8)', active: true },
      ],
      consoleOut: '',
      phase: 'base',
    },
    {
      stepNum: 4,
      activeLine: 8,
      title: 'square Frame POP Edildi → Kontrol R2’ye Döndü',
      whatHappens: 'square çerçevesi bellekten silinir (x değişkeni yok olur!). Dönen 100 değeri main Satır 8’deki printf tarafından ekrana basılır.',
      memory: [
        { scope: 'main() Frame', name: 'a', val: '10' },
        { scope: 'square() Frame', name: 'x', val: '(POP edildi / Silindi)', highlight: true },
      ],
      stack: [{ fn: 'main()', vars: 'a = 10', retAddr: 'R1 (OS)', active: true }],
      consoleOut: '10 squared: 100',
      phase: 'pop',
    },
    {
      stepNum: 5,
      activeLine: 9,
      title: 'main() Return 0 → R1’e Dönüş (Stack Boşalır)',
      whatHappens: 'main() return 0 yapınca R1 dönüş adresiyle kontrol işletim sistemine döner ve tüm Call Stack temizlenir.',
      memory: [{ scope: 'Call Stack', name: 'Tüm Çerçeveler', val: 'Boşaltıldı' }],
      stack: [],
      consoleOut: '10 squared: 100',
      phase: 'pop',
    },
  ];

  // Multi-frame Procedure 1..4 + Overflow illustration
  const proc4Steps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 1,
      title: 'Proc1 -> Proc2 Çağrısı',
      whatHappens: 'Procedure 1 yürütülürken Procedure 2 çağrılır; Stack tepesine Proc2 eklenir.',
      memory: [
        { scope: 'Proc1', name: 'p1', val: '10' },
        { scope: 'Proc2', name: 'p2', val: '20', highlight: true },
      ],
      stack: [
        { fn: 'Procedure 1', vars: 'p1=10', retAddr: 'OS' },
        { fn: 'Procedure 2', vars: 'p2=20', retAddr: 'Proc1', active: true },
      ],
      consoleOut: 'Proc1 -> Proc2',
      phase: 'push',
    },
    {
      stepNum: 2,
      activeLine: 3,
      title: 'Proc2 -> Proc3 -> Proc4 (4 Katman Yığıt)',
      whatHappens: 'Zincirleme çağrılarla Procedure 3 ve ardından Procedure 4 yığıta push edilir. En üstte yalnızca Proc4 aktiftir, diğerleri bekler.',
      memory: [
        { scope: 'Proc1..3', name: 'p1, p2, p3', val: '10, 20, 30 (beklemede)' },
        { scope: 'Proc4 (Tepe)', name: 'p4', val: '40 (AKTİF)', highlight: true },
      ],
      stack: [
        { fn: 'Procedure 1', vars: 'p1=10', retAddr: 'OS' },
        { fn: 'Procedure 2', vars: 'p2=20', retAddr: 'Proc1' },
        { fn: 'Procedure 3', vars: 'p3=30', retAddr: 'Proc2' },
        { fn: 'Procedure 4', vars: 'p4=40', retAddr: 'Proc3', active: true },
      ],
      consoleOut: 'Proc1 -> Proc2 -> Proc3 -> Proc4',
      phase: 'push',
    },
    {
      stepNum: 3,
      activeLine: 5,
      title: 'Stack Overflow Riski (Eğer Durmazsa!)',
      whatHappens: 'Eğer bir fonksiyon durma koşulu olmadan sonsuz kez kendini çağırırsa binlerce Stack Frame bellek sınırını taşırır → Stack Overflow!',
      memory: [
        { scope: 'Yığıt Kapasitesi', name: 'Limit', val: 'DOLDU (Fatal Error)', highlight: true },
      ],
      stack: [
        { fn: 'Procedure 1..4', vars: '...', retAddr: '...' },
        { fn: 'Sonsuz Çağrı #N', vars: '...', retAddr: 'STACK OVERFLOW', active: true },
      ],
      consoleOut: 'HATA: Stack Overflow (Yığıt Taşması)!',
      phase: 'base',
    },
  ];

  // Dynamic Factorial Steps (Winding PUSH + Base Case + Unwinding POP) matching Ders 6 s.5-12
  const buildFactorialSteps = (n: number): TraceStep[] => {
    const steps: TraceStep[] = [];
    let sNum = 1;
    const stackFrames: Array<{ fn: string; vars: string; retAddr: string; active?: boolean }> = [
      { fn: 'main()', vars: `sonuc = bekler`, retAddr: 'OS' },
    ];

    // Winding phase
    for (let k = n; k >= 1; k--) {
      stackFrames.push({
        fn: `factorial(${k})`,
        vars: `n = ${k}`,
        retAddr: k === n ? 'main()' : `factorial(${k + 1})`,
      });
      const currentMem = stackFrames
        .filter((f) => f.fn !== 'main()')
        .map((f, idx, arr) => ({
          scope: f.fn,
          name: 'n',
          val: f.vars.replace('n = ', ''),
          highlight: idx === arr.length - 1,
        }));

      steps.push({
        stepNum: sNum++,
        activeLine: k === 1 ? 2 : 3,
        title: k === 1 ? `Base Case: factorial(1)` : `İleri Çağrı (PUSH): factorial(${k})`,
        whatHappens:
          k === 1
            ? `Durma koşuluna (n <= 1) ulaşıldı! factorial(1) doğrudan 1 döndürecek.`
            : `factorial(${k}), ${k} * factorial(${k - 1}) işlemini hesaplayabilmek için factorial(${k - 1})'i çağırır ve yığıtta bekler.`,
        memory: currentMem,
        stack: stackFrames.map((f, idx) => ({ ...f, active: idx === stackFrames.length - 1 })),
        consoleOut: '',
        phase: k === 1 ? 'base' : 'push',
      });
    }

    // Unwinding phase
    let acc = 1;
    for (let k = 1; k <= n; k++) {
      const prevAcc = acc;
      acc = k === 1 ? 1 : k * prevAcc;
      stackFrames.pop();
      const topFrame = stackFrames[stackFrames.length - 1];
      steps.push({
        stepNum: sNum++,
        activeLine: k === 1 ? 2 : 3,
        title: `Geri Çözülme (POP): factorial(${k}) → ${acc} Döndürür`,
        whatHappens:
          k === 1
            ? `factorial(1) = 1 döndürüldü ve Stack’ten POP edildi.`
            : `factorial(${k}) beklediği yanıtı (${prevAcc}) aldı: ${k} * ${prevAcc} = ${acc} hesaplayıp yukarıya döndürür!`,
        memory: [
          { scope: 'Dönüş Değeri', name: `factorial(${k})`, val: String(acc), highlight: true },
          { scope: 'Aktif Kalan', name: topFrame?.fn || 'main()', val: 'Devam ediyor' },
        ],
        stack: stackFrames.map((f, idx) => ({ ...f, active: idx === stackFrames.length - 1 })),
        consoleOut: k === n ? `${n}! = ${acc}` : '',
        phase: 'pop',
      });
    }
    return steps;
  };

  // Extra Recursion Tracers (Lab 6)
  const rakamSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 3,
      title: 'PUSH: rakamlarToplami(458)',
      whatHappens: '458 != 0 olduğu için son basamak 458 % 10 = 8 ayrılır ve rakamlarToplami(45) çağrılır.',
      memory: [{ scope: 'f(458)', name: 'n / sonBasamak', val: '458 / 8', highlight: true }],
      stack: [{ fn: 'f(458)', vars: '8 + f(45)', retAddr: 'main', active: true }],
      consoleOut: '',
      phase: 'push',
    },
    {
      stepNum: 2,
      activeLine: 3,
      title: 'PUSH: f(45) -> f(4) -> f(0)',
      whatHappens: 'f(45) → 5 + f(4); f(4) → 4 + f(0). f(0) içinde n == 0 Base Case sağlanır!',
      memory: [
        { scope: 'f(458)', name: 'bekleyen', val: '8 + f(45)' },
        { scope: 'f(45)', name: 'bekleyen', val: '5 + f(4)' },
        { scope: 'f(4)', name: 'bekleyen', val: '4 + f(0)' },
        { scope: 'f(0)', name: 'Base Case', val: 'return 0', highlight: true },
      ],
      stack: [
        { fn: 'f(458)', vars: '8 + f(45)', retAddr: 'main' },
        { fn: 'f(45)', vars: '5 + f(4)', retAddr: 'f(458)' },
        { fn: 'f(4)', vars: '4 + f(0)', retAddr: 'f(45)' },
        { fn: 'f(0)', vars: 'n=0 -> 0', retAddr: 'f(4)', active: true },
      ],
      consoleOut: '',
      phase: 'base',
    },
    {
      stepNum: 3,
      activeLine: 3,
      title: 'POP (Çözülme): 0 → 4 → 9 → 17',
      whatHappens: 'f(0)=0 döner → f(4): 4+0=4 → f(45): 5+4=9 → f(458): 8+9=17 main’e döner.',
      memory: [{ scope: 'Sonuç', name: 'rakamlarToplami(458)', val: '17', highlight: true }],
      stack: [{ fn: 'main()', vars: 'sonuc = 17', retAddr: 'OS', active: true }],
      consoleOut: 'Rakam Toplami: 17',
      phase: 'pop',
    },
  ];

  const usSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 3,
      title: 'PUSH: usAl(2, 3) -> usAl(2, 2) -> usAl(2, 1) -> usAl(2, 0)',
      whatHappens: 'us 0 olana kadar her çağrıda us bir azaltılarak yığıta yeni çerçeve açılır.',
      memory: [
        { scope: 'usAl(2,3)', name: 'bekleyen', val: '2 * usAl(2,2)' },
        { scope: 'usAl(2,2)', name: 'bekleyen', val: '2 * usAl(2,1)' },
        { scope: 'usAl(2,1)', name: 'bekleyen', val: '2 * usAl(2,0)' },
        { scope: 'usAl(2,0)', name: 'Base Case', val: 'return 1', highlight: true },
      ],
      stack: [
        { fn: 'usAl(2,3)', vars: 'us=3', retAddr: 'main' },
        { fn: 'usAl(2,2)', vars: 'us=2', retAddr: 'usAl(2,3)' },
        { fn: 'usAl(2,1)', vars: 'us=1', retAddr: 'usAl(2,2)' },
        { fn: 'usAl(2,0)', vars: 'us=0 -> 1', retAddr: 'usAl(2,1)', active: true },
      ],
      consoleOut: '',
      phase: 'base',
    },
    {
      stepNum: 2,
      activeLine: 3,
      title: 'POP (Çözülme): 1 → 2 → 4 → 8',
      whatHappens: 'usAl(2,0)=1 → usAl(2,1)=2*1=2 → usAl(2,2)=2*2=4 → usAl(2,3)=2*4=8 döner.',
      memory: [{ scope: 'Sonuç', name: 'usAl(2,3)', val: '8', highlight: true }],
      stack: [{ fn: 'main()', vars: 'sonuc = 8', retAddr: 'OS', active: true }],
      consoleOut: '2^3 = 8',
      phase: 'pop',
    },
  ];

  const fibSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 3,
      title: 'fibonacci(4) İkiye Dallanır: fib(3) + fib(2)',
      whatHappens: 'LIFO nedeniyle ÖNCE sol dal olan fib(3) sonuna kadar çözülür; fib(2) stack’te bekler.',
      memory: [
        { scope: 'fib(4)', name: 'bekleyen', val: 'fib(3) + fib(2)' },
        { scope: 'fib(3)', name: 'bekleyen', val: 'fib(2) + fib(1)', highlight: true },
      ],
      stack: [
        { fn: 'fib(4)', vars: 'n=4', retAddr: 'main' },
        { fn: 'fib(3)', vars: 'n=3', retAddr: 'fib(4) sol', active: true },
      ],
      consoleOut: '',
      phase: 'push',
    },
    {
      stepNum: 2,
      activeLine: 2,
      title: 'Sol Dal Çözümü: fib(2) = fib(1)+fib(0) = 1+0 = 1 → fib(3) = 1+1 = 2',
      whatHappens: 'fib(2) kendi alt çağrıları fib(1)=1 ve fib(0)=0’dan 1 döndürür. fib(3) = 1 + fib(1)(1) = 2 olarak tamamlanır.',
      memory: [
        { scope: 'fib(3)', name: 'sonuç', val: '2', highlight: true },
        { scope: 'fib(4)', name: 'kalan iş', val: '2 + fib(2)' },
      ],
      stack: [
        { fn: 'fib(4)', vars: 'sol=2, sağ=fib(2)', retAddr: 'main', active: true },
      ],
      consoleOut: '',
      phase: 'pop',
    },
    {
      stepNum: 3,
      activeLine: 3,
      title: 'Sağ Dal Tekrar Hesaplanır! fib(2) = 1 → fib(4) = 2 + 1 = 3',
      whatHappens: 'Önemli özellik: fib(2) sol tarafta hesaplanmış olsa da tekrar çağrılır (1 döner). Sonuç fib(4) = 2 + 1 = 3!',
      memory: [
        { scope: 'Sonuç', name: 'fibonacci(4)', val: '3', highlight: true },
      ],
      stack: [{ fn: 'main()', vars: 'sonuc = 3', retAddr: 'OS', active: true }],
      consoleOut: 'fibonacci(4) = 3',
      phase: 'pop',
    },
  ];

  const slideBtn = (page: number) => (
    <button
      type="button"
      onClick={() => onPeek('6-_Fonksiyonlar_-_2_709f35c9.pdf', '6- Fonksiyonlar - 2.pdf', page)}
      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
    >
      <BookOpen className="h-3.5 w-3.5" />
      Ders 6 s.{page}
    </button>
  );

  return (
    <InteractiveCardStack
      resetKey="w6"
      cards={[
        {
          id: 'w6-square',
          badge: '1. Kart · Call Stack',
          title: 'main → square(a) (R1 / R2)',
          subtitle: 'Call Stack Kuralı (LIFO): Her fonksiyon çağrısında tepede yeni Stack Frame açılır.',
          headerRight: slideBtn(17),
          content: (
            <ExecutionTracerPanel
              accentLabel="Ders 6 s.16–18 Deitel fig05_06.c"
              heading="main() -> square(a) Call Stack ve Return Location"
              codeLines={[
                'int square(int x) { // Step 2: x=10, R2',
                '    int kare = x * x;',
                '    return kare; // -> R2 adresine 100 döner',
                '}',
                '',
                'int main() { // Step 1: a=10, R1',
                '    int a = 10;',
                '    printf("%d squared: %d", a, square(a)); // R2',
                '    return 0; // -> R1 adresine döner',
                '}',
              ]}
              steps={squareSteps}
            />
          ),
        },
        {
          id: 'w6-proc4',
          badge: '2. Kart · Stack Overflow',
          title: 'Proc 1..4 & Stack Overflow Mekanizması',
          subtitle: 'Çok katmanlı çağrılar ve Base Case eksikliğinin yol açtığı yığıt taşması.',
          headerRight: (
            <span className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
              <AlertTriangle className="h-3.5 w-3.5" />
              Yığıt Taşması
            </span>
          ),
          content: (
            <ExecutionTracerPanel
              accentLabel="Ders 6 s.19–20 Çoklu Çerçeve & Taşma"
              heading="Çoklu Prosedür Çağrı Yığıtı ve Stack Overflow"
              codeLines={[
                'void proc1() { int p1=10; proc2(); }',
                'void proc2() { int p2=20; proc3(); }',
                'void proc3() { int p3=30; proc4(); }',
                'void proc4() { int p4=40; /* en üstte */ }',
                '// Base Case olmayan özyineleme -> Stack Overflow!',
              ]}
              steps={proc4Steps}
            />
          ),
        },
        {
          id: 'w6-fact',
          badge: '3. Kart · factorial(n)',
          title: 'Özyineli factorial(n) Sarılma & Çözülme',
          subtitle: 'Önce Base Case’e kadar çerçeveler PUSH edilir, sonra yukarıya doğru POP edilir.',
          headerRight: (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {([3, 4, 5] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setFactN(n)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                    factN === n ? 'bg-[#A55704] text-[#F8EADC]' : 'border border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  n = {n}
                </button>
              ))}
              {slideBtn(6)}
            </div>
          ),
          content: (
            <ExecutionTracerPanel
              accentLabel={`Ders 6 s.6–12 · factorial(${factN}) Yığıt Sarma & Çözülme`}
              heading={`Özyineli factorial(${factN}) Adım Adım İzleyici`}
              codeLines={[
                'long factorial(long n) {',
                '    if (n <= 1) return 1; // Base Case',
                '    return n * factorial(n - 1); // Recursive Step',
                '}',
              ]}
              steps={buildFactorialSteps(factN)}
            />
          ),
        },
        {
          id: 'w6-rakam',
          badge: '4. Kart · rakamlarToplami',
          title: 'Lab 6: rakamlarToplami(458)',
          subtitle: 'Basamak ayırma (% 10 ve / 10) ile özyinelemeli toplam hesabı.',
          headerRight: slideBtn(10),
          content: (
            <ExecutionTracerPanel
              accentLabel="Lab 6 s.10–11 Özyineleme"
              heading="rakamlarToplami(458) Adım Adım Yığıt Açılımı"
              codeLines={[
                'int rakamlarToplami(int n) {',
                '    if (n == 0) return 0;',
                '    return (n % 10) + rakamlarToplami(n / 10);',
                '}',
              ]}
              steps={rakamSteps}
            />
          ),
        },
        {
          id: 'w6-us-fib',
          badge: '5. Kart · Üs & Fibonacci',
          title: 'Lab 6: usAl(2, 3) & fibonacci(4)',
          subtitle: 'Üs alma ve çift dallı Fibonacci çağrı ağacını seçip inceleyin.',
          headerRight: (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                onClick={() => setRecKind('us')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                  recKind === 'us' ? 'bg-[#09251C] text-[#F8EADC]' : 'bg-[#F5ECE0] text-[#09251C]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                usAl(2, 3)
              </button>
              <button
                type="button"
                onClick={() => setRecKind('fib')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                  recKind === 'fib' ? 'bg-[#09251C] text-[#F8EADC]' : 'bg-[#F5ECE0] text-[#09251C]'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" />
                fibonacci(4)
              </button>
            </div>
          ),
          content:
            recKind === 'us' ? (
              <ExecutionTracerPanel
                accentLabel="Lab 6 s.12–13 Özyineleme"
                heading="usAl(2, 3) Adım Adım Yığıt Açılımı"
                codeLines={[
                  'int usAl(int taban, int us) {',
                  '    if (us == 0) return 1;',
                  '    return taban * usAl(taban, us - 1);',
                  '}',
                ]}
                steps={usSteps}
              />
            ) : (
              <ExecutionTracerPanel
                accentLabel="Lab 5 s.14–17 & Ders 6 Fibonacci"
                heading="fibonacci(4) Dallanma ve Yığıt Çözülmesi"
                codeLines={[
                  'long fibonacci(long n) {',
                  '    if (n == 0 || n == 1) return n;',
                  '    return fibonacci(n - 1) + fibonacci(n - 2);',
                  '}',
                ]}
                steps={fibSteps}
              />
            ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 7 INTERACTIVE LABS (Diziler / Arrays — Lab 7)
   ============================================================ */
const Week7Lab: React.FC<{ onPeek: (pdfFile: string, pdfLabel: string, slideNum: number) => void }> = ({
  onPeek,
}) => {
  const initialC = [3, 1, 10, 20, 5, 15, 6];
  const [arrC, setArrC] = useState<number[]>(initialC);
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [showSumExpr, setShowSumExpr] = useState<boolean>(false);
  const [searchTarget, setSearchTarget] = useState<4 | 9>(4);

  const slideBtn = (page: number) => (
    <button
      type="button"
      onClick={() => onPeek('/assets/aistudio/lab_261123_7230ab3c.pdf', 'lab_261123.pdf', page)}
      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
    >
      <BookOpen className="h-3.5 w-3.5" />
      Lab 7 s.{page}
    </button>
  );

  const diziData = [3, 0, 1, 4, -2];
  const buildSearchSteps = (target: 4 | 9): TraceStep[] => {
    const steps: TraceStep[] = [
      {
        stepNum: 1,
        activeLine: 1,
        title: `Başlangıç: dizi = {3, 0, 1, 4, -2}, aranacak = ${target}, yer = -1`,
        whatHappens: `yer başlangıçta -1 (bulunamadı bayrağı) atanır. Dizi bellekte 0..4 indisleriyle ardışık yerleşir.`,
        memory: [
          { scope: 'main', name: 'aranacak', val: String(target), highlight: true },
          { scope: 'main', name: 'yer', val: '-1' },
          { scope: 'dizi[0..4]', name: 'elemanlar', val: '{3, 0, 1, 4, -2}' },
        ],
        consoleOut: '',
      },
    ];

    let sNum = 2;
    let foundIdx = -1;
    for (let m = 0; m < diziData.length; m++) {
      const match = diziData[m] === target;
      steps.push({
        stepNum: sNum++,
        activeLine: match ? 4 : 3,
        title: `m = ${m}: dizi[${m}] (${diziData[m]}) == ${target}? → ${match ? 'EVET!' : 'Hayır'}`,
        whatHappens: match
          ? `Eşleşme bulundu! yer = ${m} atanır ve hemen break; çalıştırılarak kalan elemanlara bakılmadan döngüden çıkılır.`
          : `${diziData[m]} != ${target} olduğu için if bloğuna girilmez; m++ ile bir sonraki indise geçilir.`,
        memory: [
          { scope: 'Sayaç', name: 'm', val: String(m), highlight: true },
          { scope: 'Karşılaştırma', name: `dizi[${m}]`, val: String(diziData[m]), highlight: match },
          { scope: 'Sonuç', name: 'yer', val: match ? String(m) : '-1', highlight: match },
        ],
        consoleOut: '',
      });
      if (match) {
        foundIdx = m;
        break;
      }
    }

    steps.push({
      stepNum: sNum,
      activeLine: foundIdx === -1 ? 8 : 9,
      title: foundIdx === -1 ? 'Döngü Bitti: yer == -1 → Bulunamadı' : `Çıktı: ${foundIdx}.indis icinde bulunmaktadir.`,
      whatHappens:
        foundIdx === -1
          ? `Tüm 0..4 indisleri tarandı ve eşleşme olmadığından yer = -1 kaldı. if (yer == -1) dalı çalışır.`
          : `break; ile döngü m=${foundIdx} iken sonlandı. else dalı yer (${foundIdx}) değerini ekrana yazar.`,
      memory: [
        { scope: 'Sonuç', name: 'yer', val: String(foundIdx), highlight: true },
      ],
      consoleOut:
        foundIdx === -1
          ? 'Aranan eleman bulunamadi.'
          : `${foundIdx}.indis icinde bulunmaktadir.`,
    });

    return steps;
  };

  const degistirSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 7,
      title: 'main() Başlar: int d[4] = {1, 3, 5, 7}',
      whatHappens: 'main içinde 4 elemanlı d dizisi oluşturulur ve ilk değerler yazdırılır: once: 1 3 5 7.',
      memory: [
        { scope: 'main d[0..3]', name: 'd', val: '{1, 3, 5, 7}', highlight: true },
      ],
      stack: [{ fn: 'main()', vars: 'd = {1, 3, 5, 7}', retAddr: 'OS', active: true }],
      consoleOut: 'once: 1 3 5 7',
      phase: 'normal',
    },
    {
      stepNum: 2,
      activeLine: 9,
      title: 'degistir(d, 4) Çağrısı: Dizinin Başlangıç Adresi Aktarılır',
      whatHappens: 'd dizisinin kopyası yapılmaz! degistir içindeki b[] parametresi doğrudan main içindeki d dizisinin bellek adresini gösterir.',
      memory: [
        { scope: 'main d[0..3]', name: 'd', val: '{1, 3, 5, 7}' },
        { scope: 'degistir', name: 'b[] -> &d[0], n = 4', val: 'Aynı bellek bölgesi!', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'd = {1, 3, 5, 7}', retAddr: 'OS' },
        { fn: 'degistir(b, 4)', vars: 'b -> d, n=4', retAddr: 'main:10', active: true },
      ],
      consoleOut: 'once: 1 3 5 7',
      phase: 'push',
    },
    {
      stepNum: 3,
      activeLine: 3,
      title: 'Döngü i=0..3: b[i] *= 2 Doğrudan d[i] Değerlerini Değiştirir',
      whatHappens: 'i=0: 1*2=2, i=1: 3*2=6, i=2: 5*2=10, i=3: 7*2=14. b[i] üzerinde yapılan her güncelleme kalıcı olarak d[i]’yi günceller.',
      memory: [
        { scope: 'degistir / main', name: 'b[0..3] / d[0..3]', val: '{2, 6, 10, 14}', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'd = {2, 6, 10, 14}', retAddr: 'OS' },
        { fn: 'degistir(b, 4)', vars: 'i = 4 (bitti)', retAddr: 'main:10', active: true },
      ],
      consoleOut: 'once: 1 3 5 7',
      phase: 'normal',
    },
    {
      stepNum: 4,
      activeLine: 11,
      title: 'main() Devam Eder: sonra: 2 6 10 14',
      whatHappens: 'degistir stack’ten POP edilir. main() içinde d yazdırıldığında dizinin güncellenmiş hâli görülür.',
      memory: [
        { scope: 'main d[0..3]', name: 'd', val: '{2, 6, 10, 14}', highlight: true },
      ],
      stack: [{ fn: 'main()', vars: 'd = {2, 6, 10, 14}', retAddr: 'OS', active: true }],
      consoleOut: 'once: 1 3 5 7\nsonra: 2 6 10 14',
      phase: 'pop',
    },
  ];

  const xSum = arrC[2] + arrC[6];

  const ders7SlideBtn = (page: number) => (
    <button
      type="button"
      onClick={() => onPeek('/assets/aistudio/7-_Diziler_1f537b11.pdf', '7- Diziler.pdf', page)}
      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
    >
      <BookOpen className="h-3.5 w-3.5" />
      Ders 7 s.{page}
    </button>
  );

  const [matCell, setMatCell] = useState<[number, number]>([1, 2]);
  const sampleMatrix = [
    [2, 4, 1, 7, 3],
    [5, 0, 8, 2, 6],
    [9, 3, 4, 1, 5],
  ];
  const rowSum = sampleMatrix[matCell[0]].reduce((acc, v) => acc + v, 0);
  const colSum = sampleMatrix.reduce((acc, row) => acc + row[matCell[1]], 0);

  return (
    <InteractiveCardStack
      resetKey="bm101-w7"
      cards={[
        {
          id: 'w7-mem',
          badge: '1. Kart · Dizi Belleği',
          title: '0-Tabanlı İndis & c[] Bellek Kutuları (Lab 7 s.5)',
          subtitle: 'Herhangi bir c[i] kutusuna dokunun veya slayt komutlarını uygulayarak belleği canlı izleyin.',
          headerRight: slideBtn(5),
          content: (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div className="font-mono text-xs font-bold text-[#09251C]">
                  int c[] = {'{' + arrC.join(', ') + '}'};
                </div>
                <div data-no-card-swipe="true" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...arrC];
                      next[0] = 5;
                      setArrC(next);
                      setSelectedIdx(0);
                      setShowSumExpr(false);
                    }}
                    className="rounded-lg bg-[#A55704] px-2.5 py-1.5 font-mono text-xs font-bold text-[#F8EADC] hover:bg-[#894603]"
                  >
                    c[0] = 5;
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSumExpr((s) => !s)}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold ${
                      showSumExpr ? 'bg-[#09251C] text-[#F8EADC]' : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    x = c[2] + c[6];
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setArrC(initialC);
                      setSelectedIdx(2);
                      setShowSumExpr(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Sıfırla
                  </button>
                </div>
              </div>

              <div data-no-card-swipe="true" className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                {arrC.map((val, idx) => {
                  const isHighlighted =
                    showSumExpr ? idx === 2 || idx === 6 : idx === selectedIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setShowSumExpr(false);
                        setSelectedIdx(idx);
                      }}
                      className={`flex flex-col items-center rounded-xl border p-2.5 text-center transition-all ${
                        isHighlighted
                          ? 'border-[#A55704] bg-[#F8EADC] ring-2 ring-[#A55704]/30'
                          : 'border-slate-200 bg-[#FAF6F0] hover:border-slate-300'
                      }`}
                    >
                      <span className="font-mono text-[11px] font-bold text-[#A55704]">c[{idx}]</span>
                      <span className="mt-1 font-mono text-lg font-extrabold text-[#09251C]">{val}</span>
                      <span className="mt-0.5 text-[10px] text-slate-500">{idx + 1}. eleman</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-[#A55704]">
                    {showSumExpr ? 'İfade Hesabı (s.5)' : 'Seçili Hücre'}
                  </div>
                  {showSumExpr ? (
                    <div className="mt-1 font-mono text-sm font-bold text-[#09251C]">
                      x = c[2] + c[6] = {arrC[2]} + {arrC[6]} = <span className="text-[#A55704]">{xSum}</span>
                    </div>
                  ) : (
                    <div className="mt-1 space-y-1 text-xs text-slate-700">
                      <div>
                        İndis: <code className="font-mono font-bold text-[#09251C]">c[{selectedIdx}]</code> ={' '}
                        <strong className="text-[#09251C]">{arrC[selectedIdx]}</strong> (Sıra: {selectedIdx + 1}. eleman)
                      </div>
                      <div className="flex items-center gap-2 pt-1" data-no-card-swipe="true">
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...arrC];
                            next[selectedIdx] -= 1;
                            setArrC(next);
                          }}
                          className="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-xs font-bold hover:bg-slate-50"
                        >
                          -1
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...arrC];
                            next[selectedIdx] += 1;
                            setArrC(next);
                          }}
                          className="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-xs font-bold hover:bg-slate-50"
                        >
                          +1
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs text-slate-200">
                  <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Ders 7 s.14: sizeof Hesabı (c[7])
                  </div>
                  <div>sizeof(c) = {arrC.length * 4} byte · sizeof(c[0]) = 4 byte</div>
                  <div className="mt-1 text-emerald-300">Eleman Sayısı = sizeof(c)/sizeof(c[0]) = {arrC.length}</div>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: 'w7-matrix',
          badge: '2. Kart · 2B Matris & sizeof',
          title: 'Çok Boyutlu Matris b[3][5] İndeksleme (Ders 7 s.15–17)',
          subtitle: 'Bir hücreye tıklayarak satır (i) ve sütun (j) indisini, satır/sütun toplamını ve bellek boyutunu görün.',
          headerRight: ders7SlideBtn(17),
          content: (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div data-no-card-swipe="true" className="overflow-x-auto">
                <table className="w-full border-collapse text-center font-mono text-xs">
                  <thead>
                    <tr className="text-[11px] text-[#A55704]">
                      <th className="p-2 text-left">Satır \ Sütun</th>
                      {[0, 1, 2, 3, 4].map((cIdx) => (
                        <th key={cIdx} className="p-2">
                          j={cIdx}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sampleMatrix.map((row, rIdx) => (
                      <tr key={rIdx}>
                        <td className="p-2 text-left font-bold text-[#09251C]">i={rIdx}</td>
                        {row.map((val, cIdx) => {
                          const isSelected = matCell[0] === rIdx && matCell[1] === cIdx;
                          const inRowOrCol = matCell[0] === rIdx || matCell[1] === cIdx;
                          return (
                            <td key={cIdx} className="p-1">
                              <button
                                type="button"
                                onClick={() => setMatCell([rIdx, cIdx])}
                                className={`w-full rounded-lg border px-2.5 py-2 transition-all ${
                                  isSelected
                                    ? 'border-[#A55704] bg-[#09251C] text-[#F8EADC] ring-2 ring-[#A55704]/40'
                                    : inRowOrCol
                                    ? 'border-[#A55704]/40 bg-[#F8EADC] text-[#09251C]'
                                    : 'border-slate-200 bg-[#FAF6F0] text-slate-700 hover:border-slate-300'
                                }`}
                              >
                                <div className="text-[10px] opacity-80">
                                  b[{rIdx}][{cIdx}]
                                </div>
                                <div className="text-sm font-extrabold">{val}</div>
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3">
                  <div className="text-[11px] font-bold uppercase text-[#A55704]">Seçili Hücre</div>
                  <div className="mt-1 font-mono text-sm font-extrabold text-[#09251C]">
                    b[{matCell[0]}][{matCell[1]}] = {sampleMatrix[matCell[0]][matCell[1]]}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3">
                  <div className="text-[11px] font-bold uppercase text-[#A55704]">Satır &amp; Sütun Toplamı</div>
                  <div className="mt-1 font-mono text-xs font-bold text-[#09251C]">
                    rSum[{matCell[0]}] = {rowSum} · cSum[{matCell[1]}] = {colSum}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-950 p-3 font-mono text-xs text-emerald-300">
                  <div className="text-[10px] uppercase text-amber-300">sizeof(b) (3×5 int)</div>
                  <div className="mt-1">15 × 4 = 60 byte</div>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: 'w7-search',
          badge: '3. Kart · Lineer Arama',
          title: 'Dizi Arama: yer = -1 & break İzleyicisi (Lab 7 s.10)',
          subtitle: 'Aranan değer bulunduğunda break ile döngünün nasıl erken sonlandığını gözlemleyin.',
          headerRight: (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {([4, 9] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSearchTarget(t)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                    searchTarget === t ? 'bg-[#A55704] text-[#F8EADC]' : 'border border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  aranacak = {t}
                </button>
              ))}
              {slideBtn(10)}
            </div>
          ),
          content: (
            <ExecutionTracerPanel
              accentLabel={`Lab 7 s.10 Lineer Arama · aranacak = ${searchTarget}`}
              heading={`dizi = {3, 0, 1, 4, -2} İçinde ${searchTarget} Arama İzleyicisi`}
              codeLines={[
                `int dizi[5] = { 3, 0, 1, 4, -2 }, m, aranacak = ${searchTarget}, yer = -1;`,
                'for (m = 0; m < 5; m++) {',
                '    if (aranacak == dizi[m]) {',
                '        yer = m;',
                '        break;',
                '    }',
                '}',
                'if (yer == -1) printf("Aranan eleman bulunamadi.");',
                'else printf("%d.indis icinde bulunmaktadir.", yer);',
              ]}
              steps={buildSearchSteps(searchTarget)}
            />
          ),
        },
        {
          id: 'w7-func',
          badge: '4. Kart · Parametre Aktarımı',
          title: 'Fonksiyona Dizi Gönderme: degistir(d, 4) (Lab 7 s.11–12 & Ders 7 s.18)',
          subtitle: 'Diziler değerle değil adresle aktarılır; b[i] *= 2 doğrudan main içindeki d dizisini değiştirir.',
          headerRight: slideBtn(12),
          content: (
            <ExecutionTracerPanel
              accentLabel="Lab 7 s.11–12 Fonksiyona Dizi Parametresi"
              heading="degistir(d, 4) Çağrısı ve Yerinde (In-Place) Değişim"
              codeLines={[
                'void degistir(int b[], int n) {',
                '    int i;',
                '    for (i = 0; i < n; i++)',
                '        b[i] *= 2;',
                '}',
                'int main() {',
                '    int i, d[4] = { 1, 3, 5, 7 };',
                '    // once: 1 3 5 7 yazdir',
                '    degistir(d, 4);',
                '    // sonra yazdir -> 2 6 10 14',
                '    return 0;',
                '}',
              ]}
              steps={degistirSteps}
            />
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 8 INTERACTIVE LABS (Statik Dizi, Bubble Sort, Binary Search — Ders 8)
   ============================================================ */
const SORTED_15 = [6, 7, 12, 13, 22, 25, 29, 34, 36, 42, 54, 63, 73, 83, 91];

const Week8Lab: React.FC<{ onPeek: (pdfFile: string, pdfLabel: string, slideNum: number) => void }> = ({
  onPeek,
}) => {
  const slideBtn = (page: number) => (
    <button
      type="button"
      onClick={() =>
        onPeek(
          '/assets/aistudio/8-_Diziler__S_ralama__Arama_bcfb0ff8.pdf',
          '8- Diziler, Sıralama, Arama.pdf',
          page
        )
      }
      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
    >
      <BookOpen className="h-3.5 w-3.5" />
      Ders 8 s.{page}
    </button>
  );

  // Card 1: static vs auto array steps (fig06_11.c)
  const staticArraySteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 2,
      title: '1. Çağrı — staticArrayInit() Girişi: Otomatik 0 Başlangıcı',
      whatHappens: 'static int array1[3]; ilk çağrıdan önce derleyici tarafından {0, 0, 0} olarak hazırlanır. Sonra her elemana += 5 eklenir.',
      memory: [
        { scope: 'Static Alan (Kalıcı)', name: 'array1[0..2]', val: '{0, 0, 0} -> {5, 5, 5}', highlight: true },
      ],
      stack: [{ fn: 'staticArrayInit()', vars: 'static array1={5,5,5}', retAddr: 'main:12', active: true }],
      consoleOut: 'Entering staticArrayInit: 0 0 0\nExiting staticArrayInit: 5 5 5',
      phase: 'normal',
    },
    {
      stepNum: 2,
      activeLine: 7,
      title: '1. Çağrı — automaticArrayInit() Girişi: {1, 2, 3} Başlangıcı',
      whatHappens: 'Normal yerel dizi array2 her çağrıda {1, 2, 3} ile başlar, += 5 ile {6, 7, 8} olur ve fonksiyon bitince bellekten silinir.',
      memory: [
        { scope: 'Static Alan (Kalıcı)', name: 'array1[0..2]', val: '{5, 5, 5}' },
        { scope: 'Stack (Geçici)', name: 'array2[0..2]', val: '{1, 2, 3} -> {6, 7, 8}', highlight: true },
      ],
      stack: [{ fn: 'automaticArrayInit()', vars: 'auto array2={6,7,8}', retAddr: 'main:13', active: true }],
      consoleOut: 'Entering static: 0 0 0 -> Exiting: 5 5 5\nEntering auto: 1 2 3 -> Exiting: 6 7 8',
      phase: 'normal',
    },
    {
      stepNum: 3,
      activeLine: 2,
      title: '2. Çağrı — staticArrayInit(): Önceki 5, 5, 5 Değerleri KORUNMUŞTUR!',
      whatHappens: 'static array1 bellekten silinmediği için girişte {5, 5, 5} ile başlar; += 5 eklenince {10, 10, 10} olur!',
      memory: [
        { scope: 'Static Alan (Kalıcı)', name: 'array1[0..2]', val: '{5, 5, 5} -> {10, 10, 10}', highlight: true },
      ],
      stack: [{ fn: 'staticArrayInit()', vars: 'static array1={10,10,10}', retAddr: 'main:16', active: true }],
      consoleOut: '2. Çağrı Entering static: 5 5 5 (korundu!)\nExiting static: 10 10 10',
      phase: 'push',
    },
    {
      stepNum: 4,
      activeLine: 7,
      title: '2. Çağrı — automaticArrayInit(): Yeniden {1, 2, 3} Başlar!',
      whatHappens: 'automaticArrayInit() tekrar çağrıldığında array2 yeniden {1, 2, 3} olarak oluşur ve yine {6, 7, 8} yazdırır.',
      memory: [
        { scope: 'Static Alan (Kalıcı)', name: 'array1[0..2]', val: '{10, 10, 10}' },
        { scope: 'Stack (Geçici)', name: 'array2[0..2]', val: '{1, 2, 3} -> {6, 7, 8}', highlight: true },
      ],
      stack: [{ fn: 'automaticArrayInit()', vars: 'auto array2={6,7,8}', retAddr: 'main:17', active: true }],
      consoleOut: '2. Çağrı Entering auto: 1 2 3 (sıfırlandı!)\nExiting auto: 6 7 8',
      phase: 'pop',
    },
  ];

  // Card 2: Bubble Sort interactive stepper on {5, 1, 4, 2, 8}
  interface BubbleSnapshot {
    arr: number[];
    pass: number;
    pair: [number, number] | null;
    swapped: boolean;
    note: string;
  }
  const bubbleSnapshots: BubbleSnapshot[] = (() => {
    const a = [5, 1, 4, 2, 8];
    const snaps: BubbleSnapshot[] = [
      { arr: [...a], pass: 0, pair: null, swapped: false, note: 'Başlangıç dizisi: {5, 1, 4, 2, 8}' },
    ];
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < a.length - 1 - i; j++) {
        const willSwap = a[j] > a[j + 1];
        const beforeA = a[j];
        const beforeB = a[j + 1];
        if (willSwap) {
          const tmp = a[j];
          a[j] = a[j + 1];
          a[j + 1] = tmp;
        }
        snaps.push({
          arr: [...a],
          pass: i + 1,
          pair: [j, j + 1],
          swapped: willSwap,
          note: willSwap
            ? `${i + 1}. Tur: ${beforeA} > ${beforeB} olduğu için temp ile TAKAS edildi → {${a.join(', ')}}`
            : `${i + 1}. Tur: ${beforeA} ≤ ${beforeB} olduğu için sıra doğru, takas yok.`,
        });
      }
    }
    snaps.push({
      arr: [...a],
      pass: 4,
      pair: null,
      swapped: false,
      note: 'Sıralama tamamlandı: {1, 2, 4, 5, 8}',
    });
    return snaps;
  })();
  const [bubbleIdx, setBubbleIdx] = useState(0);
  const curBubble = bubbleSnapshots[bubbleIdx];

  // Card 3: Binary Search vs Linear Search on 15-element sorted array (p.20)
  const [binTarget, setBinTarget] = useState<number>(12);
  const binarySteps = (() => {
    const out: Array<{ low: number; high: number; mid: number; midVal: number; decision: string }> = [];
    let low = 0;
    let high = SORTED_15.length - 1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const midVal = SORTED_15[mid];
      if (midVal === binTarget) {
        out.push({
          low,
          high,
          mid,
          midVal,
          decision: `BULUNDU! dizi[${mid}] == ${binTarget}`,
        });
        break;
      } else if (binTarget < midVal) {
        out.push({
          low,
          high,
          mid,
          midVal,
          decision: `${binTarget} < ${midVal} → Sağ yarı elenir (high = ${mid - 1})`,
        });
        high = mid - 1;
      } else {
        out.push({
          low,
          high,
          mid,
          midVal,
          decision: `${binTarget} > ${midVal} → Sol yarı elenir (low = ${mid + 1})`,
        });
        low = mid + 1;
      }
    }
    return out;
  })();
  const linearStepsCount = SORTED_15.indexOf(binTarget) + 1;

  return (
    <InteractiveCardStack
      resetKey="bm101-w8"
      cards={[
        {
          id: 'w8-static',
          badge: '1. Kart · Statik vs Otomatik Dizi',
          title: 'staticArrayInit vs automaticArrayInit (Ders 8 s.9–12)',
          subtitle: 'İki fonksiyon çağrısı arasında static dizinin nasıl değer koruduğunu ve normal dizinin nasıl sıfırlandığını izleyin.',
          headerRight: slideBtn(12),
          content: (
            <ExecutionTracerPanel
              accentLabel="Ders 8 s.9–12 Deitel fig06_11.c"
              heading="Statik Dizi Değişkenleri Bellek Ömrü İzleyicisi"
              codeLines={[
                'void staticArrayInit(void) {',
                '    static int array1[3]; // ilk cagrida 0, sonraki cagrida korunur',
                '    for (size_t i = 0; i <= 2; ++i) array1[i] += 5;',
                '}',
                'void automaticArrayInit(void) {',
                '    int array2[3] = {1, 2, 3}; // her cagrida bastan 1,2,3',
                '    for (size_t i = 0; i <= 2; ++i) array2[i] += 5;',
                '}',
              ]}
              steps={staticArraySteps}
            />
          ),
        },
        {
          id: 'w8-bubble',
          badge: '2. Kart · Bubble Sort O(N²)',
          title: 'Bubble Sort Adım Adım Takas (Ders 8 s.15–18)',
          subtitle: 'Slayt s.17–18’deki {5, 1, 4, 2, 8} dizisi üzerinde bitişik elemanların temp ile takasını izleyin.',
          headerRight: slideBtn(18),
          content: (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div className="font-mono text-xs font-bold text-[#09251C]">
                  Adım {bubbleIdx + 1} / {bubbleSnapshots.length} · Karmaşıklık: O(N²)
                </div>
                <div data-no-card-swipe="true" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setBubbleIdx(0)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Başa Al
                  </button>
                  <button
                    type="button"
                    disabled={bubbleIdx === 0}
                    onClick={() => setBubbleIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <SkipBack className="h-3.5 w-3.5" />
                    Önceki
                  </button>
                  <button
                    type="button"
                    disabled={bubbleIdx >= bubbleSnapshots.length - 1}
                    onClick={() => setBubbleIdx((i) => Math.min(bubbleSnapshots.length - 1, i + 1))}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#A55704] px-3 py-1.5 text-xs font-bold text-[#F8EADC] hover:bg-[#894603] disabled:opacity-40"
                  >
                    Sonraki Adım
                    <SkipForward className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {curBubble.arr.map((val, idx) => {
                  const isActive = curBubble.pair !== null && (curBubble.pair[0] === idx || curBubble.pair[1] === idx);
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col items-center rounded-xl border p-3 text-center transition-all ${
                        isActive
                          ? curBubble.swapped
                            ? 'border-[#A55704] bg-[#F8EADC] ring-2 ring-[#A55704]/30'
                            : 'border-emerald-400 bg-emerald-50'
                          : 'border-slate-200 bg-[#FAF6F0]'
                      }`}
                    >
                      <span className="font-mono text-[11px] font-bold text-[#A55704]">a[{idx}]</span>
                      <span className="mt-1 font-mono text-2xl font-extrabold text-[#09251C]">{val}</span>
                      {isActive && (
                        <span className="mt-1 text-[10px] font-bold text-[#09251C]">
                          {curBubble.swapped ? 'TAKAS' : 'UYGUN'}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3.5 text-sm font-semibold text-[#09251C]">
                {curBubble.note}
              </div>
            </div>
          ),
        },
        {
          id: 'w8-binary',
          badge: '3. Kart · Binary vs Linear Search',
          title: '15 Elemanlı Dizide Binary Search O(log N) (Ders 8 s.19–20)',
          subtitle: 'Herhangi bir hedef elemanı seçip Binary Search ile Linear Search karşılaştırma sayısını canlı kıyaslayın.',
          headerRight: slideBtn(20),
          content: (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div>
                <div className="mb-2 text-xs font-bold text-slate-600">
                  Sıralı Diziden Aranan Sayıyı Seçin (Varsayılan slayt hedefi: 12):
                </div>
                <div data-no-card-swipe="true" className="flex flex-wrap gap-1.5">
                  {SORTED_15.map((num, idx) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setBinTarget(num)}
                      className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                        binTarget === num
                          ? 'border-[#A55704] bg-[#A55704] text-[#F8EADC]'
                          : 'border-slate-200 bg-[#FAF6F0] text-[#09251C] hover:bg-[#F8EADC]'
                      }`}
                    >
                      <span className="mr-1 text-[10px] opacity-70">[{idx}]</span>
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                  <div className="text-[11px] font-bold uppercase text-emerald-800">
                    Binary Search · O(log N)
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-emerald-950">
                    {binarySteps.length} Karşılaştırmada Bulundu (En fazla 4 adım)
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5">
                  <div className="text-[11px] font-bold uppercase text-[#A55704]">
                    Linear Search (Sıralı/Sırasız) · O(N)
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-[#09251C]">
                    {linearStepsCount} Karşılaştırma (En kötü durumda 15 adım)
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {binarySteps.map((st, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#FAF6F0] px-3.5 py-2.5 text-xs"
                  >
                    <div className="font-mono font-bold text-[#09251C]">
                      Adım {sIdx + 1}: aralık [{st.low}..{st.high}] → orta indis{' '}
                      <span className="text-[#A55704]">
                        mid={st.mid} (değer={st.midVal})
                      </span>
                    </div>
                    <div className="font-semibold text-slate-700">{st.decision}</div>
                  </div>
                ))}
              </div>
            </div>
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 9 INTERACTIVE LABS (İşaretçiler: *, &, const, Aritmetik — Ders 9)
   ============================================================ */
type ConstPointerMode = 'nonconst-nonconst' | 'nonconst-const' | 'const-nonconst' | 'const-const';

const Week9Lab: React.FC<{ onPeek: (pdfFile: string, pdfLabel: string, slideNum: number) => void }> = ({
  onPeek,
}) => {
  const slideBtn = (page: number) => (
    <button
      type="button"
      onClick={() =>
        onPeek(
          '/assets/aistudio/9-_G_stergeler_-_Pointers_51352aef.pdf',
          '9- Göstergeler - Pointers.pdf',
          page
        )
      }
      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
    >
      <BookOpen className="h-3.5 w-3.5" />
      Ders 9 s.{page}
    </button>
  );

  // Card 1: * & countPtr bellek izleyici (s.5-8)
  const ptrSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 1,
      title: 'Tanımlama: int *countPtr, count = 5; int *aPtr = NULL;',
      whatHappens: 'count bellekte 5008 adresine 5 değeriyle yerleşir. aPtr güvenli başlangıç için NULL (0) alır; countPtr henüz tanımsızdır.',
      memory: [
        { scope: 'main() [5008]', name: 'count', val: '5', highlight: true },
        { scope: 'main() [5000]', name: 'countPtr', val: '?' },
        { scope: 'main() [4996]', name: 'aPtr', val: 'NULL (0)' },
      ],
      stack: [{ fn: 'main()', vars: 'count=5, aPtr=NULL', retAddr: 'OS', active: true }],
      consoleOut: '',
      phase: 'normal',
    },
    {
      stepNum: 2,
      activeLine: 3,
      title: 'Adres Atama (&): countPtr = &count;',
      whatHappens: '& operatörü count’un bellek adresi olan 5008’i döndürür ve countPtr kutusuna yazar. Artık countPtr dolaylı olarak count’u gösterir.',
      memory: [
        { scope: 'main() [5008]', name: 'count', val: '5' },
        { scope: 'main() [5000]', name: 'countPtr', val: '5008 (&count)', highlight: true },
      ],
      stack: [{ fn: 'main()', vars: 'count=5, countPtr->5008', retAddr: 'OS', active: true }],
      consoleOut: '&count = 5008 | countPtr = 5008',
      phase: 'push',
    },
    {
      stepNum: 3,
      activeLine: 4,
      title: 'Dereference (*): *countPtr = 10;',
      whatHappens: '* operatörü countPtr’nin gösterdiği 5008 adresine gider ve oradaki 5 değerini 10 olarak günceller! count doğrudan değişmiştir.',
      memory: [
        { scope: 'main() [5008]', name: 'count', val: '10 (DEĞİŞTİ!)', highlight: true },
        { scope: 'main() [5000]', name: 'countPtr', val: '5008 (*countPtr=10)' },
      ],
      stack: [{ fn: 'main()', vars: 'count=10, *countPtr=10', retAddr: 'OS', active: true }],
      consoleOut: 'count = 10 | *countPtr = 10',
      phase: 'pop',
    },
  ];

  // Card 2: 4 const pointer kombinasyonu (s.9-13)
  const [constMode, setConstMode] = useState<ConstPointerMode>('nonconst-const');
  const [constActionResult, setConstActionResult] = useState<'idle' | 'data' | 'addr'>('idle');
  const constConfigs: Record<
    ConstPointerMode,
    {
      decl: string;
      title: string;
      canMutateData: boolean;
      canMutateAddr: boolean;
      dataMsg: string;
      addrMsg: string;
      slide: number;
    }
  > = {
    'nonconst-nonconst': {
      decl: 'char *sPtr = str;',
      title: 'Değişken Pointer → Değişken Veri (fig07_10.c)',
      canMutateData: true,
      canMutateAddr: true,
      dataMsg: 'BAŞARILI: *sPtr = toupper(*sPtr); veriyi değiştirebilir.',
      addrMsg: 'BAŞARILI: ++sPtr; pointer bir sonraki adrese ilerleyebilir.',
      slide: 9,
    },
    'nonconst-const': {
      decl: 'const int *xPtr = &x;',
      title: 'Değişken Pointer → SABİT Veri (fig07_11.c)',
      canMutateData: false,
      canMutateAddr: true,
      dataMsg: 'DERLEME HATASI (C2166): *xPtr = 100; yazılamaz! Veri salt-okunur (const).',
      addrMsg: 'BAŞARILI: xPtr = &y; veya ++xPtr; başka adrese bakabilir.',
      slide: 10,
    },
    'const-nonconst': {
      decl: 'int *const ptr = &x;',
      title: 'SABİT Pointer → Değişken Veri (fig07_13.c)',
      canMutateData: true,
      canMutateAddr: false,
      dataMsg: 'BAŞARILI: *ptr = 7; işaret edilen x değişkeni güncellenir.',
      addrMsg: 'DERLEME HATASI (C2166): ptr = &y; yazılamaz! Pointer adresi kilitlidir.',
      slide: 12,
    },
    'const-const': {
      decl: 'const int *const ptr = &x;',
      title: 'SABİT Pointer → SABİT Veri (fig07_14.c)',
      canMutateData: false,
      canMutateAddr: false,
      dataMsg: 'DERLEME HATASI (C2166): *ptr = 7; YASAK!',
      addrMsg: 'DERLEME HATASI (C2166): ptr = &y; YASAK! Hem veri hem adres kilitli.',
      slide: 13,
    },
  };
  const activeConstCfg = constConfigs[constMode];

  // Card 3: İşaretçi Aritmetiği s.15 (3000..3016, +4 byte)
  const [arithIdx, setArithIdx] = useState<number>(0);
  const [arithValues, setArithValues] = useState<number[]>([0, 0, 0, 0, 0]);
  const arithBase = 3000;

  return (
    <InteractiveCardStack
      resetKey="bm101-w9"
      cards={[
        {
          id: 'w9-ops',
          badge: '1. Kart · * & Bellek Haritası',
          title: 'countPtr = &count & *countPtr = 10 (Ders 9 s.5–8)',
          subtitle: 'Adres alma (&) ve dolaylı erişim (*) operatörlerinin bellekteki adres kutularını nasıl bağladığını izleyin.',
          headerRight: slideBtn(6),
          content: (
            <ExecutionTracerPanel
              accentLabel="Ders 9 s.5–6 Bellek Görünümü"
              heading="İşaretçi (& ve *) ile Bellek Üzerinden Değer Güncelleme"
              codeLines={[
                'int *countPtr, count = 5;',
                'int *aPtr = NULL;',
                'countPtr = &count; // 5008',
                '*countPtr = 10;    // count = 10',
              ]}
              steps={ptrSteps}
            />
          ),
        },
        {
          id: 'w9-const',
          badge: '2. Kart · const Kuralları',
          title: '4 Farklı const Pointer Modu Testi (Ders 9 s.9–13)',
          subtitle: 'Bir mod seçin ve *ptr (veri) ya da ptr = &y (adres) değişimlerinin C2166 hatası verip vermediğini sınayın.',
          headerRight: slideBtn(activeConstCfg.slide),
          content: (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div data-no-card-swipe="true" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(Object.keys(constConfigs) as ConstPointerMode[]).map((k) => {
                  const item = constConfigs[k];
                  const active = k === constMode;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => {
                        setConstMode(k);
                        setConstActionResult('idle');
                      }}
                      className={`rounded-xl border p-3 text-left transition-colors ${
                        active
                          ? 'border-[#A55704] bg-[#F8EADC] ring-2 ring-[#A55704]/25'
                          : 'border-slate-200 bg-[#FAF6F0] hover:bg-white'
                      }`}
                    >
                      <div className="font-mono text-xs font-extrabold text-[#09251C]">{item.decl}</div>
                      <div className="mt-1 text-[11px] font-semibold text-slate-600">{item.title}</div>
                    </button>
                  );
                })}
              </div>

              <div data-no-card-swipe="true" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setConstActionResult('data')}
                  className="rounded-lg bg-[#09251C] px-3.5 py-2 font-mono text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c]"
                >
                  Dene: *ptr = 7; (Veriyi Değiştir)
                </button>
                <button
                  type="button"
                  onClick={() => setConstActionResult('addr')}
                  className="rounded-lg bg-[#A55704] px-3.5 py-2 font-mono text-xs font-bold text-[#F8EADC] hover:bg-[#894603]"
                >
                  Dene: ptr = &amp;y; (Adresi Değiştir)
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div
                  className={`rounded-xl border p-3.5 text-xs font-bold ${
                    activeConstCfg.canMutateData
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-red-300 bg-red-50 text-red-900'
                  } ${constActionResult === 'data' ? 'ring-2 ring-[#09251C]' : ''}`}
                >
                  <div className="uppercase tracking-wide opacity-75">Veri Değişimi (*ptr = ...)</div>
                  <div className="mt-1">{activeConstCfg.dataMsg}</div>
                </div>
                <div
                  className={`rounded-xl border p-3.5 text-xs font-bold ${
                    activeConstCfg.canMutateAddr
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-red-300 bg-red-50 text-red-900'
                  } ${constActionResult === 'addr' ? 'ring-2 ring-[#A55704]' : ''}`}
                >
                  <div className="uppercase tracking-wide opacity-75">Adres Değişimi (ptr = &amp;y)</div>
                  <div className="mt-1">{activeConstCfg.addrMsg}</div>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: 'w9-arith',
          badge: '3. Kart · İşaretçi Aritmetiği',
          title: 'int *v Aritmetiği (+4 Byte Adım) (Ders 9 s.15–18)',
          subtitle: 'v = malloc(sizeof(int)*5) üzerinde v++, v += 3 ve *v = 5 işlemlerinin bellek adresini nasıl kaydırdığını test edin.',
          headerRight: slideBtn(15),
          content: (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div data-no-card-swipe="true" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setArithIdx(0);
                    setArithValues([0, 0, 0, 0, 0]);
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#09251C] hover:bg-slate-50"
                >
                  v = taban (3000)
                </button>
                <button
                  type="button"
                  onClick={() => setArithIdx((i) => Math.min(4, i + 1))}
                  disabled={arithIdx >= 4}
                  className="rounded-lg bg-[#09251C] px-3 py-1.5 font-mono text-xs font-bold text-[#F8EADC] disabled:opacity-40"
                >
                  v++ (+4 byte)
                </button>
                <button
                  type="button"
                  onClick={() => setArithIdx((i) => Math.max(0, i - 1))}
                  disabled={arithIdx <= 0}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#09251C] disabled:opacity-40"
                >
                  v-- (-4 byte)
                </button>
                <button
                  type="button"
                  onClick={() => setArithIdx((i) => Math.min(4, i + 3))}
                  disabled={arithIdx > 1}
                  className="rounded-lg bg-[#A55704] px-3 py-1.5 font-mono text-xs font-bold text-[#F8EADC] disabled:opacity-40"
                >
                  v += 3 (+12 byte)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setArithValues((prev) => prev.map((v, idx) => (idx === arithIdx ? 5 : v)))
                  }
                  className="rounded-lg border border-emerald-400 bg-emerald-50 px-3 py-1.5 font-mono text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                >
                  *v = 5;
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {arithValues.map((val, idx) => {
                  const addr = arithBase + idx * 4;
                  const active = idx === arithIdx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl border p-3 text-center transition-all ${
                        active
                          ? 'border-[#A55704] bg-[#F8EADC] ring-2 ring-[#A55704]/30'
                          : 'border-slate-200 bg-[#FAF6F0]'
                      }`}
                    >
                      <div className="font-mono text-[11px] font-bold text-slate-500">Adres {addr}</div>
                      <div className="mt-1 font-mono text-2xl font-extrabold text-[#09251C]">{val}</div>
                      <div className="mt-1 font-mono text-[11px] font-bold text-[#A55704]">
                        {active ? '← v burayı gösterir' : `indis [${idx}]`}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-950 p-3 font-mono text-xs text-emerald-300">
                v adresi = {arithBase + arithIdx * 4} (taban + {arithIdx} × 4 byte) · *v = {arithValues[arithIdx]}
              </div>
            </div>
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   WEEK 10 INTERACTIVE LABS (Pass-by-Reference, Offset, malloc/free — Ders 10)
   ============================================================ */
const SUIT_LIST = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
const OFFSET_B = [10, 20, 30, 40];

const Week10Lab: React.FC<{ onPeek: (pdfFile: string, pdfLabel: string, slideNum: number) => void }> = ({
  onPeek,
}) => {
  const slideBtn = (page: number) => (
    <button
      type="button"
      onClick={() =>
        onPeek(
          '/assets/aistudio/10-_G_stergeler_-_Pointers_-_2_72006315.pdf',
          '10- Göstergeler - Pointers - 2.pdf',
          page
        )
      }
      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
    >
      <BookOpen className="h-3.5 w-3.5" />
      Ders 10 s.{page}
    </button>
  );

  // Card 1: cubeByValue vs cubeByReference
  const [cubeMode, setCubeMode] = useState<'value' | 'ref'>('ref');
  const cubeValSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 5,
      title: 'main() içinde int number = 5;',
      whatHappens: 'main çerçevesinde number = 5 tanımlanır.',
      memory: [{ scope: 'main()', name: 'number', val: '5', highlight: true }],
      stack: [{ fn: 'main()', vars: 'number = 5', retAddr: 'OS', active: true }],
      consoleOut: '',
      phase: 'normal',
    },
    {
      stepNum: 2,
      activeLine: 1,
      title: 'cubeByValue(number) → Kopya Oluşturuldu (n = 5)',
      whatHappens: 'Değerle geçişte number kopyalanıp n parametresine verilir. main::number ile n bellekte AYRI kutulardır.',
      memory: [
        { scope: 'main()', name: 'number', val: '5 (dokunulmaz)' },
        { scope: 'cubeByValue()', name: 'n (kopya)', val: '5 -> 125', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'number = 5', retAddr: 'OS' },
        { fn: 'cubeByValue(5)', vars: 'n = 5 -> ret 125', retAddr: 'main:6', active: true },
      ],
      consoleOut: '',
      phase: 'push',
    },
    {
      stepNum: 3,
      activeLine: 6,
      title: 'return 125 → main::number = 125 atandı',
      whatHappens: 'cubeByValue pop edilir, dönen 125 değeri number = ... atamasıyla main’e yazılır.',
      memory: [{ scope: 'main()', name: 'number', val: '125', highlight: true }],
      stack: [{ fn: 'main()', vars: 'number = 125', retAddr: 'OS', active: true }],
      consoleOut: 'The new value of number is 125',
      phase: 'pop',
    },
  ];
  const cubeRefSteps: TraceStep[] = [
    {
      stepNum: 1,
      activeLine: 5,
      title: 'main() içinde int number = 5; (Adres: 4000)',
      whatHappens: 'number değişkeni bellekte 4000 adresinde 5 değerini tutar.',
      memory: [{ scope: 'main() [4000]', name: 'number', val: '5', highlight: true }],
      stack: [{ fn: 'main()', vars: 'number = 5', retAddr: 'OS', active: true }],
      consoleOut: '',
      phase: 'normal',
    },
    {
      stepNum: 2,
      activeLine: 1,
      title: 'cubeByReference(&number) → nPtr = 4000',
      whatHappens: 'Adresi gönderdik! nPtr doğrudan main::number’ın 4000 adresini tutar.',
      memory: [
        { scope: 'main() [4000]', name: 'number', val: '5 -> 125', highlight: true },
        { scope: 'cubeByReference()', name: 'nPtr', val: '4000 (&number)', highlight: true },
      ],
      stack: [
        { fn: 'main()', vars: 'number = 5', retAddr: 'OS' },
        { fn: 'cubeByReference(4000)', vars: 'nPtr->4000', retAddr: 'main:6', active: true },
      ],
      consoleOut: '',
      phase: 'push',
    },
    {
      stepNum: 3,
      activeLine: 2,
      title: '*nPtr = 125 → main::number Yerinde Güncellendi!',
      whatHappens: 'Fonksiyon void olmasına ve return olmamasına rağmen *nPtr doğrudan main::number’ı 125 yapar!',
      memory: [{ scope: 'main() [4000]', name: 'number', val: '125', highlight: true }],
      stack: [{ fn: 'main()', vars: 'number = 125', retAddr: 'OS', active: true }],
      consoleOut: 'The new value of number is 125',
      phase: 'pop',
    },
  ];

  // Card 2: Offset & Array of Pointers
  const [offsetVal, setOffsetVal] = useState<number>(3);

  // Card 3: malloc/free & %75 / %50 dynamic array simulator (s.15-19)
  const [dynCap, setDynCap] = useState<number>(4);
  const [dynCount, setDynCount] = useState<number>(2);
  const [dynFreed, setDynFreed] = useState<boolean>(false);
  const [dynNote, setDynNote] = useState<string>('Başlangıç: malloc(4 * sizeof(int)) → kapasite 4, 2 eleman dolu.');

  const handleDynPush = () => {
    if (dynFreed) {
      setDynFreed(false);
      setDynCap(4);
      setDynCount(1);
      setDynNote('Yeni malloc(4 * sizeof(int)) alanı ayrıldı ve 1 eleman eklendi.');
      return;
    }
    const nextCount = dynCount + 1;
    if (nextCount > dynCap * 0.75) {
      const nextCap = dynCap * 2;
      setDynCap(nextCap);
      setDynCount(nextCount);
      setDynNote(`Doluluk (${nextCount}/${dynCap} > %75) aşıldı! Yeni alan malloc(${nextCap}) ile 2 katına çıkarıldı, eskisi free() edildi.`);
    } else {
      setDynCount(nextCount);
      setDynNote(`Eleman eklendi (${nextCount}/${dynCap} = %${Math.round((nextCount / dynCap) * 100)}).`);
    }
  };

  const handleDynPop = () => {
    if (dynFreed || dynCount <= 0) return;
    const nextCount = dynCount - 1;
    if (dynCap > 2 && nextCount < dynCap * 0.5) {
      const nextCap = Math.max(2, Math.floor(dynCap / 2));
      setDynCap(nextCap);
      setDynCount(nextCount);
      setDynNote(`Doluluk (%50 altı) düştü! Kapasite yarıya indirildi (${nextCap}), eski bellek free() edildi.`);
    } else {
      setDynCount(nextCount);
      setDynNote(`Eleman çıkarıldı (${nextCount}/${dynCap} = %${Math.round((nextCount / dynCap) * 100)}).`);
    }
  };

  return (
    <InteractiveCardStack
      resetKey="bm101-w10"
      cards={[
        {
          id: 'w10-cube',
          badge: '1. Kart · Pass-by-Reference',
          title: 'cubeByValue vs cubeByReference (Ders 10 s.4–9)',
          subtitle: 'Değer kopyası yerine bellek adresi (&number) göndermenin main değişkenini nasıl değiştirdiğini karşılaştırın.',
          headerRight: (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCubeMode('value')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  cubeMode === 'value' ? 'bg-[#09251C] text-[#F8EADC]' : 'border border-slate-300 bg-white text-slate-700'
                }`}
              >
                cubeByValue
              </button>
              <button
                type="button"
                onClick={() => setCubeMode('ref')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  cubeMode === 'ref' ? 'bg-[#A55704] text-[#F8EADC]' : 'border border-slate-300 bg-white text-slate-700'
                }`}
              >
                cubeByReference
              </button>
              {slideBtn(cubeMode === 'ref' ? 9 : 6)}
            </div>
          ),
          content: (
            <ExecutionTracerPanel
              accentLabel={cubeMode === 'ref' ? 'Ders 10 s.5 & s.9 · Pass-by-Reference' : 'Ders 10 s.4 & s.6–8 · Pass-by-Value'}
              heading={cubeMode === 'ref' ? 'cubeByReference(&number) Yerinde Güncelleme' : 'cubeByValue(number) Kopya Üzerinden Dönüş'}
              codeLines={
                cubeMode === 'ref'
                  ? [
                      'void cubeByReference(int *nPtr) {',
                      '    *nPtr = (*nPtr) * (*nPtr) * (*nPtr);',
                      '}',
                      'int main() {',
                      '    int number = 5;',
                      '    cubeByReference(&number);',
                      '}',
                    ]
                  : [
                      'int cubeByValue(int n) {',
                      '    return n * n * n;',
                      '}',
                      'int main() {',
                      '    int number = 5;',
                      '    number = cubeByValue(number);',
                      '}',
                    ]
              }
              steps={cubeMode === 'ref' ? cubeRefSteps : cubeValSteps}
            />
          ),
        },
        {
          id: 'w10-offset',
          badge: '2. Kart · Offset & İşaretçi Dizileri',
          title: '*(bPtr + offset) vs *bPtr + offset & suit[4] (Ders 10 s.11–12)',
          subtitle: 'Parantez önceliği tuzağını test edin ve const char *suit[4] bellek yapısını görün.',
          headerRight: slideBtn(11),
          content: (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div data-no-card-swipe="true" className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-600">Offset (kaydırma) seçin:</span>
                {[0, 1, 2, 3].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setOffsetVal(k)}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-bold ${
                      offsetVal === k ? 'bg-[#A55704] text-[#F8EADC]' : 'border border-slate-300 bg-[#FAF6F0] text-[#09251C]'
                    }`}
                  >
                    offset = {k}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-2">
                {OFFSET_B.map((val, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-3 text-center ${
                      idx === offsetVal ? 'border-[#A55704] bg-[#F8EADC] ring-2 ring-[#A55704]/25' : 'border-slate-200 bg-[#FAF6F0]'
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold text-[#A55704]">b[{idx}]</div>
                    <div className="mt-1 font-mono text-xl font-extrabold text-[#09251C]">{val}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5">
                  <div className="font-mono text-xs font-extrabold text-emerald-900">
                    *(bPtr + {offsetVal}) ≡ b[{offsetVal}]
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-emerald-950">
                    Sonuç = {OFFSET_B[offsetVal]} (Doğru eleman)
                  </div>
                </div>
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5">
                  <div className="font-mono text-xs font-extrabold text-[#A55704]">
                    *bPtr + {offsetVal} (Parantezsiz!)
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-[#09251C]">
                    Sonuç = {OFFSET_B[0]} + {offsetVal} = {OFFSET_B[0] + offsetVal}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3.5">
                <div className="mb-2 font-mono text-xs font-extrabold text-[#09251C]">
                  İşaretçi Dizisi (s.12): const char *suit[4] = &#123;&quot;Hearts&quot;, &quot;Diamonds&quot;, &quot;Clubs&quot;, &quot;Spades&quot;&#125;;
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SUIT_LIST.map((s, idx) => (
                    <div key={s} className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs">
                      <span className="font-mono font-bold text-[#A55704]">suit[{idx}]</span>
                      <span className="mx-1 text-slate-400">→</span>
                      <span className="font-mono font-bold text-[#09251C]">&quot;{s}&quot;</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ),
        },
        {
          id: 'w10-malloc',
          badge: '3. Kart · malloc / free & %75-%50',
          title: 'Dinamik Bellek & Yeniden Boyutlandırma (Ders 10 s.15–19)',
          subtitle: 'Doluluk %75 üstüne çıkınca kapasiteyi 2 katına çıkaran, %50 altına inince yarıya indiren dinamik diziyi deneyin.',
          headerRight: slideBtn(19),
          content: (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div data-no-card-swipe="true" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDynPush}
                  className="rounded-lg bg-[#09251C] px-3.5 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c]"
                >
                  + Eleman Ekle
                </button>
                <button
                  type="button"
                  disabled={dynFreed || dynCount <= 0}
                  onClick={handleDynPop}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#09251C] disabled:opacity-40"
                >
                  − Eleman Sil
                </button>
                <button
                  type="button"
                  disabled={dynFreed}
                  onClick={() => {
                    setDynFreed(true);
                    setDynCount(0);
                    setDynNote('free(array); array = NULL; → Bellek sisteme iade edildi (Memory Leak önlendi!).');
                  }}
                  className="rounded-lg bg-red-700 px-3.5 py-2 font-mono text-xs font-bold text-white hover:bg-red-800 disabled:opacity-40"
                >
                  free(array);
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3">
                  <div className="text-[11px] font-bold text-slate-500">Kapasite (capacity)</div>
                  <div className="mt-0.5 font-mono text-xl font-extrabold text-[#09251C]">
                    {dynFreed ? '0 (Freed)' : `${dynCap} (${dynCap * 4} B)`}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3">
                  <div className="text-[11px] font-bold text-slate-500">Eleman (count)</div>
                  <div className="mt-0.5 font-mono text-xl font-extrabold text-[#A55704]">{dynCount}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3">
                  <div className="text-[11px] font-bold text-slate-500">Doluluk Oranı</div>
                  <div className="mt-0.5 font-mono text-xl font-extrabold text-emerald-800">
                    {dynFreed ? '—' : `%${Math.round((dynCount / dynCap) * 100)}`}
                  </div>
                </div>
              </div>

              {!dynFreed && (
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: dynCap }).map((_, idx) => {
                    const filled = idx < dynCount;
                    return (
                      <div
                        key={idx}
                        className={`flex h-11 w-14 flex-col items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                          filled
                            ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                            : 'border-dashed border-slate-300 bg-[#FAF6F0] text-slate-400'
                        }`}
                      >
                        <span>{filled ? `v[${idx}]` : 'boş'}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-3 text-xs font-bold text-[#09251C]">
                {dynNote}
              </div>
            </div>
          ),
        },
      ]}
    />
  );
};

/* ============================================================
   MAIN DISPATCHER
   ============================================================ */
export const BM101InteractiveLabs: React.FC<BM101InteractiveLabsProps> = ({
  week,
  onPeekSlide,
}) => {
  switch (week.id) {
    case 'w1':
      return <Week1Lab onPeek={onPeekSlide} />;
    case 'w2':
      return <Week2Lab onPeek={onPeekSlide} />;
    case 'w3':
      return <Week3Lab onPeek={onPeekSlide} />;
    case 'w4':
      return <Week4Lab onPeek={onPeekSlide} />;
    case 'w5':
      return <Week5Lab onPeek={onPeekSlide} />;
    case 'w6':
      return <Week6Lab onPeek={onPeekSlide} />;
    case 'w7':
      return <Week7Lab onPeek={onPeekSlide} />;
    case 'w8':
      return <Week8Lab onPeek={onPeekSlide} />;
    case 'w9':
      return <Week9Lab onPeek={onPeekSlide} />;
    case 'w10':
      return <Week10Lab onPeek={onPeekSlide} />;
    default:
      return null;
  }
};
