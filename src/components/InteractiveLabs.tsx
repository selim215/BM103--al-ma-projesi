import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react';
import { WeekModule } from '../types/course';
import { InteractiveCardStack } from './SwipeDeckPrimitives';

interface InteractiveLabsProps {
  week: WeekModule;
  onPeekSlide: (weekId: string, slideNum: number) => void;
  onJumpToWeek?: (weekId: string) => void;
}

const SlideRefButton: React.FC<{
  weekId: string;
  slideNum: number;
  onPeekSlide: (w: string, s: number) => void;
}> = ({ weekId, slideNum, onPeekSlide }) => (
  <button
    type="button"
    onClick={() => onPeekSlide(weekId, slideNum)}
    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#FAF6F0] px-2.5 py-1 text-xs font-semibold text-[#09251C] transition-colors hover:bg-[#09251C] hover:text-[#F8EADC] whitespace-nowrap shrink-0"
  >
    <BookOpen className="h-3.5 w-3.5" />
    PDF Sayfa {slideNum}
  </button>
);

export const InteractiveLabs: React.FC<InteractiveLabsProps> = ({
  week,
  onPeekSlide,
  onJumpToWeek,
}) => {
  if (week.id === 'w1') return <LabW0 onPeekSlide={onPeekSlide} onJumpToWeek={onJumpToWeek} />;
  if (week.id === 'w2') return <LabW1 onPeekSlide={onPeekSlide} />;
  if (week.id === 'w3') return <LabW2 onPeekSlide={onPeekSlide} />;
  if (week.id === 'w4') return <LabW3 onPeekSlide={onPeekSlide} />;
  if (week.id === 'w5') return <LabW5 onPeekSlide={onPeekSlide} />;
  if (week.id === 'w6') return <LabW4 onPeekSlide={onPeekSlide} />;
  if (week.id === 'w7') return <LabW6 onPeekSlide={onPeekSlide} />;
  if (week.id === 'w8') return <LabW8 onPeekSlide={onPeekSlide} />;
  if (week.id === 'w9') return <LabW9 onPeekSlide={onPeekSlide} />;
  return null;
};

// ============================================================================
// HAFTA 1: DERS TANITIMI VE İZLENCE
// ============================================================================
const LabW0: React.FC<{
  onPeekSlide: (w: string, s: number) => void;
  onJumpToWeek?: (w: string) => void;
}> = ({ onPeekSlide, onJumpToWeek }) => {
  const syllabus = [
    { title: 'Bilgisayar Mühendisliği Tanımı ve Bileşenleri', targetWeek: 'w2', tag: 'Hafta 2' },
    { title: 'Boole Cebri ve Lojik Kapılar', targetWeek: 'w3', tag: 'Hafta 3' },
    { title: 'Algoritmalar, Akış Şemaları ve Sözde Kod', targetWeek: 'w4', tag: 'Hafta 4' },
    { title: 'İşletim Sistemleri', targetWeek: 'w5', tag: 'Hafta 5' },
    { title: 'Programlama Dilleri ve OOP', targetWeek: 'w6', tag: 'Hafta 6' },
    { title: 'Mikroişlemciler, Mimari ve Makine Dili', targetWeek: 'w7', tag: 'Hafta 7' },
    { title: 'Bilgisayar Ağları', targetWeek: 'w8', tag: 'Hafta 8' },
    { title: 'Sayı Sistemleri', targetWeek: 'w9', tag: 'Hafta 9' },
    { title: 'Yazılım Mühendisliği', targetWeek: null, tag: null },
    { title: 'Veri Yapıları', targetWeek: null, tag: null },
    { title: 'Veritabanı Sistemleri', targetWeek: null, tag: null },
    { title: 'Dosya Organizasyonu', targetWeek: null, tag: null },
    { title: 'Akademik Etik', targetWeek: null, tag: null },
    { title: 'Yapay Zeka', targetWeek: null, tag: null },
  ];

  return (
    <InteractiveCardStack
      resetKey="bm103-w1"
      cards={[
        {
          id: 'w0-info',
          badge: '1. Kart · Değerlendirme',
          title: 'BM103 Ders Bilgileri ve Değerlendirme Ölçütleri',
          headerRight: <SlideRefButton weekId="w1" slideNum={2} onPeekSlide={onPeekSlide} />,
          content: (
            <div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-3 text-sm text-slate-700">
            <div>
              <div className="font-bold text-[#09251C]">Ders Sorumlusu</div>
              <div>Doç. Dr. Feyza YILDIRIM OKAY · <code>feyzaokay@gazi.edu.tr</code> · Oda: 137</div>
            </div>
            <div>
              <div className="font-bold text-[#09251C]">Dersin Asistanı</div>
              <div>Arş. Gör. Zeynep Sözen · <code>zeynepsozen@gazi.edu.tr</code> · Oda: Z-26</div>
            </div>
            <div>
              <div className="font-bold text-[#09251C]">Ders Araçları Sınıf Kodu</div>
              <code className="inline-block rounded bg-[#F8EADC] px-2.5 py-1 text-sm font-bold text-[#A55704]">
                xkfuqz5g
              </code>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#09251C] text-white">
                  <th className="border border-slate-300 px-3 py-2 text-left">Ölçüt</th>
                  <th className="border border-slate-300 px-3 py-2 text-left">Pay / Şart</th>
                </tr>
              </thead>
              <tbody className="font-mono tabular-nums">
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-sans">Arasınav (Vize)</td>
                  <td className="border border-slate-200 px-3 py-2 font-bold">%30</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-sans">Dönem Sonu Sınavı</td>
                  <td className="border border-slate-200 px-3 py-2 font-bold">%40</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-sans">Proje - Rapor + Sunum</td>
                  <td className="border border-slate-200 px-3 py-2 font-bold">%30</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-sans">Devam (%70)</td>
                  <td className="border border-slate-200 px-3 py-2 font-sans font-semibold">Geçme - Kalma</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
            </div>
          ),
        },
        {
          id: 'w0-syllabus',
          badge: '2. Kart · İzlence',
          title: 'Ders Kitabı, Yardımcı Kaynaklar ve İzlence Başlıkları',
          headerRight: <SlideRefButton weekId="w1" slideNum={3} onPeekSlide={onPeekSlide} />,
          content: (
            <div>

        <ul className="mb-5 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          <li>
            <strong>Ders Kitabı:</strong> Bilgisayar Mühendisliğine Giriş, Papatya Yayıncılık, Rıfat Çölkesen
          </li>
          <li>
            <strong>Yardımcı Kaynaklar:</strong> Bilgisayar Bilimine Giriş (Nobel Akademik Yayıncılık, J. Glenn Brookshear, Dennis Brylow) · Principles of Information Systems (R. M. Stair, G. W. Reynolds, Cengage Learning USA 2018)
          </li>
        </ul>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {syllabus.map((item, idx) =>
            item.targetWeek && onJumpToWeek ? (
              <button
                key={idx}
                type="button"
                onClick={() => onJumpToWeek(item.targetWeek!)}
                className="flex min-w-0 items-center justify-between rounded-lg border border-slate-200 bg-[#FAF6F0] px-3.5 py-2.5 text-left text-xs font-semibold text-[#09251C] transition-colors hover:border-[#09251C] hover:bg-white"
              >
                <span className="min-w-0">{idx + 1}. {item.title}</span>
                <span className="ml-2 shrink-0 text-[11px] font-bold text-[#A55704]">{item.tag} →</span>
              </button>
            ) : (
              <div
                key={idx}
                className="flex min-w-0 items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-600"
              >
                <span className="min-w-0">{idx + 1}. {item.title}</span>
                <span className="ml-2 shrink-0 text-[11px] text-slate-400">Sayfa 4</span>
              </div>
            )
          )}
        </div>
            </div>
          ),
        },
      ]}
    />
  );
};

// ============================================================================
// HAFTA 1: BİLGİSAYAR MÜHENDİSLİĞİ TANIMI VE BİLEŞENLERİ
// ============================================================================
const LabW1: React.FC<{ onPeekSlide: (w: string, s: number) => void }> = ({ onPeekSlide }) => {
  const [genFilter, setGenFilter] = useState<'0' | '1' | '2' | '3' | '4' | '5'>('1');

  const gens: Record<string, { title: string; slide: number; items: string[] }> = {
    '0': {
      title: 'Bilgisayar Öncesi Dönem (1642–1924)',
      slide: 6,
      items: [
        '1642 Pascal: Dişli çarklarla toplama-çıkarma',
        '1671 Leibniz: Çarpma ve bölme işlevleri',
        '1800 Jacquard: Dokuma makinesi & delikli kart',
        '1820 Charles Babbage: Analitik Makine',
        '1854 George Boole: Boole cebri',
        '1890 Herman Hollerith: Delikli kart + elektrik sinyali (1890 seçimleri)',
        '1911 Computer-Recording-Company → 1924 IBM',
      ],
    },
    '1': {
      title: '1. Kuşak (1940–1958) — Vakum Tüpleri',
      slide: 8,
      items: [
        '1944 Harvard Mark I: 18m×2,5m, sn\'de 5-10 işlem, programı sürekli yürüten ilk bilgisayar ama elektronik değil',
        '1946 ENIAC: Genel amaçlı ilk bilgisayar, 30 ton, 130 m²',
        'Vakumlu tüp teknolojisi: ENIAC, EDVAC, UNIVAC',
        'Özellikler: Büyük vakum tüpleri, fazla enerji/ısı, ana bellek, manyetik teyp, makine dili',
      ],
    },
    '2': {
      title: '2. Kuşak (1958–1964) — Transistör',
      slide: 14,
      items: [
        'Transistör teknolojisi (ortalama 10.000 transistör, el ile monte)',
        'İlk bilgisayar: IBM 1401 (Kart Okuma-Delme, İşlemci Ünitesi, Yazıcı)',
        'Az enerji, az ısı, çok daha küçük boyut',
        'Dönemin PC öncüleri: Programma 101 (1962, 1 MHz), Altair 8800, IBM PC, Macintosh; Türkiye\'de ilk: IBM 650-Data (1960)',
      ],
    },
    '3': {
      title: '3. Kuşak (1965–1971) — Entegre Devre',
      slide: 17,
      items: [
        'Transistörler bir araya getirilerek Entegre Devreler yapıldı',
        'İlk Merkezi İşlem Birimi (CPU) yapıldı; işletim sistemi altında programlar çalıştırıldı',
        'İlk model: IBM 360 (PDF\'te IBM 700, IBM 360)',
        'Düşük maliyet, yüksek güvenirlik, manyetik diskler',
      ],
    },
    '4': {
      title: '4. Kuşak (1972–1990) — Mikroişlemci',
      slide: 20,
      items: [
        'Silikon yonga / mikroişlemci teknolojisi (avuç içine sığacak küçüklük)',
        'İlk mikroişlemci: Intel 4004; Apple I ve IBM PC üretildi',
        'Disk ve CD\'ler, yapay zekâ kavramı, ağ sistemleri',
        'İlk virüsler: The Creeper (1971, ARPANET, zararsız), Elk Cloner (1982, Apple DOS 3.3, ilk kontrol dışı)',
      ],
    },
    '5': {
      title: '5. Kuşak (1990–...) — Yapay Zekâ',
      slide: 23,
      items: [
        'Yapay Zekâ teknolojileri kullanılan bilgisayarlar',
        'Kendi kendini denetleyebilen, daha akıllı ve insanlarla uyumlu zeki makineler',
        'Örnek: Kasparov ile satranç maçı yapan Deep Blue',
      ],
    },
  };

  const g = gens[genFilter];

  return (
    <InteractiveCardStack
      resetKey="bm103-w2"
      cards={[
        {
          id: 'w1-timeline',
          badge: '1. Kart · Zaman Tüneli',
          title: 'İnteraktif Kuşaklar Zaman Tüneli',
          subtitle: 'Bir dönem seçerek o kuşağın teknolojisini, ilk modellerini ve özelliklerini inceleyin.',
          headerRight: <SlideRefButton weekId="w2" slideNum={g.slide} onPeekSlide={onPeekSlide} />,
          content: (
            <div>
        <div className="mb-4 flex flex-wrap justify-center gap-1.5 rounded-lg bg-[#F5ECE0] p-1.5">
          {[
            { id: '0', label: 'Bilgisayar Öncesi' },
            { id: '1', label: '1. Kuşak (Vakum Tüp)' },
            { id: '2', label: '2. Kuşak (Transistör)' },
            { id: '3', label: '3. Kuşak (Entegre Devre)' },
            { id: '4', label: '4. Kuşak (Mikroişlemci)' },
            { id: '5', label: '5. Kuşak (Yapay Zekâ)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGenFilter(tab.id as '0' | '1' | '2' | '3' | '4' | '5')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                genFilter === tab.id
                  ? 'bg-white text-[#09251C] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-base font-bold text-[#09251C]">{g.title}</h3>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            {g.items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
            </div>
          ),
        },
        {
          id: 'w1-ipo',
          badge: '2. Kart · 5 İşlev',
          title: 'Bilgisayar Sisteminin 5 İşlevi ve Giriş–İşleme–Çıktı Akışı',
          headerRight: <SlideRefButton weekId="w2" slideNum={26} onPeekSlide={onPeekSlide} />,
          content: (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-sm font-bold text-[#09251C]">1. Girdi İşlemleri</div>
            <p className="mt-1.5 text-sm text-slate-600">
              Klavye, fare, tarayıcı, mikrofon, kamera gibi birimlerle verilerin bilgisayara girilmesi.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-sm font-bold text-[#09251C]">2. İşleme (CPU & Bellek)</div>
            <p className="mt-1.5 text-sm text-slate-600">
              <strong>Aritmetik İşlemler</strong> (çarpma, toplama, çıkarma, bölme, üs) +{' '}
              <strong>Koordinasyon ve Kontrol</strong> + <strong>Veri Saklama</strong> (RAM, HDD/SSD).
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-sm font-bold text-[#09251C]">3. Çıktı İşlemleri</div>
            <p className="mt-1.5 text-sm text-slate-600">
              Ekran (Monitör), Yazıcı, Çizici (Plotter), Hoparlör, Sunu Cihazı ile rapor/grafik/ses görüntüsü oluşturma.
            </p>
          </div>
        </div>
          ),
        },
        {
          id: 'w1-hwsw',
          badge: '3. Kart · Donanım & Yazılım',
          title: 'Donanım ve Yazılım Bileşenleri Haritası',
          headerRight: <SlideRefButton weekId="w2" slideNum={29} onPeekSlide={onPeekSlide} />,
          content: (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="min-w-0 overflow-x-auto">
            <h3 className="mb-2 text-sm font-bold text-[#A55704]">Donanım (Hardware)</h3>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#09251C] text-white">
                  <th className="border border-slate-300 px-3 py-2 text-left">Kategori</th>
                  <th className="border border-slate-300 px-3 py-2 text-left">Birimler ve Kritik Notlar</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">İç Donanım</td>
                  <td className="border border-slate-200 px-3 py-2">
                    Anakart · CPU (Aritmetik/Mantık + Denetim) · GPU · RAM (geçici) · ROM (kalıcı, BIOS/UEFI) · HDD (manyetik dönen disk) · SSD (flaş bellek, hareketsiz) · Güç Kaynağı (220V→12V, fanlı)
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Dış Donanım</td>
                  <td className="border border-slate-200 px-3 py-2">
                    Klavye · Fare/Touchpad (sol seçer, sağ menü açar) · Ekran/Monitör (çözünürlük)
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Ek Donanım</td>
                  <td className="border border-slate-200 px-3 py-2">
                    Yazıcı, Çizici (Plotter), Tarayıcı, Ses Kartı, Hoparlör, Mikrofon, Kamera, TV kartı, Ekran Filtresi, Sunu Cihazı, Ağ Kartı, UPS, CD-ROM (650 MB+, CD-R/RW), DVD (4,7 GB)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="min-w-0 overflow-x-auto">
            <h3 className="mb-2 text-sm font-bold text-[#09251C]">Yazılım (Software)</h3>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#09251C] text-white">
                  <th className="border border-slate-300 px-3 py-2 text-left">Kategori</th>
                  <th className="border border-slate-300 px-3 py-2 text-left">Örnekler (PDF Sayfalarından)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">İşletim Sistemleri</td>
                  <td className="border border-slate-200 px-3 py-2">
                    <strong>Microsoft:</strong> Windows 98, XP, Vista, 7, 8, 8.1, 10, 11
                    <br />
                    <strong>Linux:</strong> Debian, Ubuntu, Fedora, OpenSuse, Pardus (Yerli)
                    <br />
                    <strong>Apple:</strong> Macintosh, Mac OS X, OS X, MacOS, MacOS 12.6
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Uygulama Yazılımları</td>
                  <td className="border border-slate-200 px-3 py-2">
                    Office (Word, Excel, PowerPoint), Oyunlar, Haberleşme (Skype), Güvenlik (Antivirüs, Firewall), Tarayıcılar (Chrome, Opera, Firefox), Otomasyon yazılımları
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
          ),
        },
      ]}
    />
  );
};

// ============================================================================
// HAFTA 2: BOOLE CEBRİ VE LOJİK KAPILAR
// ============================================================================
type GateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';

function evalGate(type: GateType, a: number, b: number): number {
  switch (type) {
    case 'AND':
      return a & b;
    case 'OR':
      return a | b;
    case 'NOT':
      return a ? 0 : 1;
    case 'NAND':
      return a & b ? 0 : 1;
    case 'NOR':
      return a | b ? 0 : 1;
    case 'XOR':
      return a ^ b;
    case 'XNOR':
      return a ^ b ? 0 : 1;
  }
}

const LabW2: React.FC<{ onPeekSlide: (w: string, s: number) => void }> = ({ onPeekSlide }) => {
  const [gateType, setGateType] = useState<GateType>('AND');
  const [gateA, setGateA] = useState<number>(0);
  const [gateB, setGateB] = useState<number>(0);
  const [decVal, setDecVal] = useState<number>(10);

  const isNot = gateType === 'NOT';
  const out = evalGate(gateType, gateA, gateB);
  const gateEquations: Record<GateType, string> = {
    AND: 'Z = A . B',
    OR: 'Z = A + B',
    NOT: "Z = A'",
    NAND: "Z = (A . B)' = A' + B'",
    NOR: "Z = (A + B)' = A' . B'",
    XOR: "Z = A ⊕ B = A'B + AB'",
    XNOR: "Z = A ⊗ B = A'B' + AB",
  };

  const rows = isNot
    ? [
        [0, evalGate('NOT', 0, 0)],
        [1, evalGate('NOT', 1, 0)],
      ]
    : [
        [0, 0, evalGate(gateType, 0, 0)],
        [0, 1, evalGate(gateType, 0, 1)],
        [1, 0, evalGate(gateType, 1, 0)],
        [1, 1, evalGate(gateType, 1, 1)],
      ];

  const bin4 = decVal.toString(2).padStart(4, '0');
  const oct = decVal.toString(8);
  const hex = decVal.toString(16).toUpperCase();

  return (
    <InteractiveCardStack
      resetKey="bm103-w3"
      cards={[
        {
          id: 'w2-gates',
          badge: '1. Kart · Lojik Kapılar',
          title: 'İnteraktif Lojik Kapı ve Doğruluk Tablosu Simülatörü',
          headerRight: <SlideRefButton weekId="w3" slideNum={7} onPeekSlide={onPeekSlide} />,
          content: (
            <div>
        <div className="mb-4 flex flex-wrap justify-center gap-1.5 rounded-lg bg-[#F5ECE0] p-1.5">
          {(['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'] as GateType[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGateType(g)}
              className={`rounded-md px-3.5 py-1.5 font-mono text-xs font-bold transition-colors whitespace-nowrap ${
                gateType === g
                  ? 'bg-[#09251C] text-white'
                  : 'text-slate-700 hover:bg-white hover:text-[#09251C]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 items-center gap-6 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-2">
          <div>
            <div className="mb-3 text-sm">
              <strong>Denklem:</strong>{' '}
              <code className="rounded bg-white px-2 py-0.5 font-mono font-bold text-[#09251C]">
                {gateEquations[gateType]}
              </code>
            </div>

            <div className="mb-4 flex flex-wrap items-center justify-center sm:justify-start gap-4">
              <div>
                <div className="mb-1 text-xs font-bold text-slate-600">Giriş A</div>
                <button
                  type="button"
                  onClick={() => setGateA((v) => (v ? 0 : 1))}
                  className={`h-10 w-14 rounded-lg border-2 font-mono text-base font-extrabold transition-colors ${
                    gateA
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-[#09251C] bg-white text-[#09251C]'
                  }`}
                >
                  {gateA}
                </button>
              </div>

              {!isNot && (
                <div>
                  <div className="mb-1 text-xs font-bold text-slate-600">Giriş B</div>
                  <button
                    type="button"
                    onClick={() => setGateB((v) => (v ? 0 : 1))}
                    className={`h-10 w-14 rounded-lg border-2 font-mono text-base font-extrabold transition-colors ${
                      gateB
                        ? 'border-emerald-700 bg-emerald-700 text-white'
                        : 'border-[#09251C] bg-white text-[#09251C]'
                    }`}
                  >
                    {gateB}
                  </button>
                </div>
              )}

              <div className="pt-4 font-bold text-slate-400">→</div>

              <div>
                <div className="mb-1 text-xs font-bold text-slate-600">
                  Çıkış Z ({out ? 'AKTİF (1)' : 'PASİF (0)'})
                </div>
                <div
                  className={`inline-flex h-10 w-14 items-center justify-center rounded-lg border-2 font-mono text-base font-extrabold ${
                    out
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {out}
                </div>
              </div>
            </div>

            <svg
              data-no-card-swipe="true"
              width="250"
              height="96"
              viewBox="0 0 250 96"
              className="mx-auto sm:mx-0 h-auto max-w-full rounded-lg border border-slate-200 bg-white"
              aria-label={`${gateType} lojik kapı diyagramı`}
            >
              <line
                x1="16"
                y1="32"
                x2="72"
                y2="32"
                stroke={gateA ? '#047857' : '#64748b'}
                strokeWidth="3"
              />
              <text x="6" y="25" fontSize="12" fontWeight="bold" fill="#09251C">
                A={gateA}
              </text>
              {!isNot && (
                <>
                  <line
                    x1="16"
                    y1="64"
                    x2="72"
                    y2="64"
                    stroke={gateB ? '#047857' : '#64748b'}
                    strokeWidth="3"
                  />
                  <text x="6" y="81" fontSize="12" fontWeight="bold" fill="#09251C">
                    B={gateB}
                  </text>
                </>
              )}
              <rect
                x="72"
                y="16"
                width="96"
                height="64"
                rx="12"
                fill="#F8EADC"
                stroke="#09251C"
                strokeWidth="2.5"
              />
              <text x="120" y="53" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#09251C">
                {gateType}
              </text>
              {(gateType === 'NOT' ||
                gateType === 'NAND' ||
                gateType === 'NOR' ||
                gateType === 'XNOR') && (
                <circle cx="174" cy="48" r="5" fill="#fff" stroke="#A55704" strokeWidth="2.5" />
              )}
              <line
                x1="179"
                y1="48"
                x2="234"
                y2="48"
                stroke={out ? '#047857' : '#64748b'}
                strokeWidth="3"
              />
              <text
                x="192"
                y="38"
                fontSize="12"
                fontWeight="bold"
                fill={out ? '#047857' : '#b91c1c'}
              >
                Z={out}
              </text>
            </svg>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white font-mono text-sm tabular-nums">
              <thead>
                <tr className="bg-[#09251C] text-white">
                  <th className="border border-slate-300 px-3 py-2 text-left">A</th>
                  {!isNot && <th className="border border-slate-300 px-3 py-2 text-left">B</th>}
                  <th className="border border-slate-300 px-3 py-2 text-left">Çıkış Z</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => {
                  const match = isNot ? r[0] === gateA : r[0] === gateA && r[1] === gateB;
                  const res = isNot ? r[1] : r[2];
                  return (
                    <tr
                      key={idx}
                      className={
                        match ? 'bg-emerald-100 font-bold text-emerald-950' : 'text-slate-700'
                      }
                    >
                      <td className="border border-slate-200 px-3 py-2">{r[0]}</td>
                      {!isNot && <td className="border border-slate-200 px-3 py-2">{r[1]}</td>}
                      <td className="border border-slate-200 px-3 py-2">{res}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
            </div>
          ),
        },
        {
          id: 'w2-bases',
          badge: '2. Kart · Sayı Tabanları',
          title: 'İnteraktif Tabanlar Dönüştürücü (0–15)',
          headerRight: <SlideRefButton weekId="w3" slideNum={5} onPeekSlide={onPeekSlide} />,
          content: (

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <label className="block text-sm font-bold text-[#09251C]" htmlFor="dec-slider">
            Onluk (Decimal) Değer: <span className="font-mono text-[#A55704]">{decVal}</span> (0–15 arası)
          </label>
          <input
            id="dec-slider"
            type="range"
            min={0}
            max={15}
            value={decVal}
            onChange={(e) => setDecVal(parseInt(e.target.value, 10))}
            className="my-3 w-full max-w-md accent-[#09251C]"
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm tabular-nums">
              <span className="text-slate-600">Onluk (Base 10)</span>
              <strong className="text-[#09251C]">{decVal}</strong>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm tabular-nums">
              <span className="text-slate-600">İkilik (Base 2)</span>
              <strong className="text-[#09251C]">{bin4}</strong>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm tabular-nums">
              <span className="text-slate-600">Sekizlik / Onaltılık</span>
              <strong className="text-[#09251C]">
                {oct} / {hex}
              </strong>
            </div>
          </div>
        </div>
          ),
        },
        {
          id: 'w2-karnaugh',
          badge: '3. Kart · Boole & Karnaugh',
          title: 'Boole İndirgeme Çözüm Adımları ve Karnaugh Diyagramı',
          headerRight: <SlideRefButton weekId="w3" slideNum={20} onPeekSlide={onPeekSlide} />,
          content: (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <pre className="min-w-0 overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
{`Soru 1: ABC + ABC' + AB' + BC'
= AB(C + C') + AB' + BC'   [C+C'=1]
= AB + AB' + BC'
= A(B + B') + BC'          [B+B'=1]
= A + BC'

Soru 2: (A+B)(AC+AC'+CC') + AB + B
= (A+B)(AC+AC') + AB + B   [CC'=0]
= (A+B)A + AB + B          [A(C+C')=A]
= A + AB + AB + B          [A.A=A]
= A(1 + B) + B = A + B`}
          </pre>
          <pre className="min-w-0 overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
{`Soru 3 İspat: A + A'B = A + B
= (A + AB) + A'B           [Yutma: A=A+AB]
= A + B(A + A')            [A+A'=1]
= A + B

Karnaugh Örneği (Sayfa 35):
F(x,y,z) = x'yz' + x'yz + xy'z' + xy'z
- Grup 1 (m3, m2): x'yz + x'yz' → x'y
- Grup 2 (m4, m5): xy'z' + xy'z → xy'
Sonuç: F(x,y,z) = x'y + xy'`}
          </pre>
        </div>
          ),
        },
      ]}
    />
  );
};

// ============================================================================
// HAFTA 3: ALGORİTMALAR, AKIŞ ŞEMALARI VE SÖZDE KOD
// ============================================================================
const LabW3: React.FC<{ onPeekSlide: (w: string, s: number) => void }> = ({ onPeekSlide }) => {
  const [algoExample, setAlgoExample] = useState<'sum20' | 'fact' | 'euclid'>('sum20');
  const [algoStep, setAlgoStep] = useState<number>(0);

  const traces: Record<'sum20' | 'fact' | 'euclid', { title: string; slide: number; steps: string[] }> = {
    sum20: {
      title: '1–20 Arası Tamsayıların Toplamı (Sayfa 19)',
      slide: 19,
      steps: [
        'Adım 1: BAŞLA',
        'Adım 2: Sayac = 0, Toplam = 0',
        'Adım 3: Sayac = Sayac + 1 (Örn: 1)',
        'Adım 4: EĞER Sayac > 20 İSE GİT 7 (1 > 20 Hayır)',
        'Adım 5: Toplam = Toplam + Sayac (0 + 1 = 1)',
        'Adım 6: GİT 3 (Sayac 21 olana kadar döner; Toplam = 210)',
        'Adım 7: YAZ "1-20 Arası Sayıların Toplamı=", Toplam',
        'Adım 8: BİTİR',
      ],
    },
    fact: {
      title: 'N! Faktöriyel Sözde Kodu (Örnek N = 4, Sayfa 24)',
      slide: 24,
      steps: [
        '1. BAŞLA',
        '2. N al → N = 4',
        '3. FAKT ← 1, i ← 1',
        '5–7. WHILE i ≤ N (i=1): FAKT ← 1*1=1, i ← 2',
        '5–7. WHILE i ≤ N (i=2): FAKT ← 1*2=2, i ← 3',
        '5–7. WHILE i ≤ N (i=3): FAKT ← 2*3=6, i ← 4',
        '5–7. WHILE i ≤ N (i=4): FAKT ← 6*4=24, i ← 5 (Döngü biter)',
        '9–10. YAZ FAKT (24) → BİTİR',
      ],
    },
    euclid: {
      title: "Euclid's Algoritması (Örnek m = 48, n = 18, Sayfa 26)",
      slide: 26,
      steps: [
        'Başlangıç: m = 48, n = 18',
        'while n ≠ 0 (18 ≠ 0): r ← 48 mod 18 = 12; m ← 18; n ← 12',
        'while n ≠ 0 (12 ≠ 0): r ← 18 mod 12 = 6; m ← 12; n ← 6',
        'while n ≠ 0 (6 ≠ 0): r ← 12 mod 6 = 0; m ← 6; n ← 0',
        'n = 0 olduğu için döngü sonlanır → return m (6)',
      ],
    },
  };

  const tr = traces[algoExample];
  const safeStep = Math.min(algoStep, tr.steps.length - 1);

  return (
    <InteractiveCardStack
      resetKey="bm103-w4"
      cards={[
        {
          id: 'w3-symbols',
          badge: '1. Kart · Akış Sembolleri',
          title: 'Akış Şeması 8 Standart Sembolü',
          headerRight: <SlideRefButton weekId="w4" slideNum={9} onPeekSlide={onPeekSlide} />,
          content: (

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="min-w-0 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#09251C] text-white">
                  <th className="border border-slate-300 px-3 py-2 text-left">Sembol Adı</th>
                  <th className="border border-slate-300 px-3 py-2 text-left">İşlevi (Sayfa 9)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Uçbirim (Terminal)</td>
                  <td className="border border-slate-200 px-3 py-2">İşlemin ya da programın başlayacağı ve sonlanacağı kısmı belirtir.</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-semibold">İşlem (Process)</td>
                  <td className="border border-slate-200 px-3 py-2">İşlemcinin ya da belleğin içerisinde gerçekleşecek herhangi bir tipteki işlemi belirtir.</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Girdi / Çıktı (I/O)</td>
                  <td className="border border-slate-200 px-3 py-2">Bilgisayarın veri alacağını ya da çıktı vereceğini belirtir.</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Karar (Decision)</td>
                  <td className="border border-slate-200 px-3 py-2">İkili sistemde cevap verilebilecek sorular (Evet/Hayır, Doğru/Yanlış).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="min-w-0 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#09251C] text-white">
                  <th className="border border-slate-300 px-3 py-2 text-left">Sembol Adı</th>
                  <th className="border border-slate-300 px-3 py-2 text-left">İşlevi (Sayfa 9)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Bağlaç (Connector)</td>
                  <td className="border border-slate-200 px-3 py-2">Çizgiler kesişmeksizin akış diyagramı hazırlanmasını sağlar.</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Belirlenmiş Eylem</td>
                  <td className="border border-slate-200 px-3 py-2">Önceden tanımlanmış eylem/fonksiyonların kullanılacağını belirtir (subroutine).</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Belge (Document)</td>
                  <td className="border border-slate-200 px-3 py-2">Bir belgenin girdi olarak alındığını ya da çıktı olarak verildiğini belirtir.</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Akış Çizgileri</td>
                  <td className="border border-slate-200 px-3 py-2">Akış yönünü gösterir.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
          ),
        },
        {
          id: 'w3-algo-tracer',
          badge: '2. Kart · Algoritma İzleyici',
          title: 'İnteraktif Algoritma Adım İzleyici',
          headerRight: <SlideRefButton weekId="w4" slideNum={tr.slide} onPeekSlide={onPeekSlide} />,
          content: (
            <div>
        <div className="mb-4 flex flex-wrap justify-center gap-1.5 rounded-lg bg-[#F5ECE0] p-1.5">
          {[
            { id: 'sum20', label: '1–20 Toplamı' },
            { id: 'fact', label: 'N! Faktöriyel' },
            { id: 'euclid', label: 'Euclid Algoritması' },
          ].map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => {
                setAlgoExample(ex.id as 'sum20' | 'fact' | 'euclid');
                setAlgoStep(0);
              }}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                algoExample === ex.id
                  ? 'bg-white text-[#09251C] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {ex.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="mb-3 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3">
            <strong className="text-center sm:text-left text-sm text-[#09251C]">{tr.title}</strong>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setAlgoStep((s) => Math.max(0, s - 1))}
                disabled={safeStep === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Geri
              </button>
              <button
                type="button"
                onClick={() => setAlgoStep((s) => (s + 1) % tr.steps.length)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#09251C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0f3a2c] whitespace-nowrap"
              >
                Sonraki Adım
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setAlgoStep(0)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Sıfırla
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            {tr.steps.map((stepText, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setAlgoStep(idx)}
                className={`block w-full rounded-lg border px-3.5 py-2 text-left font-mono text-xs transition-colors ${
                  idx === safeStep
                    ? 'border-[#09251C] bg-[#09251C] font-bold text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {idx === safeStep ? '▶ ' : ''}
                {stepText}
              </button>
            ))}
          </div>
        </div>
            </div>
          ),
        },
      ]}
    />
  );
};

// ============================================================================
// HAFTA 4: PROGRAMLAMA DİLLERİ VE OOP
// ============================================================================
const LabW4: React.FC<{ onPeekSlide: (w: string, s: number) => void }> = ({ onPeekSlide }) => {
  const [paradigm, setParadigm] = useState<'emirsel' | 'bildirimsel' | 'fonksiyonel' | 'oop'>('emirsel');
  const [oopLog, setOopLog] = useState<string>('Yukarıdaki sınıf metot veya alan erişim butonlarından birini deneyin.');

  const pCodes = {
    emirsel: {
      title: 'Emirsel (Nasıl yapılacağını adım adım söyle)',
      code: 'int t = 0;\nfor (int i = 1; i <= 5; i++)\n    t = t + i;',
    },
    bildirimsel: {
      title: 'Bildirimsel (Ne istediğini söyle, nasılını sistem bulsun)',
      code: 'SELECT SUM(sayi)\nFROM Sayilar\nWHERE sayi <= 5;',
    },
    fonksiyonel: {
      title: 'Fonksiyonel (Programı fonksiyonların birleşimi olarak kur)',
      code: '(reduce + (range 1 6))\n// LISP ailesi',
    },
    oop: {
      title: 'Nesne Yönelimli (Veri ve davranışı nesnelerde topla)',
      code: 'Sayac s = new Sayac(1, 5);\nint t = s.topla();',
    },
  };

  const pc = pCodes[paradigm];

  return (
    <InteractiveCardStack
      resetKey="bm103-w6"
      cards={[
        {
          id: 'w4-paradigms',
          badge: '1. Kart · Paradigmalar',
          title: "Aynı Problem (1'den 5'e Toplam), 4 Farklı Paradigma",
          headerRight: <SlideRefButton weekId="w6" slideNum={17} onPeekSlide={onPeekSlide} />,
          content: (
            <div>
        <div className="mb-4 flex flex-wrap justify-center gap-1.5 rounded-lg bg-[#F5ECE0] p-1.5">
          {[
            { id: 'emirsel', label: 'Emirsel' },
            { id: 'bildirimsel', label: 'Bildirimsel (SQL)' },
            { id: 'fonksiyonel', label: 'Fonksiyonel (LISP)' },
            { id: 'oop', label: 'Nesne Yönelimli' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setParadigm(p.id as 'emirsel' | 'bildirimsel' | 'fonksiyonel' | 'oop')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                paradigm === p.id
                  ? 'bg-white text-[#09251C] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="mb-2 text-sm font-bold text-[#09251C]">{pc.title}</div>
          <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
            {pc.code}
          </pre>
        </div>
            </div>
          ),
        },
        {
          id: 'w4-journey',
          badge: '2. Kart · Derleme & Java',
          title: 'Bir Programın Yolculuğu ve Hibrit Java Akışı',
          headerRight: <SlideRefButton weekId="w6" slideNum={35} onPeekSlide={onPeekSlide} />,
          content: (

        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
              Derlenen Programın Yolculuğu (Sayfa 37)
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-lg bg-[#09251C] px-3 py-1.5 text-white">1. Editör (toplama.c)</span>
              <span className="text-slate-400">→</span>
              <span className="rounded-lg bg-[#09251C] px-3 py-1.5 text-white">2. Derleyici (toplama.o)</span>
              <span className="text-slate-400">→</span>
              <span className="rounded-lg bg-[#09251C] px-3 py-1.5 text-white">3. Bağlayıcı / Linker (+ Kütüphane) → toplama.exe</span>
              <span className="text-slate-400">→</span>
              <span className="rounded-lg bg-[#09251C] px-3 py-1.5 text-white">4. Hata Ayıklayıcı (Debugger)</span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <div className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
              Hibrit Gerçekleştirim — Java Örneği (Sayfa 35)
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-800">
              <span className="rounded-lg border border-slate-300 bg-white px-3 py-1.5">Merhaba.java</span>
              <span className="text-slate-400">→</span>
              <span className="rounded-lg border border-slate-300 bg-white px-3 py-1.5">javac (derleyici)</span>
              <span className="text-slate-400">→</span>
              <span className="rounded-lg border border-slate-300 bg-white px-3 py-1.5">Merhaba.class (bytecode)</span>
              <span className="text-slate-400">→</span>
              <span className="rounded-lg border border-slate-300 bg-white px-3 py-1.5">JVM (yorumlayıcı + JIT)</span>
              <span className="text-slate-400">→</span>
              <span className="rounded-lg border border-slate-300 bg-white px-3 py-1.5">Windows / Linux / macOS</span>
            </div>
          </div>
        </div>
          ),
        },
        {
          id: 'w4-oop',
          badge: '3. Kart · OOP Lab',
          title: 'İnteraktif OOP Laboratuvarı: Kapsülleme ve Çok Biçimlilik',
          headerRight: <SlideRefButton weekId="w6" slideNum={45} onPeekSlide={onPeekSlide} />,
          content: (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() =>
                setOopLog(
                  'HATA (Sayfa 45): laser1.RemainingPower = 999; → private alana yalnızca LaserClass içinden erişilebilir!'
                )
              }
              className="max-w-full rounded-lg bg-red-700 px-3.5 py-2 text-left font-mono text-xs font-bold text-white transition-colors hover:bg-red-800 sm:whitespace-nowrap"
            >
              laser1.RemainingPower = 999;
            </button>
            <button
              type="button"
              onClick={() =>
                setOopLog(
                  'GEÇERLİ (Sayfa 45): laser1.fire(); → public metot çağrıldı; güç yalnızca sınıfın kendi metotlarıyla değişebilir.'
                )
              }
              className="rounded-lg bg-emerald-700 px-3.5 py-2 font-mono text-xs font-bold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
            >
              laser1.fire();
            </button>
            <button
              type="button"
              onClick={() =>
                setOopLog(
                  'Çok Biçimlilik (Sayfa 47): for (Animal a : hayvanlar) a.makeSound(); → Dog: "Hav hav!" | Cat: "Miyav!" (Doğru davranışı nesnenin kendisi seçer).'
                )
              }
              className="rounded-lg bg-[#09251C] px-3.5 py-2 font-mono text-xs font-bold text-white transition-colors hover:bg-[#0f3a2c] whitespace-nowrap"
            >
              hayvanlar.makeSound();
            </button>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800">
            {oopLog}
          </div>
        </div>
          ),
        },
      ]}
    />
  );
};

// ============================================================================
// HAFTA 5: İŞLETİM SİSTEMLERİ
// ============================================================================
type ProcState = 'hazir' | 'calisir' | 'askida' | 'sonlan';

const LabW5: React.FC<{ onPeekSlide: (w: string, s: number) => void }> = ({ onPeekSlide }) => {
  const [procState, setProcState] = useState<ProcState>('hazir');
  const [procLog, setProcLog] = useState<string>('Program başlatıldı → Hazır havuzuna alındı.');

  const nodes: Array<{ id: ProcState; label: string }> = [
    { id: 'hazir', label: 'HAZIR' },
    { id: 'calisir', label: 'ÇALIŞIR' },
    { id: 'askida', label: 'ASKIDA' },
    { id: 'sonlan', label: 'SONLAN' },
  ];

  return (
    <InteractiveCardStack
      resetKey="bm103-w5"
      cards={[
        {
          id: 'w5-process',
          badge: '1. Kart · Proses Modeli',
          title: 'İnteraktif Proses Durum Modeli Simülatörü',
          headerRight: <SlideRefButton weekId="w5" slideNum={35} onPeekSlide={onPeekSlide} />,
          content: (

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="mb-5 flex flex-wrap justify-center gap-3">
            {nodes.map((node) => {
              const active = procState === node.id;
              let activeClass = 'border-slate-300 bg-white text-slate-700';
              if (active) {
                if (node.id === 'askida') activeClass = 'border-amber-700 bg-amber-600 text-white';
                else if (node.id === 'sonlan') activeClass = 'border-red-700 bg-red-700 text-white';
                else activeClass = 'border-emerald-700 bg-emerald-700 text-white';
              }
              return (
                <div
                  key={node.id}
                  className={`rounded-xl border-2 px-6 py-3 text-sm font-extrabold transition-colors ${activeClass}`}
                >
                  {node.label}
                  {active ? ' (AKTİF)' : ''}
                </div>
              );
            })}
          </div>

          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              disabled={procState !== 'hazir'}
              onClick={() => {
                setProcState('calisir');
                setProcLog("3. Prosesin tekrar sırası gelmiş, CPU'yu kullanabilir (Hazır → Çalışır).");
              }}
              className="rounded-lg bg-[#09251C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              3: Sırası Geldi (Hazır → Çalışır)
            </button>
            <button
              type="button"
              disabled={procState !== 'calisir'}
              onClick={() => {
                setProcState('hazir');
                setProcLog("2. Prosesin CPU'yu kullanma süresi dolmuş, sıra başka prosesin olabilir (Çalışır → Hazır).");
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              2: Süre Doldu (Çalışır → Hazır)
            </button>
            <button
              type="button"
              disabled={procState !== 'calisir'}
              onClick={() => {
                setProcState('askida');
                setProcLog('1. Olay beklemeye geç — örn. veri beklemek (Çalışır → Askıda).');
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              1: Olay Bekle (Çalışır → Askıda)
            </button>
            <button
              type="button"
              disabled={procState !== 'askida'}
              onClick={() => {
                setProcState('hazir');
                setProcLog('4. Beklenen olay gerçekleşir, proses çalışmaya hazır (Askıda → Hazır).');
              }}
              className="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              4: Olay Gerçekleşti (Askıda → Hazır)
            </button>
            <button
              type="button"
              disabled={procState !== 'calisir'}
              onClick={() => {
                setProcState('sonlan');
                setProcLog('Süreç bitti, zamanlayıcı süreç tablosundan kaldırdı (Çalışır → Sonlan).');
              }}
              className="rounded-lg bg-red-700 px-3 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              Sonlandır (Çalışır → Sonlan)
            </button>
            <button
              type="button"
              onClick={() => {
                setProcState('hazir');
                setProcLog('Yeni süreç başlatıldı → Hazır havuzuna alındı.');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Yeniden Başlat
            </button>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-800">
            {procLog}
          </div>
        </div>
          ),
        },
        {
          id: 'w5-deadlock',
          badge: '2. Kart · Deadlock',
          title: 'Yarış Yönetimi ve Kilitlenme (Deadlock — Coffman Koşulları)',
          headerRight: <SlideRefButton weekId="w5" slideNum={42} onPeekSlide={onPeekSlide} />,
          content: (

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <div className="mb-2 text-sm font-bold text-[#09251C]">
              4 Coffman Koşulu (Hepsi aynı anda oluşursa Deadlock meydana gelir):
            </div>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Mutual exclusion:</strong> Bazı kaynaklar yalnızca bir işlem tarafından aynı anda kullanılabilir.
              </li>
              <li>
                <strong>Hold and wait:</strong> Bir işlem en az bir kaynağı kullanırken, başka bir kaynağın serbest kalmasını bekler.
              </li>
              <li>
                <strong>No preemption:</strong> İşlem tuttuğu kaynakları zorla bırakamaz, ancak kendi isteğiyle bırakabilir.
              </li>
              <li>
                <strong>Circular wait:</strong> İşlemler arasında dairesel bir bekleme zinciri oluşur.
              </li>
            </ol>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-sm font-bold text-[#09251C]">Sayfa 43 Kilitlenme Senaryosu</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              <li>
                <strong>Resource 1</strong> → <em>Assigned to</em> → <strong>Process 1</strong>
              </li>
              <li>
                <strong>Process 1</strong> → <em>Waiting For</em> → <strong>Resource 2</strong>
              </li>
              <li>
                <strong>Resource 2</strong> → <em>Assigned to</em> → <strong>Process 2</strong>
              </li>
              <li>
                <strong>Process 2</strong> → <em>Waiting For</em> → <strong>Resource 1</strong>
              </li>
            </ul>
            <p className="mt-3 text-sm font-bold text-red-700">
              Sonuç: Dairesel bekleme zinciri nedeniyle iki işlem de süresiz bloke olur (Kilitlenme).
            </p>
          </div>
        </div>
          ),
        },
      ]}
    />
  );
};

// ============================================================================
// HAFTA 6: MİKROİŞLEMCİLER & EK-C SANAL MAKİNE
// ============================================================================
const LabW6: React.FC<{ onPeekSlide: (w: string, s: number) => void }> = ({ onPeekSlide }) => {
  const [vmStep, setVmStep] = useState<number>(0);
  const [vm6C, setVm6C] = useState<number>(5);
  const [vm6D, setVm6D] = useState<number>(7);
  const [busMode, setBusMode] = useState<string>('Anlık');

  const h = (n: number) => (n & 0xff).toString(16).toUpperCase().padStart(2, '0');
  const sum = (vm6C + vm6D) & 0xff;

  const vmSteps = [
    {
      pc: 'A0',
      ir: '----',
      r5: '00',
      r6: '00',
      r0: '00',
      m6e: '00',
      desc: 'Başlangıç: Program A0 adresinden başlayarak belleğe yerleştirildi. PC = A0.',
    },
    {
      pc: 'A2',
      ir: '156C',
      r5: h(vm6C),
      r6: '00',
      r0: '00',
      m6e: '00',
      desc: `Adım 1 (Getir→Çöz→Yürüt): 156C IR'ye alınır, PC=A2 olur. 6C hücresindeki ${vm6C} (0x${h(vm6C)}) yazmaç 5'e yüklenir.`,
    },
    {
      pc: 'A4',
      ir: '166D',
      r5: h(vm6C),
      r6: h(vm6D),
      r0: '00',
      m6e: '00',
      desc: `Adım 2: 166D IR'ye alınır, PC=A4 olur. 6D hücresindeki ${vm6D} (0x${h(vm6D)}) yazmaç 6'ya yüklenir.`,
    },
    {
      pc: 'A6',
      ir: '5056',
      r5: h(vm6C),
      r6: h(vm6D),
      r0: h(sum),
      m6e: '00',
      desc: `Adım 3: 5056 IR'ye alınır, PC=A6 olur. ALU R5 ve R6'yı toplar, sonucu (${sum} = 0x${h(sum)}) yazmaç 0'a yazar.`,
    },
    {
      pc: 'A8',
      ir: '306E',
      r5: h(vm6C),
      r6: h(vm6D),
      r0: h(sum),
      m6e: h(sum),
      desc: "Adım 4: 306E IR'ye alınır, PC=A8 olur. Yazmaç 0'ın içeriği 6E bellek hücresine kaydedilir.",
    },
    {
      pc: 'AA',
      ir: 'C000',
      r5: h(vm6C),
      r6: h(vm6D),
      r0: h(sum),
      m6e: h(sum),
      desc: 'Adım 5: C000 IR\'ye alınır, PC=AA olur. HALT — Program yürütülmesi durdurulur.',
    },
  ];

  const cur = vmSteps[vmStep];

  const addrModes: Record<string, { cmd: string; desc: string }> = {
    Anlık: { cmd: 'MOV CL, 16h', desc: "Sabit değer doğrudan CL'ye yazılır" },
    Doğrudan: { cmd: 'MOV AX, [1000]', desc: "1000 adresindeki veri AX'e alınır" },
    Dolaylı: { cmd: 'MOV AX, [SI]', desc: 'Adres SI kaydedicisinden okunur' },
    Kaydedici: { cmd: 'MOV AL, BL', desc: 'İki kaydedici arasında aktarım' },
    İndisli: { cmd: 'MOV AX, [SI+4]', desc: "SI'daki adrese 4 eklenir" },
  };

  return (
    <InteractiveCardStack
      resetKey="bm103-w7"
      cards={[
        {
          id: 'w6-vm',
          badge: '1. Kart · Sanal Makine',
          title: 'İnteraktif Sanal Makine (Ek-C) Çalıştırıcısı',
          subtitle: "Sayfa 40–42'deki toplama programını (156C, 166D, 5056, 306E, C000) adım adım çalıştırın.",
          headerRight: <SlideRefButton weekId="w7" slideNum={40} onPeekSlide={onPeekSlide} />,
          content: (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-4">
            <label className="text-xs font-bold text-slate-700">
              Hücre [6C]:
              <input
                type="number"
                min={0}
                max={127}
                value={vm6C}
                onChange={(e) => setVm6C(Math.max(0, Math.min(127, parseInt(e.target.value, 10) || 0)))}
                className="ml-2 w-20 rounded border border-slate-300 bg-white px-2 py-1 font-mono text-sm"
              />
            </label>
            <label className="text-xs font-bold text-slate-700">
              Hücre [6D]:
              <input
                type="number"
                min={0}
                max={127}
                value={vm6D}
                onChange={(e) => setVm6D(Math.max(0, Math.min(127, parseInt(e.target.value, 10) || 0)))}
                className="ml-2 w-20 rounded border border-slate-300 bg-white px-2 py-1 font-mono text-sm"
              />
            </label>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setVmStep(0)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Sıfırla
              </button>
              <button
                type="button"
                onClick={() => setVmStep((s) => Math.min(5, s + 1))}
                disabled={vmStep >= 5}
                className="inline-flex items-center gap-1 rounded-lg bg-[#09251C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0f3a2c] disabled:opacity-40 whitespace-nowrap"
              >
                Sonraki Döngü Adımı
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setVmStep(5)}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" />
                Sonuna Git
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-lg border border-amber-400 bg-amber-50 px-3 py-2 font-mono text-xs font-bold">
                <span>PC (Program Sayacı)</span>
                <span>{cur.pc}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-amber-400 bg-amber-50 px-3 py-2 font-mono text-xs font-bold">
                <span>IR (Komut Yazmacı)</span>
                <span>{cur.ir}</span>
              </div>
              <div
                className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-xs ${
                  vmStep === 1 ? 'border-amber-400 bg-amber-50 font-bold' : 'border-slate-200 bg-white'
                }`}
              >
                <span>Yazmaç 5 (R5)</span>
                <span>0x{cur.r5}</span>
              </div>
              <div
                className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-xs ${
                  vmStep === 2 ? 'border-amber-400 bg-amber-50 font-bold' : 'border-slate-200 bg-white'
                }`}
              >
                <span>Yazmaç 6 (R6)</span>
                <span>0x{cur.r6}</span>
              </div>
              <div
                className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-xs ${
                  vmStep === 3 ? 'border-amber-400 bg-amber-50 font-bold' : 'border-slate-200 bg-white'
                }`}
              >
                <span>Yazmaç 0 (R0)</span>
                <span>0x{cur.r0}</span>
              </div>
              <div
                className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-xs ${
                  vmStep >= 4 ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-950' : 'border-slate-200 bg-white'
                }`}
              >
                <span>Bellek [6E]</span>
                <span>
                  0x{cur.m6e} ({parseInt(cur.m6e, 16)})
                </span>
              </div>
            </div>

            <div className="min-w-0 overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
              <div className={vmStep === 1 ? 'font-bold text-amber-300' : ''}>
                A0-A1: 15 6C {vmStep === 1 ? '◀ Yürütülüyor (LOAD R5, [6C])' : ''}
              </div>
              <div className={vmStep === 2 ? 'font-bold text-amber-300' : ''}>
                A2-A3: 16 6D {vmStep === 2 ? '◀ Yürütülüyor (LOAD R6, [6D])' : ''}
              </div>
              <div className={vmStep === 3 ? 'font-bold text-amber-300' : ''}>
                A4-A5: 50 56 {vmStep === 3 ? '◀ Yürütülüyor (ADD R0, R5, R6)' : ''}
              </div>
              <div className={vmStep === 4 ? 'font-bold text-amber-300' : ''}>
                A6-A7: 30 6E {vmStep === 4 ? '◀ Yürütülüyor (STORE R0, [6E])' : ''}
              </div>
              <div className={vmStep === 5 ? 'font-bold text-emerald-300' : ''}>
                A8-A9: C0 00 {vmStep === 5 ? '◀ HALT (Dur)' : ''}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800">
            {cur.desc}
          </div>
        </div>
          ),
        },
        {
          id: 'w6-addr',
          badge: '2. Kart · Adresleme',
          title: 'Adresleme Modları Gezgini',
          headerRight: <SlideRefButton weekId="w7" slideNum={20} onPeekSlide={onPeekSlide} />,
          content: (
            <div>
        <div className="mb-4 flex flex-wrap justify-center gap-1.5 rounded-lg bg-[#F5ECE0] p-1.5">
          {Object.keys(addrModes).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setBusMode(m)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                busMode === m
                  ? 'bg-white text-[#09251C] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 text-sm">
          <strong className="text-[#09251C]">{busMode} Adresleme:</strong>{' '}
          <code className="mx-1 rounded bg-white px-2 py-0.5 font-mono font-bold text-[#A55704]">
            {addrModes[busMode].cmd}
          </code>{' '}
          — {addrModes[busMode].desc}
        </div>
            </div>
          ),
        },
      ]}
    />
  );
};

// ============================================================================
// HAFTA 8: BİLGİSAYAR AĞLARI
// ============================================================================
const LabW8: React.FC<{ onPeekSlide: (w: string, s: number) => void }> = ({ onPeekSlide }) => {
  const [selectedTopo, setSelectedTopo] = useState<'Bus' | 'Ring' | 'Star' | 'Tree' | 'Mesh'>('Star');
  const [meshNodes, setMeshNodes] = useState<number>(6);
  const [selectedDevice, setSelectedDevice] = useState<
    'NIC' | 'Repeater' | 'Hub' | 'Bridge' | 'Switch' | 'Router' | 'Modem'
  >('Switch');
  const [dnsStep, setDnsStep] = useState<number>(0);

  const topologies: Record<
    'Bus' | 'Ring' | 'Star' | 'Tree' | 'Mesh',
    {
      trName: string;
      cableCost: string;
      singleFault: string;
      pros: string;
      cons: string;
      usage: string;
    }
  > = {
    Bus: {
      trName: 'Doğrusal (Bus)',
      cableCost: 'Çok az kablo · Düşük maliyet',
      singleFault: 'Tek cihaz arızası etkilemez; ANA KABLO koparsa tüm ağ çöker',
      pros: 'Kurulumu basit ve ekonomik, cihaz ekle/çıkar kolay',
      cons: 'Aynı anda 1 gönderim, düşük performans, zayıf güvenlik',
      usage: 'Eski Ethernet ağları, basit hat yapıları',
    },
    Ring: {
      trName: 'Halka (Ring / Token Ring)',
      cableCost: 'Orta/yüksek kablo',
      singleFault: 'Tekli halkada 1 cihaz arızası ağı bozabilir (çift yönlüde aşılır)',
      pros: 'Tüm düğümler eşit yetkili, sunucusuz, yeni cihaz performansı az etkiler',
      cons: 'Veri diğer cihazlardan geçer, jeton (token) bekleme gecikmesi',
      usage: 'Token Ring, FDDI fiber halkalar',
    },
    Star: {
      trName: 'Yıldız (Star)',
      cableCost: 'Fazla kablo · Orta maliyet',
      singleFault: 'Tek uç arızası ağı etkilemez; MERKEZ (Switch/Hub) çökerse ağ çöker',
      pros: 'Switch ile hızlı/güvenli, eşzamanlı çok iletişim, arıza tespiti kolay',
      cons: 'Merkezi cihaza bağımlılık, merkez-uç kablo uzunluğu fazla',
      usage: 'Günümüz ev, okul ve ofis LAN ağları (en yaygın)',
    },
    Tree: {
      trName: 'Ağaç (Tree / Hiyerarşik)',
      cableCost: 'Karmaşık ve fazla kablolama',
      singleFault: 'Kök (root) arızası tüm alt dalları etkiler',
      pros: 'Kolay genişler, bölümler/departmanlar mantıksal ayrılır',
      cons: 'Üst katmanlarda trafik yoğunlaşır, büyük ağlarda yönetimi zorlaşır',
      usage: 'Büyük kampüsler ve kurumsal omurga ağları',
    },
    Mesh: {
      trName: 'Örgü (Full / Hibrit Mesh)',
      cableCost: 'Çok yüksek kablo · n(n−1)/2 tam bağlantı',
      singleFault: 'En dayanıklı yapı; bir bağlantı kopsa alternatif yoldan devam eder',
      pros: 'Yüksek yedeklilik, darboğaz yok, gizlilik/güvenlik yüksek',
      cons: 'Tam örgüde kablolama ve port maliyeti aşırı büyür (10 düğüm → 45 kablo)',
      usage: 'WAN omurgaları, banka merkezleri (kısmi/hibrit örgü)',
    },
  };

  const devices: Record<
    'NIC' | 'Repeater' | 'Hub' | 'Bridge' | 'Switch' | 'Router' | 'Modem',
    { layerScope: string; looksAt: string; action: string; note: string }
  > = {
    NIC: {
      layerScope: 'Ağ Kartı (RJ-45 / Wi-Fi)',
      looksAt: 'Kendi 48-bit MAC adresi',
      action: 'Bilgisayarı fiziksel ağ ortamına bağlar.',
      note: 'İlk 24 bit üretici (OUI), son 24 bit cihaza özgüdür.',
    },
    Repeater: {
      layerScope: 'Tekrarlayıcı (Fiziksel)',
      looksAt: 'Hiçbir adrese bakmaz',
      action: 'Zayıflayan sinyali alıp güçlendirerek yeniden iletir.',
      note: 'Paket filtrelemesi veya yönlendirme yapmaz.',
    },
    Hub: {
      layerScope: 'Dağıtıcı (Çoklu Repeater)',
      looksAt: 'Hiçbir adrese bakmaz',
      action: 'Bir porttan gelen veriyi diğer TÜM portlara kopyalar.',
      note: 'Aynı anda tek iletim olur; çarpışma (CSMA/CD) olasılığı yüksektir.',
    },
    Bridge: {
      layerScope: 'Köprü',
      looksAt: 'MAC adresi',
      action: 'İki benzer LAN’ı bağlar; yalnızca karşı tarafa geçmesi gereken trafiği filtreler.',
      note: 'Switch’in temel çalışma mantığının öncüsüdür.',
    },
    Switch: {
      layerScope: 'Anahtar (Yerel Ağ Merkezi)',
      looksAt: 'MAC adres tablosu',
      action: 'Gelen çerçeveyi tüm portlara değil yalnızca hedef MAC portuna iletir.',
      note: 'Eşzamanlı çok iletişime izin verir; full-duplex ağda çarpışma olmaz.',
    },
    Router: {
      layerScope: 'Yönlendirici (Ağlar Arası)',
      looksAt: 'IP adresi (İletim Tablosu)',
      action: 'Farklı ağları (LAN–WAN) bağlar; LAN kurar, DHCP dağıtır, NAT ve yönlendirme yapar.',
      note: 'Evdeki 192.168.1.x cihazlarını tek public IP ile İnternet’e çıkarır.',
    },
    Modem: {
      layerScope: 'MOdulator / DEModulator',
      looksAt: 'Sinyal ↔ Dijital veri',
      action: 'Dijital veriyi telefon (ADSL), fiber (ONT), kablo, uydu veya 4G/5G sinyaline çevirir.',
      note: 'Modülasyon (veri→sinyal) ve Demodülasyon (sinyal→veri) yapar.',
    },
  };

  const dnsSteps = [
    {
      title: '1. Kullanıcı İsteği',
      detail: 'Tarayıcıya "www.hosting.com.tr" yazılır; yerel önbellekte IP yoksa DNS çözümleyicisine (Resolver) başvurulur.',
    },
    {
      title: '2. Resolver → Kök (Root) Sunucu',
      detail: 'İSS veya ağın DNS Çözümleyicisi, dünyanın temel kök (Root) sunucusuna ".tr" alanının nerede olduğunu sorar.',
    },
    {
      title: '3. Root → TLD Yönlendirmesi',
      detail: 'Kök sunucu IP’yi bilmez; ".tr" / ".com.tr" uzantısından sorumlu Üst Düzey Alan Adı (TLD) sunucusunun adresini verir.',
    },
    {
      title: '4. Resolver → TLD Sunucusu',
      detail: 'Çözümleyici bu kez TLD sunucusuna "hosting.com.tr" yetkili sunucusunu sorar.',
    },
    {
      title: '5. TLD → Yetkili (Authoritative) Sunucu',
      detail: 'TLD sunucusu, "hosting.com.tr" alan adının gerçek kayıtlarını tutan Yetkili Ad Sunucusu adresini bildirir.',
    },
    {
      title: '6. Yetkili Sunucu → Kesin IP Cevabı',
      detail: 'Çözümleyici Yetkili Sunucu’ya sorar ve kesin IP adresi (ör. 185.87.252.100) geri döner.',
    },
    {
      title: '7. Tarayıcıya Dönüş & Bağlantı',
      detail: 'Resolver IP’yi tarayıcıya iletir ve önbelleğe alır; tarayıcı 185.87.252.100 üzerinden web sayfasını ister.',
    },
  ];

  const meshLinks = (meshNodes * (meshNodes - 1)) / 2;
  const activeTopo = topologies[selectedTopo];
  const activeDev = devices[selectedDevice];

  return (
    <InteractiveCardStack
      resetKey="bm103-w8"
      cards={[
        {
          id: 'w8-topo',
          badge: '1. Kart · Topoloji & Mesh Hesabı',
          title: 'Ağ Topolojileri ve Tam Örgü (Mesh) Bağlantı Hesaplayıcı',
          headerRight: <SlideRefButton weekId="w8" slideNum={19} onPeekSlide={onPeekSlide} />,
          content: (
            <div className="space-y-5">
              <div className="flex flex-wrap justify-center gap-1.5 rounded-lg bg-[#F5ECE0] p-1.5">
                {(['Bus', 'Ring', 'Star', 'Tree', 'Mesh'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTopo(t)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      selectedTopo === t
                        ? 'bg-[#09251C] text-[#F8EADC] shadow-sm'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 space-y-2.5 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <strong className="text-base text-[#09251C]">{activeTopo.trName} Topolojisi</strong>
                  <span className="rounded bg-[#F8EADC] px-2.5 py-0.5 text-xs font-bold text-[#A55704]">
                    {activeTopo.cableCost}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs leading-relaxed">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 text-emerald-950">
                    <span className="font-bold">Avantaj:</span> {activeTopo.pros}
                  </div>
                  <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 text-rose-950">
                    <span className="font-bold">Dezavantaj:</span> {activeTopo.cons}
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-800">
                    <span className="font-bold text-[#09251C]">Arıza Etkisi:</span> {activeTopo.singleFault}
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-800">
                    <span className="font-bold text-[#A55704]">Tipik Kullanım:</span> {activeTopo.usage}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#09251C]/15 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-[#A55704]">
                      Tam Örgü (Full Mesh) Formülü: n(n−1) / 2
                    </div>
                    <div className="text-sm font-bold text-[#09251C]">
                      Düğüm Sayısı (n): <span className="font-mono text-[#A55704]">{meshNodes}</span>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#09251C] px-4 py-2 text-center text-[#F8EADC]">
                    <div className="text-[10px] uppercase tracking-wide text-[#F3D2AF]">Gerekli Kablo / Hat</div>
                    <div className="font-mono text-xl font-extrabold tabular-nums">
                      {meshNodes}×{meshNodes - 1}/2 = {meshLinks}
                    </div>
                  </div>
                </div>
                <input
                  type="range"
                  min={3}
                  max={20}
                  value={meshNodes}
                  onChange={(e) => setMeshNodes(Number(e.target.value))}
                  aria-label="Tam örgü düğüm sayısı"
                  className="mt-3 w-full accent-[#A55704]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-500">
                  <span>n=3 (3 hat)</span>
                  <span>n=5 (10 hat)</span>
                  <span>n=10 (45 hat)</span>
                  <span>n=20 (190 hat)</span>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: 'w8-devices-dns',
          badge: '2. Kart · Cihazlar & DNS Akışı',
          title: 'Ağ Cihazları Karşılaştırıcı & 7 Adımlı DNS İzleyici',
          headerRight: <SlideRefButton weekId="w8" slideNum={33} onPeekSlide={onPeekSlide} />,
          content: (
            <div className="space-y-5">
              <div>
                <div className="mb-2 text-xs font-bold text-[#09251C]">
                  Ağ Cihazı Seçin (Neye Bakar? Ne Yapar?)
                </div>
                <div className="flex flex-wrap gap-1.5 rounded-lg bg-[#F5ECE0] p-1.5">
                  {(['NIC', 'Repeater', 'Hub', 'Bridge', 'Switch', 'Router', 'Modem'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDevice(d)}
                      className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                        selectedDevice === d
                          ? 'bg-[#09251C] text-[#F8EADC] shadow-sm'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <div className="mt-3 rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 text-xs sm:text-sm space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-[#09251C]">{selectedDevice} — {activeDev.layerScope}</span>
                    <span className="rounded bg-[#09251C] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#F8EADC]">
                      Baktığı Bilgi: {activeDev.looksAt}
                    </span>
                  </div>
                  <p className="text-slate-800">{activeDev.action}</p>
                  <p className="text-xs font-medium text-[#A55704]">Not: {activeDev.note}</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-[#A55704]">
                      DNS Çözümleme Simülatörü (Sayfa 42)
                    </div>
                    <div className="text-sm font-bold text-[#09251C]">
                      www.hosting.com.tr → 185.87.252.100
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={dnsStep === 0}
                      onClick={() => setDnsStep((s) => Math.max(0, s - 1))}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Geri
                    </button>
                    <button
                      type="button"
                      disabled={dnsStep >= dnsSteps.length - 1}
                      onClick={() => setDnsStep((s) => Math.min(dnsSteps.length - 1, s + 1))}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#09251C] px-2.5 py-1.5 text-xs font-semibold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:opacity-40"
                    >
                      İleri
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDnsStep(0)}
                      aria-label="DNS adımını sıfırla"
                      className="inline-flex items-center rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 hover:bg-slate-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mb-3 flex flex-wrap gap-1">
                  {dnsSteps.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setDnsStep(idx)}
                      className={`rounded px-2.5 py-1 font-mono text-xs font-bold ${
                        idx === dnsStep
                          ? 'bg-[#A55704] text-[#F8EADC]'
                          : idx < dnsStep
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>

                <div className="rounded-lg border border-[#09251C]/15 bg-[#FAF6F0] p-3 text-sm">
                  <div className="font-bold text-[#09251C]">{dnsSteps[dnsStep].title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">{dnsSteps[dnsStep].detail}</p>
                </div>
              </div>
            </div>
          ),
        },
      ]}
    />
  );
};

// ============================================================================
// HAFTA 9: SAYI SİSTEMLERİ
// ============================================================================
const LabW9: React.FC<{ onPeekSlide: (w: string, s: number) => void }> = ({ onPeekSlide }) => {
  const [decValue, setDecValue] = useState<number>(41);
  const [signedVal, setSignedVal] = useState<number>(-35);
  const [addA, setAddA] = useState<number>(5);
  const [addB, setAddB] = useState<number>(4);
  const [rleInput, setRleInput] = useState<string>('AAAAAABBBCCCCD');

  const safeDec = Math.max(0, Math.min(4095, Math.floor(Number.isFinite(decValue) ? decValue : 0)));
  const binStr = safeDec.toString(2);
  const octStr = safeDec.toString(8);
  const hexStr = safeDec.toString(16).toUpperCase();

  // Compute division by 2 steps
  const divSteps: Array<{ n: number; q: number; r: number }> = [];
  if (safeDec === 0) {
    divSteps.push({ n: 0, q: 0, r: 0 });
  } else {
    let cur = safeDec;
    while (cur > 0) {
      divSteps.push({ n: cur, q: Math.floor(cur / 2), r: cur % 2 });
      cur = Math.floor(cur / 2);
    }
  }

  // Group binary for Octal (3-bit) & Hex (4-bit)
  const padTo = (s: string, group: number) => {
    const rem = s.length % group;
    const padded = rem === 0 ? s : '0'.repeat(group - rem) + s;
    const parts: string[] = [];
    for (let i = 0; i < padded.length; i += group) {
      parts.push(padded.slice(i, i + group));
    }
    return parts;
  };
  const octGroups = padTo(binStr, 3);
  const hexGroups = padTo(binStr, 4);

  // 8-bit Signed representations (-128..127)
  const clampedSigned = Math.max(-128, Math.min(127, Math.round(signedVal)));
  const to8Bit = (n: number) => ((n & 0xff) >>> 0).toString(2).padStart(8, '0');
  const signMag8 =
    clampedSigned === -128
      ? 'Gösterilemez (−127..+127)'
      : (clampedSigned < 0 ? '1' : '0') + Math.abs(clampedSigned).toString(2).padStart(7, '0');
  const twosComp8 = to8Bit(clampedSigned);
  const excess128 = to8Bit(clampedSigned + 128);

  // 4-bit Two's complement addition & overflow
  const to4Bit = (n: number) => ((n & 0xf) >>> 0).toString(2).padStart(4, '0');
  const raw4Sum = addA + addB;
  const wrapped4 = ((raw4Sum + 8) % 16 + 16) % 16 - 8;
  const isOverflow4 = raw4Sum > 7 || raw4Sum < -8;

  // RLE live encoder
  const cleanRleInput = rleInput.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 32) || 'A';
  let rleEncoded = '';
  let runChar = cleanRleInput[0];
  let runCount = 1;
  for (let i = 1; i < cleanRleInput.length; i++) {
    if (cleanRleInput[i] === runChar) {
      runCount++;
    } else {
      rleEncoded += `${runCount}${runChar}`;
      runChar = cleanRleInput[i];
      runCount = 1;
    }
  }
  rleEncoded += `${runCount}${runChar}`;
  const rleGainPct = Math.round((1 - rleEncoded.length / cleanRleInput.length) * 100);

  return (
    <InteractiveCardStack
      resetKey="bm103-w9"
      cards={[
        {
          id: 'w9-base',
          badge: '1. Kart · Taban Dönüşümü',
          title: 'Onlu → İkili (÷2 Adımları), 3’lü Sekizli ve 4’lü Onaltılı Gruplama',
          headerRight: <SlideRefButton weekId="w9" slideNum={17} onPeekSlide={onPeekSlide} />,
          content: (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#FAF6F0] p-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-xs font-bold text-[#09251C]" htmlFor="w9-dec-input">
                    Onlu Sayı (0–4095):
                  </label>
                  <input
                    id="w9-dec-input"
                    type="number"
                    min={0}
                    max={4095}
                    value={safeDec}
                    onChange={(e) => setDecValue(Number(e.target.value))}
                    className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm font-bold text-[#09251C]"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[41, 141, 255, 334, 427].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDecValue(preset)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                        safeDec === preset
                          ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-[#F8EADC]'
                      }`}
                    >
                      {preset}₁₀
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#09251C]/20 bg-white p-3.5">
                  <div className="text-[11px] font-bold uppercase text-slate-500">İkili (Taban 2)</div>
                  <div className="mt-1 break-all font-mono text-lg font-extrabold text-[#09251C]">{binStr}₂</div>
                </div>
                <div className="rounded-xl border border-[#09251C]/20 bg-white p-3.5">
                  <div className="text-[11px] font-bold uppercase text-slate-500">Sekizli (3’lü Grup)</div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-[#A55704]">{octStr}₈</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-500">{octGroups.join(' · ')}</div>
                </div>
                <div className="rounded-xl border border-[#09251C]/20 bg-white p-3.5">
                  <div className="text-[11px] font-bold uppercase text-slate-500">Onaltılı (4’lü Grup)</div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-[#09251C]">0x{hexStr}</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-500">{hexGroups.join(' · ')}</div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 text-xs font-bold text-[#09251C]">
                  Adım Adım 2’ye Bölme (Kalanlar aşağıdan yukarı: ilk kalan LSB, son kalan MSB)
                </div>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 font-mono text-xs">
                  {divSteps.map((st, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-md border border-slate-200 bg-[#FAF6F0] px-2.5 py-1.5"
                    >
                      <span>{st.n} ÷ 2 = {st.q}</span>
                      <span className="rounded bg-[#09251C] px-1.5 py-0.5 font-bold text-[#F8EADC]">
                        {st.r} {idx === 0 ? '(LSB)' : idx === divSteps.length - 1 ? '(MSB)' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ),
        },
        {
          id: 'w9-signed',
          badge: '2. Kart · İşaretli Sayılar & Taşma',
          title: '8-Bit İşaretli Temsiller & 4-Bit İkinin Tümleyeni Taşma (Overflow)',
          headerRight: <SlideRefButton weekId="w9" slideNum={31} onPeekSlide={onPeekSlide} />,
          content: (
            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-bold text-[#09251C]">
                    8-Bit İşaretli Değer: <span className="font-mono text-lg text-[#A55704]">{clampedSigned}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[-35, 35, -104, -115, -128, 127].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setSignedVal(v)}
                        className={`rounded-md border px-2 py-1 font-mono text-xs font-bold ${
                          clampedSigned === v
                            ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-[#F8EADC]'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="range"
                  min={-128}
                  max={127}
                  value={clampedSigned}
                  onChange={(e) => setSignedVal(Number(e.target.value))}
                  aria-label="8 bit işaretli tam sayı"
                  className="w-full accent-[#09251C]"
                />
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="font-bold text-slate-500">İşaret-Büyüklük</div>
                    <div className="mt-1 font-mono text-sm font-extrabold text-[#09251C]">{signMag8}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">+0 ve −0 iki sıfır vardır</div>
                  </div>
                  <div className="rounded-lg border border-[#A55704]/35 bg-white p-3">
                    <div className="font-bold text-[#A55704]">İkinin Tümleyeni</div>
                    <div className="mt-1 font-mono text-sm font-extrabold text-[#09251C]">{twosComp8}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">Tek sıfır · Aralık −128..127</div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="font-bold text-slate-500">Fazlalık-128 (Excess)</div>
                    <div className="mt-1 font-mono text-sm font-extrabold text-[#09251C]">{excess128}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">{clampedSigned} + 128 = {clampedSigned + 128}</div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold uppercase tracking-wide text-[#09251C]">
                    4-Bit İkinin Tümleyeni Toplama & Taşma Testi (Aralık: −8 .. +7)
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAddA(5);
                      setAddB(4);
                    }}
                    className="rounded border border-slate-300 bg-[#FAF6F0] px-2 py-0.5 text-[11px] font-bold text-[#A55704] hover:bg-[#F8EADC]"
                  >
                    Ders Örneği (5 + 4)
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#FAF6F0] px-3 py-2 text-xs">
                    <span className="font-bold">A (−8..7):</span>
                    <input
                      type="range"
                      min={-8}
                      max={7}
                      value={addA}
                      onChange={(e) => setAddA(Number(e.target.value))}
                      aria-label="A sayısı"
                      className="mx-2 flex-1 accent-[#09251C]"
                    />
                    <span className="font-mono font-bold text-[#09251C]">{addA} ({to4Bit(addA)})</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#FAF6F0] px-3 py-2 text-xs">
                    <span className="font-bold">B (−8..7):</span>
                    <input
                      type="range"
                      min={-8}
                      max={7}
                      value={addB}
                      onChange={(e) => setAddB(Number(e.target.value))}
                      aria-label="B sayısı"
                      className="mx-2 flex-1 accent-[#09251C]"
                    />
                    <span className="font-mono font-bold text-[#09251C]">{addB} ({to4Bit(addB)})</span>
                  </div>
                </div>
                <div
                  className={`mt-3 rounded-lg border p-3 text-xs font-semibold ${
                    isOverflow4
                      ? 'border-rose-300 bg-rose-50 text-rose-950'
                      : 'border-emerald-300 bg-emerald-50 text-emerald-950'
                  }`}
                >
                  <div className="font-mono text-sm">
                    {to4Bit(addA)} ({addA}) + {to4Bit(addB)} ({addB}) = {to4Bit(wrapped4)} ({wrapped4})
                  </div>
                  <div className="mt-1">
                    {isOverflow4
                      ? `TAŞMA (Overflow) VAR! Gerçek toplam ${raw4Sum}, 4 bit aralığının (−8..+7) dışında kaldığı için işaret biti bozuldu.`
                      : `Taşma yok: 4 bitlik sonuç (${wrapped4}) gerçek toplama eşittir.`}
                  </div>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: 'w9-comp',
          badge: '3. Kart · RLE Sıkıştırma & Kazanç',
          title: 'Canlı RLE (Run-Length Encoding) ve Kazanç Hesaplayıcı',
          headerRight: <SlideRefButton weekId="w9" slideNum={58} onPeekSlide={onPeekSlide} />,
          content: (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="w9-rle-input" className="text-xs font-bold text-[#09251C]">
                    Sıkıştırılacak Metin (Yalnızca harf/rakam, en fazla 32):
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {['AAAAAABBBCCCCD', 'GGGGAAAZZZ', 'ABCD'].map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setRleInput(sample)}
                        className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold ${
                          cleanRleInput === sample
                            ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-[#F8EADC]'
                        }`}
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  id="w9-rle-input"
                  type="text"
                  value={rleInput}
                  onChange={(e) => setRleInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm font-bold text-[#09251C]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-center">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="text-[11px] font-bold uppercase text-slate-500">Orijinal ({cleanRleInput.length} kar.)</div>
                  <div className="mt-1 break-all font-mono text-sm font-bold text-slate-800">{cleanRleInput}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="text-[11px] font-bold uppercase text-slate-500">RLE Çıktısı ({rleEncoded.length} kar.)</div>
                  <div className="mt-1 break-all font-mono text-sm font-extrabold text-[#A55704]">{rleEncoded}</div>
                </div>
                <div
                  className={`rounded-xl border p-3.5 ${
                    rleGainPct >= 0
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-rose-300 bg-rose-50 text-rose-950'
                  }`}
                >
                  <div className="text-[11px] font-bold uppercase">Sıkıştırma Kazancı</div>
                  <div className="mt-1 font-mono text-xl font-extrabold">%{rleGainPct}</div>
                  <div className="text-[11px]">
                    {rleGainPct < 0 ? 'Tekrar yoksa RLE veriyi büyütür!' : 'Başarılı kayıpsız sıkıştırma'}
                  </div>
                </div>
              </div>
            </div>
          ),
        },
      ]}
    />
  );
};
