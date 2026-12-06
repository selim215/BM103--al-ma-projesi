import React, { useMemo, useState } from 'react';
import {
  Activity,
  Atom,
  BookOpen,
  CheckCircle2,
  Compass,
  Gauge,
  MoveDiagonal,
  Orbit,
  Ruler,
  Sliders,
} from 'lucide-react';
import { bt, Fiz103Lang, FIZ103Module } from '../types/fiz103';
import { SERWAY_PDF_FILE, SERWAY_PDF_LABEL } from '../data/fiz103Modules';
import { MathText, WrappingFormulaList } from './MathText';
import { InteractiveCardStack, InteractiveStackCard } from './SwipeDeckPrimitives';

interface FIZ103InteractiveLabsProps {
  module: FIZ103Module;
  lang: Fiz103Lang;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, moduleId?: string) => void;
}

/* ============================================================================
   F1: Dimensional Analysis & SI Unit/Sig-Fig Modeling Lab
   ============================================================================ */
const LabF1Dimensions: React.FC<{ lang: Fiz103Lang }> = ({ lang }) => {
  const isEn = lang === 'en';
  const [nExp, setNExp] = useState<number>(1);
  const [mExp, setMExp] = useState<number>(2);
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);

  const scenarios = [
    {
      name: isEn ? 'Kinematics: x = k · aⁿ · tᵐ' : 'Kinematik: x = k · aⁿ · tᵐ',
      lhsDim: '[L]',
      lhsM: 0,
      lhsL: 1,
      lhsT: 0,
      baseA: 'a [LT⁻²]',
      baseB: 't [T]',
      calcDim: (n: number, m: number) => ({ M: 0, L: n, T: -2 * n + m }),
      targetLabel: 'n = 1, m = 2',
      applyTarget: () => {
        setNExp(1);
        setMExp(2);
      },
    },
    {
      name: isEn ? 'Period of Pendulum: T = k · Lⁿ · gᵐ' : 'Sarkaç Periyodu: T = k · Lⁿ · gᵐ',
      lhsDim: '[T]',
      lhsM: 0,
      lhsL: 0,
      lhsT: 1,
      baseA: 'L [L]',
      baseB: 'g [LT⁻²]',
      calcDim: (n: number, m: number) => ({ M: 0, L: n + m, T: -2 * m }),
      targetLabel: 'n = 0.5, m = -0.5',
      applyTarget: () => {
        setNExp(0.5);
        setMExp(-0.5);
      },
    },
    {
      name: isEn ? 'Centripetal Accel: a_c = k · vⁿ · rᵐ' : 'Merkezcil İvme: a_c = k · vⁿ · rᵐ',
      lhsDim: '[LT⁻²]',
      lhsM: 0,
      lhsL: 1,
      lhsT: -2,
      baseA: 'v [LT⁻¹]',
      baseB: 'r [L]',
      calcDim: (n: number, m: number) => ({ M: 0, L: n + m, T: -n }),
      targetLabel: 'n = 2, m = -1',
      applyTarget: () => {
        setNExp(2);
        setMExp(-1);
      },
    },
  ];

  const sc = scenarios[scenarioIdx];
  const dims = sc.calcDim(nExp, mExp);
  const isConsistent =
    Math.abs(dims.M - sc.lhsM) < 1e-6 &&
    Math.abs(dims.L - sc.lhsL) < 1e-6 &&
    Math.abs(dims.T - sc.lhsT) < 1e-6;

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#09251C]">
          <Ruler className="h-4 w-4 text-[#A55704]" />
          {isEn
            ? 'Dimensional Analysis & Exponent Consistency Lab'
            : 'Boyut Analizi & Üs Tutarlılığı Laboratuvarı'}
        </div>
        <span
          className={`rounded-md px-2.5 py-0.5 font-mono text-xs font-extrabold ${
            isConsistent
              ? 'bg-emerald-600 text-white'
              : 'bg-amber-100 text-amber-900 border border-amber-300'
          }`}
        >
          {isConsistent
            ? isEn
              ? 'DIMENSIONALLY CONSISTENT ✓'
              : 'BOYUTSAL TUTARLI ✓'
            : isEn
            ? 'MISMATCHED DIMENSIONS ✕'
            : 'BOYUT UYUŞMUYOR ✕'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {scenarios.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            onClick={() => {
              setScenarioIdx(idx);
              item.applyTarget();
            }}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
              idx === scenarioIdx
                ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                : 'border-slate-200 bg-white text-[#09251C] hover:bg-slate-100'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600">
            <span>
              {isEn ? 'Exponent n' : 'Üs n'} ({sc.baseA})
            </span>
            <span className="font-mono text-[#09251C]">{nExp}</span>
          </div>
          <input
            type="range"
            min={-2}
            max={3}
            step={0.5}
            value={nExp}
            onChange={(e) => setNExp(parseFloat(e.target.value))}
            className="w-full accent-[#09251C]"
          />
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600">
            <span>
              {isEn ? 'Exponent m' : 'Üs m'} ({sc.baseB})
            </span>
            <span className="font-mono text-[#09251C]">{mExp}</span>
          </div>
          <input
            type="range"
            min={-2}
            max={3}
            step={0.5}
            value={mExp}
            onChange={(e) => setMExp(parseFloat(e.target.value))}
            className="w-full accent-[#A55704]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
          <div className="font-bold text-slate-500">{isEn ? 'Target LHS Dimension' : 'Hedef Sol Taraf Boyutu'}</div>
          <div className="mt-1 font-mono text-base font-extrabold text-[#09251C]">{sc.lhsDim}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
          <div className="font-bold text-slate-500">{isEn ? 'Computed RHS Dimension' : 'Hesaplanan Sağ Boyut'}</div>
          <div className="mt-1 font-mono text-base font-extrabold text-[#A55704]">
            L^{dims.L} · T^{dims.T}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
          <div className="font-bold text-slate-500">{isEn ? 'Valid Solution' : 'Doğru Üs Çifti'}</div>
          <div className="mt-1 font-mono text-sm font-extrabold text-emerald-700">{sc.targetLabel}</div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   F2: 1D Kinematics & Reaction-Braking / Free-Fall Visualizer
   ============================================================================ */
const LabF2Kinematics: React.FC<{ lang: Fiz103Lang }> = ({ lang }) => {
  const isEn = lang === 'en';
  const [v0, setV0] = useState<number>(20);
  const [acc, setAcc] = useState<number>(-4);
  const [tMax, setTMax] = useState<number>(6);

  const xAtT = v0 * tMax + 0.5 * acc * tMax * tMax;
  const vAtT = v0 + acc * tMax;
  const turningT = acc !== 0 ? -v0 / acc : null;
  const xTurn = turningT !== null && turningT > 0 ? v0 * turningT + 0.5 * acc * turningT * turningT : null;

  // Build SVG points for v(t)
  const w = 320;
  const h = 130;
  const padX = 32;
  const padY = 18;
  const tRange = 10;
  const vPoints = Array.from({ length: 21 }, (_, i) => {
    const t = (i / 20) * tRange;
    const v = v0 + acc * t;
    const clampedV = Math.max(-50, Math.min(50, v));
    const px = padX + (t / tRange) * (w - padX * 1.5);
    const py = h / 2 - (clampedV / 55) * (h / 2 - padY);
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');

  const cursorX = padX + (tMax / tRange) * (w - padX * 1.5);
  const clampedVNow = Math.max(-50, Math.min(50, vAtT));
  const cursorY = h / 2 - (clampedVNow / 55) * (h / 2 - padY);

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#09251C]">
          <Activity className="h-4 w-4 text-[#A55704]" />
          {isEn ? '1D Constant-Acceleration Simulator' : '1B Sabit İvmeli Hareket & v(t) Simülatörü'}
        </div>
        <span className="rounded bg-[#09251C] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F8EADC]">
          v₀ = {v0} m/s · a = {acc} m/s²
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: isEn ? 'Initial Speed v₀ (m/s)' : 'İlk Hız v₀ (m/s)', val: v0, min: -25, max: 35, step: 1, set: setV0 },
          { label: isEn ? 'Acceleration a (m/s²)' : 'İvme a (m/s²)', val: acc, min: -10, max: 10, step: 0.5, set: setAcc },
          { label: isEn ? 'Time t (s)' : 'Zaman t (s)', val: tMax, min: 0, max: 10, step: 0.5, set: setTMax },
        ].map((c) => (
          <div key={c.label} className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>{c.label}</span>
              <span className="font-mono text-[#09251C]">{c.val}</span>
            </div>
            <input
              type="range"
              min={c.min}
              max={c.max}
              step={c.step}
              value={c.val}
              onChange={(e) => c.set(parseFloat(e.target.value))}
              className="w-full accent-[#09251C]"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 items-center">
        <div className="rounded-xl border border-slate-200 bg-white p-3 lg:col-span-6">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-36">
            <line x1={padX} y1={h / 2} x2={w - 10} y2={h / 2} stroke="#94a3b8" strokeDasharray="3 3" />
            <line x1={padX} y1={10} x2={padX} y2={h - 10} stroke="#09251C" strokeWidth="1.5" />
            <polyline fill="none" stroke="#A55704" strokeWidth="2.5" points={vPoints} />
            <line x1={cursorX} y1={h / 2} x2={cursorX} y2={cursorY} stroke="#09251C" strokeDasharray="2 2" />
            <circle cx={cursorX} cy={cursorY} r="4.5" fill="#09251C" />
            <text x={padX + 4} y={16} fontSize="10" fill="#09251C" fontWeight="bold">
              v(t) [m/s]
            </text>
            <text x={w - 28} y={h / 2 - 4} fontSize="9" fill="#64748b">
              t(s)
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:col-span-6">
          <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
            <div className="font-bold text-slate-500">{isEn ? 'Displacement Δx(t)' : 'Yer Değiştirme Δx(t)'}</div>
            <div className="mt-1 font-mono text-base font-extrabold text-[#09251C]">
              {xAtT.toFixed(1)} m
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
            <div className="font-bold text-slate-500">{isEn ? 'Velocity v(t)' : 'Anlık Hız v(t)'}</div>
            <div className="mt-1 font-mono text-base font-extrabold text-[#A55704]">
              {vAtT.toFixed(1)} m/s
            </div>
          </div>
          <div className="col-span-2 rounded-lg border border-emerald-200 bg-emerald-50/80 p-3 text-xs text-emerald-950">
            {turningT !== null && turningT > 0 && xTurn !== null ? (
              <span>
                {isEn
                  ? `Turning point (v = 0) occurs at t = ${turningT.toFixed(2)} s, position Δx = ${xTurn.toFixed(1)} m.`
                  : `Yön değiştirme (v = 0) anı: t = ${turningT.toFixed(2)} s, tepe konumu Δx = ${xTurn.toFixed(1)} m.`}
              </span>
            ) : (
              <span>
                {isEn
                  ? 'Area between v(t) curve and t-axis equals net displacement Δx.'
                  : 'v(t) eğrisi ile zaman ekseni arasındaki işaretli alan net yer değiştirmeyi (Δx) verir.'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   F3: 2D Vectors Addition, Quadrant Correction & Dot/Cross Product SVG
   ============================================================================ */
const LabF3Vectors: React.FC<{ lang: Fiz103Lang }> = ({ lang }) => {
  const isEn = lang === 'en';
  const [magA, setMagA] = useState<number>(6);
  const [angA, setAngA] = useState<number>(35);
  const [magB, setMagB] = useState<number>(5);
  const [angB, setAngB] = useState<number>(135);

  const radA = (angA * Math.PI) / 180;
  const radB = (angB * Math.PI) / 180;
  const ax = magA * Math.cos(radA);
  const ay = magA * Math.sin(radA);
  const bx = magB * Math.cos(radB);
  const by = magB * Math.sin(radB);
  const rx = ax + bx;
  const ry = ay + by;
  const magR = Math.hypot(rx, ry);
  let angR = (Math.atan2(ry, rx) * 180) / Math.PI;
  if (angR < 0) angR += 360;
  const dot = ax * bx + ay * by;
  const crossZ = ax * by - ay * bx;

  const cx = 130;
  const cy = 110;
  const sc = 8.5;

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#09251C]">
          <MoveDiagonal className="h-4 w-4 text-[#A55704]" />
          {isEn ? '2D Vector Resultant, Quadrant & Dot/Cross Lab' : '2B Vektör Bileşkesi, Bölge & Çarpım Laboratuvarı'}
        </div>
        <span className="rounded bg-[#09251C] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F8EADC]">
          |R| = {magR.toFixed(2)} ∠ {angR.toFixed(1)}°
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { label: '|A|', val: magA, min: 1, max: 10, step: 0.5, set: setMagA },
          { label: 'θ_A (°)', val: angA, min: 0, max: 355, step: 5, set: setAngA },
          { label: '|B|', val: magB, min: 1, max: 10, step: 0.5, set: setMagB },
          { label: 'θ_B (°)', val: angB, min: 0, max: 355, step: 5, set: setAngB },
        ].map((ctrl) => (
          <div key={ctrl.label} className="rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>{ctrl.label}</span>
              <span className="font-mono text-[#09251C]">{ctrl.val}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.val}
              onChange={(e) => ctrl.set(parseFloat(e.target.value))}
              className="w-full accent-[#09251C]"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 items-center">
        <div className="rounded-xl border border-slate-200 bg-white p-2 lg:col-span-5 flex justify-center">
          <svg viewBox="0 0 260 220" className="w-full max-w-[260px] h-48">
            <line x1={10} y1={cy} x2={250} y2={cy} stroke="#cbd5e1" />
            <line x1={cx} y1={10} x2={cx} y2={210} stroke="#cbd5e1" />
            {/* Vector A */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + ax * sc}
              y2={cy - ay * sc}
              stroke="#09251C"
              strokeWidth="2.5"
            />
            <circle cx={cx + ax * sc} cy={cy - ay * sc} r="3.5" fill="#09251C" />
            {/* Vector B */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + bx * sc}
              y2={cy - by * sc}
              stroke="#0284c7"
              strokeWidth="2.5"
            />
            <circle cx={cx + bx * sc} cy={cy - by * sc} r="3.5" fill="#0284c7" />
            {/* Resultant R = A + B */}
            <line
              x1={cx + ax * sc}
              y1={cy - ay * sc}
              x2={cx + rx * sc}
              y2={cy - ry * sc}
              stroke="#0284c7"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <line
              x1={cx}
              y1={cy}
              x2={cx + rx * sc}
              y2={cy - ry * sc}
              stroke="#A55704"
              strokeWidth="3"
            />
            <circle cx={cx + rx * sc} cy={cy - ry * sc} r="4.5" fill="#A55704" />
            <text x={cx + ax * sc + 4} y={cy - ay * sc} fontSize="11" fontWeight="bold" fill="#09251C">
              A
            </text>
            <text x={cx + bx * sc + 4} y={cy - by * sc} fontSize="11" fontWeight="bold" fill="#0284c7">
              B
            </text>
            <text x={cx + rx * sc + 5} y={cy - ry * sc} fontSize="11" fontWeight="bold" fill="#A55704">
              R=A+B
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-7 text-xs">
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="font-bold text-slate-500">A + B {isEn ? 'Components' : 'Bileşenleri'}</div>
            <div className="mt-1 font-mono text-sm font-extrabold text-[#09251C]">
              ({rx.toFixed(2)})î + ({ry.toFixed(2)})ĵ
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="font-bold text-slate-500">{isEn ? 'Quadrant Check' : 'Bölge Kontrolü'}</div>
            <div className="mt-1 font-bold text-[#A55704]">
              {rx < 0
                ? isEn
                  ? 'R_x < 0 → Add 180° to atan(y/x)!'
                  : 'R_x < 0 → atan(y/x) açısına +180° eklenir!'
                : isEn
                ? 'R_x ≥ 0 → Quadrant I or IV'
                : 'R_x ≥ 0 → I. veya IV. Bölge'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="font-bold text-slate-500">{isEn ? 'Dot Product A·B' : 'Skaler Çarpım A·B'}</div>
            <div className="mt-1 font-mono text-sm font-extrabold text-[#09251C]">{dot.toFixed(2)}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="font-bold text-slate-500">{isEn ? 'Cross (A×B)_z' : 'Vektörel Çarpım (A×B)_z'}</div>
            <div className="mt-1 font-mono text-sm font-extrabold text-sky-700">{crossZ.toFixed(2)} k̂</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   F4: 2D Projectile Motion & Cliff Launch Simulator
   ============================================================================ */
const LabF4Projectile: React.FC<{ lang: Fiz103Lang }> = ({ lang }) => {
  const isEn = lang === 'en';
  const [v0, setV0] = useState<number>(25);
  const [theta, setTheta] = useState<number>(37);
  const [y0, setY0] = useState<number>(0);

  const g = 9.8;
  const rad = (theta * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vy = v0 * Math.sin(rad);
  const tApex = vy / g;
  const hMax = y0 + (vy * vy) / (2 * g);
  const tFlight = (vy + Math.sqrt(vy * vy + 2 * g * y0)) / g;
  const range = vx * tFlight;

  const w = 340;
  const h = 150;
  const maxXScale = Math.max(85, range * 1.12);
  const maxYScale = Math.max(45, hMax * 1.2);
  const padL = 28;
  const padB = 22;
  const plotW = w - padL - 16;
  const plotH = h - padB - 14;

  const toSvgX = (x: number) => padL + (x / maxXScale) * plotW;
  const toSvgY = (y: number) => h - padB - (Math.max(0, y) / maxYScale) * plotH;

  const pathPts = Array.from({ length: 30 }, (_, i) => {
    const t = (i / 29) * tFlight;
    const x = vx * t;
    const y = y0 + vy * t - 0.5 * g * t * t;
    return `${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#09251C]">
          <Compass className="h-4 w-4 text-[#A55704]" />
          {isEn ? 'Projectile & Cliff-Launch Trajectory Lab' : 'Eğik Atış & Yükseklik Farkı Yörünge Laboratuvarı'}
        </div>
        <span className="rounded bg-[#09251C] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F8EADC]">
          R = {range.toFixed(1)} m · H_max = {hMax.toFixed(1)} m
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: isEn ? 'Launch Speed v₀ (m/s)' : 'Atış Hızı v₀ (m/s)', val: v0, min: 10, max: 40, step: 1, set: setV0 },
          { label: isEn ? 'Angle θ (°)' : 'Atış Açısı θ (°)', val: theta, min: 5, max: 85, step: 1, set: setTheta },
          { label: isEn ? 'Cliff Height y₀ (m)' : 'Yükseklik y₀ (m)', val: y0, min: 0, max: 35, step: 1, set: setY0 },
        ].map((ctrl) => (
          <div key={ctrl.label} className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>{ctrl.label}</span>
              <span className="font-mono text-[#09251C]">{ctrl.val}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.val}
              onChange={(e) => cSet(ctrl.set, e.target.value)}
              className="w-full accent-[#09251C]"
            />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-40">
          <line x1={padL} y1={h - padB} x2={w - 10} y2={h - padB} stroke="#09251C" strokeWidth="1.5" />
          <line x1={padL} y1={10} x2={padL} y2={h - padB} stroke="#94a3b8" strokeDasharray="3 3" />
          {y0 > 0 && (
            <rect
              x={padL - 12}
              y={toSvgY(y0)}
              width={14}
              height={h - padB - toSvgY(y0)}
              fill="#cbd5e1"
            />
          )}
          <polyline fill="none" stroke="#A55704" strokeWidth="2.5" points={pathPts} />
          <circle cx={toSvgX(vx * tApex)} cy={toSvgY(hMax)} r="4" fill="#09251C" />
          <circle cx={toSvgX(range)} cy={toSvgY(0)} r="4" fill="#dc2626" />
          <text x={toSvgX(vx * tApex) + 5} y={toSvgY(hMax) - 2} fontSize="9.5" fontWeight="bold" fill="#09251C">
            Peak ({hMax.toFixed(1)}m)
          </text>
          <text x={Math.min(w - 65, toSvgX(range) - 20)} y={h - 7} fontSize="9.5" fontWeight="bold" fill="#dc2626">
            R={range.toFixed(1)}m
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 text-xs">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="font-bold text-slate-500">v_x ({isEn ? 'constant' : 'sabit'})</div>
          <div className="mt-0.5 font-mono text-sm font-extrabold text-[#09251C]">{vx.toFixed(2)} m/s</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="font-bold text-slate-500">{isEn ? 'Flight Time' : 'Uçuş Süresi'}</div>
          <div className="mt-0.5 font-mono text-sm font-extrabold text-[#09251C]">{tFlight.toFixed(2)} s</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="font-bold text-slate-500">{isEn ? 'Apex Time' : 'Çıkış Süresi'}</div>
          <div className="mt-0.5 font-mono text-sm font-extrabold text-[#A55704]">{tApex.toFixed(2)} s</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="font-bold text-slate-500">{isEn ? 'Range Formula?' : 'Menzil Formülü?'}</div>
          <div className="mt-0.5 font-bold text-emerald-700">
            {y0 === 0
              ? isEn
                ? 'Valid (Δy = 0)'
                : 'Geçerli (Δy = 0)'
              : isEn
              ? 'INVALID (y₀ > 0)!'
              : 'GEÇERSİZ (y₀ > 0)!'}
          </div>
        </div>
      </div>
    </div>
  );
};

function cSet(fn: React.Dispatch<React.SetStateAction<number>>, raw: string) {
  fn(parseFloat(raw));
}

/* ============================================================================
   F5: Inclined Plane, Horizontal Push & Friction FBD Lab
   ============================================================================ */
const LabF5NewtonIncline: React.FC<{ lang: Fiz103Lang }> = ({ lang }) => {
  const isEn = lang === 'en';
  const [angle, setAngle] = useState<number>(30);
  const [mass, setMass] = useState<number>(5);
  const [pushF, setPushF] = useState<number>(45);
  const [muS, setMuS] = useState<number>(0.3);
  const [muK, setMuK] = useState<number>(0.2);

  const g = 9.8;
  const rad = (angle * Math.PI) / 180;
  // Horizontal push F_horiz: F_x = F*cos(theta) up-slope, F_y = -F*sin(theta) into-slope
  const normal = mass * g * Math.cos(rad) + pushF * Math.sin(rad);
  const mgSin = mass * g * Math.sin(rad);
  const fParallel = pushF * Math.cos(rad);
  const netDrive = fParallel - mgSin; // + = wants to move up, - = wants to slide down
  const fsMax = muS * normal;
  const fkMag = muK * normal;

  let statusText = '';
  let accel = 0;
  if (Math.abs(netDrive) <= fsMax) {
    accel = 0;
    statusText = isEn
      ? `Static Equilibrium (|F_drive| = ${Math.abs(netDrive).toFixed(1)} N ≤ f_s,max = ${fsMax.toFixed(1)} N) → a = 0`
      : `Statik Denge (|F_net_itme| = ${Math.abs(netDrive).toFixed(1)} N ≤ f_s,max = ${fsMax.toFixed(1)} N) → Blok Durur (a = 0)`;
  } else if (netDrive > 0) {
    accel = (netDrive - fkMag) / mass;
    statusText = isEn
      ? `Accelerates UP the slope: a = +${accel.toFixed(2)} m/s²`
      : `Yukarı Yönde Hızlanır: a = +${accel.toFixed(2)} m/s²`;
  } else {
    accel = (netDrive + fkMag) / mass;
    statusText = isEn
      ? `Slides DOWN the slope: a = ${accel.toFixed(2)} m/s²`
      : `Aşağı Yönde Kayar: a = ${accel.toFixed(2)} m/s²`;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#09251C]">
          <Sliders className="h-4 w-4 text-[#A55704]" />
          {isEn
            ? 'Incline + Horizontal Push + Friction FBD Lab'
            : 'Eğik Düzlem + Yatay İtme + Sürtünme FBD Laboratuvarı'}
        </div>
        <span className="rounded bg-[#09251C] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F8EADC]">
          n = {normal.toFixed(1)} N
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {[
          { label: 'θ (°)', val: angle, min: 10, max: 60, step: 1, set: setAngle },
          { label: 'm (kg)', val: mass, min: 1, max: 15, step: 1, set: setMass },
          { label: isEn ? 'Horiz F (N)' : 'Yatay F (N)', val: pushF, min: 0, max: 120, step: 5, set: setPushF },
          { label: 'μ_s', val: muS, min: 0.05, max: 0.7, step: 0.05, set: setMuS },
          { label: 'μ_k', val: muK, min: 0, max: 0.5, step: 0.05, set: setMuK },
        ].map((ctrl) => (
          <div key={ctrl.label} className="rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate-600">
              <span>{ctrl.label}</span>
              <span className="font-mono text-[#09251C]">{ctrl.val}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.val}
              onChange={(e) => cSet(ctrl.set, e.target.value)}
              className="w-full accent-[#09251C]"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 items-center">
        <div className="rounded-xl border border-slate-200 bg-white p-3 lg:col-span-5 flex justify-center">
          <svg viewBox="0 0 260 155" className="w-full max-w-[260px] h-40">
            <polygon points="30,135 230,135 230,45" fill="#F5ECE0" stroke="#09251C" strokeWidth="1.5" />
            <g transform="translate(132, 86) rotate(-24.2)">
              <rect x="-18" y="-14" width="36" height="28" rx="3" fill="#09251C" />
              {/* Normal arrow */}
              <line x1="0" y1="-14" x2="0" y2="-46" stroke="#0284c7" strokeWidth="2.5" />
              <text x="5" y="-40" fontSize="10" fontWeight="bold" fill="#0284c7">
                n
              </text>
              {/* Up-slope push arrow */}
              <line x1="-18" y1="0" x2="40" y2="0" stroke="#A55704" strokeWidth="2" />
              <text x="26" y="-5" fontSize="9" fontWeight="bold" fill="#A55704">
                Fcosθ
              </text>
            </g>
            {/* Gravity straight down */}
            <line x1="132" y1="86" x2="132" y2="128" stroke="#dc2626" strokeWidth="2.5" />
            <text x="137" y="124" fontSize="10" fontWeight="bold" fill="#dc2626">
              mg
            </text>
            <text x="55" y="129" fontSize="10" fontWeight="bold" fill="#09251C">
              θ={angle}°
            </text>
          </svg>
        </div>

        <div className="space-y-2.5 lg:col-span-7 text-xs">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <div className="font-bold text-slate-500">n = mg cosθ + F sinθ</div>
              <div className="mt-0.5 font-mono text-sm font-extrabold text-[#09251C]">{normal.toFixed(1)} N</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <div className="font-bold text-slate-500">f_s,max · f_k</div>
              <div className="mt-0.5 font-mono text-sm font-extrabold text-[#A55704]">
                {fsMax.toFixed(1)} N · {fkMag.toFixed(1)} N
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-emerald-200 bg-emerald-50/85 p-3 font-bold text-emerald-950">
            {statusText}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   F6: Circular Motion Lab (Flat Curve, Banked Curve, Hill/Valley, Conical)
   ============================================================================ */
const LabF6Circular: React.FC<{ lang: Fiz103Lang }> = ({ lang }) => {
  const isEn = lang === 'en';
  const [mode, setMode] = useState<'banked' | 'hill-valley' | 'conical'>('banked');
  const [speed, setSpeed] = useState<number>(20);
  const [radius, setRadius] = useState<number>(80);
  const [mass, setMass] = useState<number>(70);

  const g = 9.8;
  const ac = (speed * speed) / radius;
  const bankDeg = (Math.atan((speed * speed) / (g * radius)) * 180) / Math.PI;
  const nHill = mass * g - mass * ac;
  const nValley = mass * g + mass * ac;
  const coneTheta = (Math.atan((speed * speed) / (g * radius)) * 180) / Math.PI;

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#09251C]">
          <Orbit className="h-4 w-4 text-[#A55704]" />
          {isEn ? 'Circular Dynamics Interactive Lab' : 'Dairesel Dinamik İnteraktif Laboratuvar'}
        </div>
        <span className="rounded bg-[#09251C] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F8EADC]">
          a_c = v²/r = {ac.toFixed(2)} m/s²
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'banked' as const, label: isEn ? 'Banked Curve' : 'Eğimli Viraj' },
          { id: 'hill-valley' as const, label: isEn ? 'Hilltop vs Valley' : 'Tepe vs Çukur' },
          { id: 'conical' as const, label: isEn ? 'Conical Pendulum' : 'Konik Sarkaç' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
              mode === tab.id
                ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                : 'border-slate-200 bg-white text-[#09251C] hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: isEn ? 'Speed v (m/s)' : 'Sürat v (m/s)', val: speed, min: 5, max: 45, step: 1, set: setSpeed },
          { label: isEn ? 'Radius r (m)' : 'Yarıçap r (m)', val: radius, min: 15, max: 200, step: 5, set: setRadius },
          { label: isEn ? 'Mass m (kg)' : 'Kütle m (kg)', val: mass, min: 10, max: 120, step: 5, set: setMass },
        ].map((ctrl) => (
          <div key={ctrl.label} className="rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>{ctrl.label}</span>
              <span className="font-mono text-[#09251C]">{ctrl.val}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.val}
              onChange={(e) => cSet(ctrl.set, e.target.value)}
              className="w-full accent-[#09251C]"
            />
          </div>
        ))}
      </div>

      {mode === 'banked' && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="font-bold text-slate-500">
              {isEn ? 'Ideal Frictionless Bank Angle θ' : 'Sürtünmesiz İdeal Viraj Açısı θ'}
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold text-[#A55704]">
              {bankDeg.toFixed(1)}°
            </div>
            <div className="mt-1 text-slate-600">tanθ = v² / (gr) — {isEn ? 'mass independent!' : 'kütleden bağımsız!'}</div>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/85 p-3 text-emerald-950">
            <div className="font-bold">{isEn ? 'Normal Force n = mg / cosθ' : 'Yol Normal Kuvveti n = mg / cosθ'}</div>
            <div className="mt-1 font-mono text-lg font-extrabold">
              {((mass * g) / Math.cos((bankDeg * Math.PI) / 180)).toFixed(1)} N
            </div>
          </div>
        </div>
      )}

      {mode === 'hill-valley' && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="font-bold text-slate-500">
              {isEn ? 'Normal Force at Hilltop (mg − mv²/r)' : 'Tepede Normal Kuvvet (mg − mv²/r)'}
            </div>
            <div className={`mt-1 font-mono text-lg font-extrabold ${nHill <= 0 ? 'text-red-600' : 'text-[#09251C]'}`}>
              {nHill <= 0
                ? isEn
                  ? '0 N (AIRBORNE!)'
                  : '0 N (TEMAS KESİLİR!)'
                : `${nHill.toFixed(1)} N`}
            </div>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/85 p-3 text-emerald-950">
            <div className="font-bold">
              {isEn ? 'Normal Force at Valley Bottom (mg + mv²/r)' : 'Çukur Dibinde Normal Kuvvet (mg + mv²/r)'}
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold">{nValley.toFixed(1)} N</div>
          </div>
        </div>
      )}

      {mode === 'conical' && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/85 p-3 text-xs text-emerald-950">
          <div className="font-bold">
            {isEn ? 'Conical Pendulum Angle & String Tension' : 'Konik Sarkaç Açısı & İp Gerilmesi'}
          </div>
          <div className="mt-1 font-mono text-base font-extrabold">
            θ = {coneTheta.toFixed(1)}° · T = {((mass * g) / Math.cos((coneTheta * Math.PI) / 180)).toFixed(1)} N
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   F7: Work, Spring Compression & Conservative Force Check Lab
   ============================================================================ */
const LabF7WorkSpring: React.FC<{ lang: Fiz103Lang }> = ({ lang }) => {
  const isEn = lang === 'en';
  const [forceF, setForceF] = useState<number>(60);
  const [angTheta, setAngTheta] = useState<number>(30);
  const [distD, setDistD] = useState<number>(4);
  const [springK, setSpringK] = useState<number>(800);
  const [springX, setSpringX] = useState<number>(0.15);

  const wExt = forceF * distD * Math.cos((angTheta * Math.PI) / 180);
  const wSpringBySpring = -0.5 * springK * springX * springX;
  const uSpring = 0.5 * springK * springX * springX;

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#09251C]">
          <Gauge className="h-4 w-4 text-[#A55704]" />
          {isEn ? 'Work, Spring Energy & Dot-Product Lab' : 'İş, Yay Potansiyel Enerjisi & Skaler Çarpım Labı'}
        </div>
        <span className="rounded bg-[#09251C] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F8EADC]">
          W_F = {wExt.toFixed(1)} J
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {[
          { label: 'F (N)', val: forceF, min: 0, max: 150, step: 5, set: setForceF },
          { label: 'θ (°)', val: angTheta, min: 0, max: 180, step: 5, set: setAngTheta },
          { label: 'd (m)', val: distD, min: 1, max: 12, step: 0.5, set: setDistD },
          { label: 'k (N/m)', val: springK, min: 100, max: 2000, step: 50, set: setSpringK },
          { label: 'x (m)', val: springX, min: 0, max: 0.5, step: 0.02, set: setSpringX },
        ].map((ctrl) => (
          <div key={ctrl.label} className="rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate-600">
              <span>{ctrl.label}</span>
              <span className="font-mono text-[#09251C]">{ctrl.val}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.val}
              onChange={(e) => cSet(ctrl.set, e.target.value)}
              className="w-full accent-[#09251C]"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="font-bold text-slate-500">W = F · d cosθ</div>
          <div className={`mt-1 font-mono text-lg font-extrabold ${wExt >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
            {wExt.toFixed(1)} J
          </div>
          <div className="mt-0.5 text-slate-500">
            {angTheta === 90
              ? isEn
                ? 'Perpendicular → Zero work!'
                : 'Dik kuvvet → Sıfır iş!'
              : angTheta > 90
              ? isEn
                ? 'Opposes motion → Negative work'
                : 'Harekete ters → Negatif iş'
              : isEn
              ? 'Assists motion → Positive work'
              : 'Harekete destek → Pozitif iş'}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="font-bold text-slate-500">{isEn ? 'Work BY Spring (W_s)' : 'Yayın Yaptığı İş (W_s)'}</div>
          <div className="mt-1 font-mono text-lg font-extrabold text-red-600">
            {wSpringBySpring.toFixed(2)} J
          </div>
          <div className="mt-0.5 text-slate-500">W_s = −½ k x²</div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="font-bold text-slate-500">{isEn ? 'Stored Spring PE (U_s)' : 'Depolanan Yay Enerjisi (U_s)'}</div>
          <div className="mt-1 font-mono text-lg font-extrabold text-[#A55704]">
            +{uSpring.toFixed(2)} J
          </div>
          <div className="mt-0.5 text-slate-500">U_s = +½ k x²</div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Main Exported Component
   ============================================================================ */
export const FIZ103InteractiveLabs: React.FC<FIZ103InteractiveLabsProps> = ({
  module,
  lang,
  onPeekSlide,
}) => {
  const isEn = lang === 'en';

  const stackCards: InteractiveStackCard[] = useMemo(() => {
    const labComponent =
      module.id === 'f1' ? (
        <LabF1Dimensions lang={lang} />
      ) : module.id === 'f2' ? (
        <LabF2Kinematics lang={lang} />
      ) : module.id === 'f3' ? (
        <LabF3Vectors lang={lang} />
      ) : module.id === 'f4' ? (
        <LabF4Projectile lang={lang} />
      ) : module.id === 'f5' ? (
        <LabF5NewtonIncline lang={lang} />
      ) : module.id === 'f6' ? (
        <LabF6Circular lang={lang} />
      ) : module.id === 'f7' ? (
        <LabF7WorkSpring lang={lang} />
      ) : null;

    const slideCards: InteractiveStackCard[] = module.slides.map((s) => {
      const isAfterMidterm =
        Boolean(s.afterMidterm) || module.midtermScope === 'after-midterm';

      return {
        id: `${module.id}-concept-${s.n}`,
        badge: isEn ? `p.${s.n}` : `s.${s.n}`,
        title: bt(s.t, lang).replace(/\$+/g, ''),
        subtitle: s.isMidtermCutoff
          ? isEn
            ? 'MIDTERM FINAL TOPIC · Ch. 7'
            : 'VİZE SON KONUSU · Bölüm 7'
          : s.isExcludedFromMidterm
          ? isEn
            ? 'EXCLUDED FROM MIDTERM · Sec. 7.9'
            : 'VİZE KAPSAMI DIŞI · 7.9'
          : isAfterMidterm
          ? 'Final'
          : `${bt(module.chapterLabel, lang)} · ${SERWAY_PDF_LABEL} · ${isEn ? 'Midterm' : 'Vize'}`,
        headerRight: (
          <button
            type="button"
            onClick={() => onPeekSlide(SERWAY_PDF_FILE, SERWAY_PDF_LABEL, s.n, module.id)}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-[#09251C] hover:bg-[#FAF6F0]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#A55704]" />
            {isEn ? 'View PDF Page' : 'PDF Sayfasını Gör'}
          </button>
        ),
        content: (
          <div className="space-y-3">
            <div className="text-xs leading-relaxed text-slate-700 sm:text-sm">
              <MathText text={bt(s.explanation, lang)} />
            </div>

            <ul className="space-y-1.5 text-xs text-slate-700">
              {s.summaryPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>
                    <MathText text={bt(pt, lang)} />
                  </span>
                </li>
              ))}
            </ul>

            {s.keyFormula && (
              <div className="rounded-xl border border-[#09251C] bg-[#09251C] p-3.5 text-[#F8EADC]">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-[#F3D2AF]">
                  <Atom className="h-3.5 w-3.5" />
                  {isEn ? 'Critical Formula / Relation' : 'Kritik Formül / Özdeşlik'}
                </div>
                <WrappingFormulaList formula={s.keyFormula} className="text-[#F8EADC]" />
              </div>
            )}
          </div>
        ),
      };
    });

    const labCardList: InteractiveStackCard[] = labComponent
      ? [
          {
            id: `${module.id}-lab`,
            badge: isEn ? 'Interactive Lab' : 'İnteraktif Lab',
            title: `${bt(module.tag, lang)} · ${isEn ? 'Physics Simulation Lab' : 'Etkileşimli Fizik Laboratuvarı'}`,
            subtitle: isEn
              ? 'Adjust physical parameters and inspect live forces, vectors, and graphs.'
              : 'Parametreleri kaydırarak kuvvetleri, vektörleri ve grafikleri canlı gözlemleyin.',
            content: labComponent,
          },
        ]
      : [];

    return [...labCardList, ...slideCards];
  }, [module, lang, isEn, onPeekSlide]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <h2 className="text-base sm:text-lg font-extrabold text-[#09251C]">
          {bt(module.tag, lang)} · {isEn ? 'Interactive Physics Lab' : 'İnteraktif Konu Anlatımı'} ({module.pageRange})
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          {isEn
            ? 'Swipe horizontally or tap badges to switch between the live physics simulator and Serway concept cards.'
            : 'Kart yığınını sağa/sola kaydırarak veya kart numaralarına dokunarak fizik simülatörü ve konu özetleri arasında geçiş yapın.'}
        </p>
      </div>

      <InteractiveCardStack cards={stackCards} resetKey={`${module.id}-${lang}`} />
    </div>
  );
};
