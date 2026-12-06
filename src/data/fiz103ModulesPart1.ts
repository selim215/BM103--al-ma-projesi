import { FIZ103Module } from '../types/fiz103';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const FIZ103_MODULES_PART1: FIZ103Module[] = [
  /* ============================================================
     MODÜL 1: BÖLÜM 1 — FİZİK VE ÖLÇME (PHYSICS AND MEASUREMENT)
     ============================================================ */
  {
    id: 'f1',
    tag: { tr: 'Bölüm 1', en: 'Chapter 1' },
    title: {
      tr: 'Fizik ve Ölçme: Boyut Analizi, Birim Dönüşümü ve Anlamlı Basamaklar',
      en: 'Physics & Measurement: Dimensional Analysis, Units & Sig Figs',
    },
    chapterLabel: { tr: 'Serway Ch. 1', en: 'Serway Ch. 1' },
    pageRange: 's. 38–56',
    pdfFile: '01_Physics_and_Measurement.pdf',
    pdfUrl: `${R2_BASE_URL}/01_Physics_and_Measurement.pdf`,
    pageOffset: 37,
    desc: {
      tr: 'SI temel birimleri ($[L], [M], [T]$), denklemlerin boyutsal tutarlılık kontrolü, zincirleme birim dönüşümü ve sınavlarda puan kaybettiren anlamlı basamak (significant figures) kuralları.',
      en: 'SI base dimensions ($[L], [M], [T]$), dimensional consistency checks for equations, factor-label unit conversions, and exam-critical significant figure rounding rules.',
    },
    midtermScope: 'full',
    hapBilgiler: [
      {
        badge: { tr: 'Boyut Analizi', en: 'Dimensional Analysis' },
        q: {
          tr: 'Bir fizik denkleminde $x = \\frac{1}{2} a t^n$ ifadesinin boyutsal olarak doğru olması için $n$ ne olmalıdır ve boyut analizi baştaki $\\frac{1}{2}$ sabitini belirleyebilir mi?',
          en: 'For $x = \\frac{1}{2} a t^n$ to be dimensionally consistent, what must $n$ be, and can dimensional analysis determine the numerical factor $\\frac{1}{2}$?',
        },
        a: {
          tr: '$[x] = L$ ve $[a] = L T^{-2}$ olduğundan $L = (L T^{-2}) T^n \\implies n - 2 = 0 \\implies n = 2$ olmalıdır. **Hayır**, boyut analizi boyutsuz sayısal katsayıları ($\\frac{1}{2}, \\pi, 2$) veremez; yalnızca üsleri ve birimsel tutarlılığı doğrular.',
          en: 'Since $[x]=L$ and $[a]=LT^{-2}$, $L=(LT^{-2})T^n \\implies n=2$. **No**, dimensional analysis cannot determine dimensionless constants like $\\frac{1}{2}$ or $\\pi$; it only checks exponents and consistency.',
        },
        pdfPage: 44,
      },
      {
        badge: { tr: 'Aşkın Fonksiyonlar', en: 'Transcendental Args' },
        q: {
          tr: '$\\sin(\\omega t - kx)$, $e^{-bt}$, $\\ln(x/x_0)$ gibi trigonometrik, üstel ve logaritmik fonksiyonların içindeki ifadelerin boyutu ne olmalıdır?',
          en: 'What must be the dimension of the argument inside $\\sin(\\omega t - kx)$, $e^{-bt}$, or $\\ln(x/x_0)$?',
        },
        a: {
          tr: 'Kesinlikle **boyutsuz (1)** olmalıdır! Dolayısıyla $[\\omega] = T^{-1}$, $[k] = L^{-1}$ ve $[b] = T^{-1}$ çıkar. Ayrıca toplanan veya çıkarılan terimlerin boyutları birebir aynı olmalıdır.',
          en: 'Strictly **dimensionless (1)**! Therefore $[\\omega]=T^{-1}$, $[k]=L^{-1}$, and $[b]=T^{-1}$. Moreover, any terms added or subtracted must share identical dimensions.',
        },
        pdfPage: 45,
      },
      {
        badge: { tr: 'Anlamlı Basamak Tuzağı', en: 'Sig Fig Trap' },
        q: {
          tr: 'Çarpma/bölme ile toplama/çıkarma işlemlerinde anlamlı basamak (sig fig) yuvarlama kuralı nasıl farklılaşır?',
          en: 'How do significant figure rounding rules differ between multiplication/division and addition/subtraction?',
        },
        a: {
          tr: '**Çarpma/Bölme:** Sonuç, çarpanlar arasındaki **en az anlamlı basamak sayısına** sahip veriye göre yuvarlanır ($0.14\\,\\mu\\text{m} \\to 2$ anlamlı basamak). **Toplama/Çıkarma:** Sonuç, **en az ondalık basamak** (virgülden sonra en az hane) içeren terime göre belirlenir.',
          en: '**Mult/Div:** Match the **lowest count of significant figures** among inputs ($0.14\\,\\mu\\text{m} \\to 2$ sig figs). **Add/Sub:** Match the **fewest decimal places** among inputs.',
        },
        pdfPage: 48,
      },
      {
        badge: { tr: 'Birim Dönüşümü', en: 'Unit Conversion' },
        q: {
          tr: '$1\\,\\text{cm}^2$ veya $1\\,\\text{km/saat}$ SI birimlerine çevrilirken en sık yapılan üs hatası nedir?',
          en: 'What is the most frequent exponent mistake when converting $\\text{cm}^2$ or $\\text{km/h}$ to SI units?',
        },
        a: {
          tr: 'Alan/hacim dönüşümünde çarpanın karesini/küpünü almamaktır: $1\\,\\text{cm}^2 = (10^{-2}\\,\\text{m})^2 = 10^{-4}\\,\\text{m}^2$ (asla $10^{-2}$ değil!). Hızda: $1\\,\\text{m/s} = 3.6\\,\\text{km/h}$ (ör. $90\\,\\text{km/h} = 25\\,\\text{m/s}$).',
          en: 'Forgetting to square/cube conversion factors: $1\\,\\text{cm}^2=(10^{-2}\\,\\text{m})^2=10^{-4}\\,\\text{m}^2$ (never $10^{-2}$!). For speed: $1\\,\\text{m/s}=3.6\\,\\text{km/h}$ (e.g. $90\\,\\text{km/h}=25\\,\\text{m/s}$).',
        },
        pdfPage: 46,
      },
    ],
    summaryA4: [
      {
        h: { tr: '1. Temel SI Nicelikleri & Boyut Analizi (s. 39–45)', en: '1. SI Base Quantities & Dimensional Analysis (p. 39–45)' },
        items: [
          { tr: 'Temel boyutlar: Uzunluk $[L]$ ($\text{m}$), Kütle $[M]$ ($\text{kg}$), Zaman $[T]$ ($\text{s}$).', en: 'Base dimensions: Length $[L]$ ($\text{m}$), Mass $[M]$ ($\text{kg}$), Time $[T]$ ($\text{s}$).' },
          { tr: 'Türetilmişler: Hız $[LT^{-1}]$, İvme $[LT^{-2}]$, Kuvvet $[MLT^{-2}]$ ($\text{N}$), Enerji/İş $[ML^2T^{-2}]$ ($\text{J}$), Güç $[ML^2T^{-3}]$ ($\text{W}$).', en: 'Derived: Velocity $[LT^{-1}]$, Acceleration $[LT^{-2}]$, Force $[MLT^{-2}]$ ($\text{N}$), Work/Energy $[ML^2T^{-2}]$ ($\text{J}$), Power $[ML^2T^{-3}]$ ($\text{W}$).' },
          { tr: 'Denklem tutarlılığı: Sol taraf ve sağ taraftaki her toplanan terimin boyutu özdeş olmalıdır.', en: 'Consistency: Both sides and every added/subtracted term must have identical dimensions.' },
        ],
      },
      {
        h: { tr: '2. Birim Çevirme & Anlamlı Basamaklar (s. 46–50)', en: '2. Unit Conversion & Significant Figures (p. 46–50)' },
        items: [
          { tr: 'Önekler: $\\mu = 10^{-6}$, $\\text{m} = 10^{-3}$, $\\text{c} = 10^{-2}$, $\\text{k} = 10^{3}$, $\\text{M} = 10^{6}$.', en: 'Prefixes: $\\mu = 10^{-6}$, $\\text{m} = 10^{-3}$, $\\text{c} = 10^{-2}$, $\\text{k} = 10^{3}$, $\\text{M} = 10^{6}$.' },
          { tr: '$1\\,\\text{cm}^3 = 10^{-6}\\,\\text{m}^3$; $1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$; $v(\\text{km/h}) / 3.6 = v(\\text{m/s})$.', en: '$1\\,\\text{cm}^3 = 10^{-6}\\,\\text{m}^3$; $1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$; $v(\\text{km/h}) / 3.6 = v(\\text{m/s})$.' },
          { tr: 'Baştaki sıfırlar anlamlı değildir ($0.0028 \\to 2$ sig fig); ara sıfırlar anlamlıdır ($2.08 \\to 3$ sig fig); bilimsel gösterim netleştirir.', en: 'Leading zeros are not significant ($0.0028 \\to 2$ sig figs); captive zeros are significant ($2.08 \\to 3$ sig figs).' },
        ],
      },
    ],
    quiz: [
      {
        q: {
          tr: '2023–24 Vize S2: $a = 2.87\\,\\text{cm}^2$, $b = 54.26\\,\\text{m}$ ve $c = 0.14\\,\\mu\\text{m}$ olmak üzere $f = \\frac{a}{bc}$ ifadesini metre cinsinden ve doğru anlamlı basamakla bulunuz.',
          en: '2023–24 Midterm Q2: Given $a = 2.87\\,\\text{cm}^2$, $b = 54.26\\,\\text{m}$, and $c = 0.14\\,\\mu\\text{m}$, express $f = \\frac{a}{bc}$ in meters with proper significant figures.',
        },
        opts: [
          { tr: '$0.3080\\,\\text{m}$', en: '$0.3080\\,\\text{m}$' },
          { tr: '$0.38\\,\\text{m}$', en: '$0.38\\,\\text{m}$' },
          { tr: '$37.78\\,\\text{m}$', en: '$37.78\\,\\text{m}$' },
          { tr: '$38\\,\\text{m}$', en: '$38\\,\\text{m}$' },
          { tr: '$3.8\\,\\text{m}$', en: '$3.8\\,\\text{m}$' },
        ],
        ans: 3,
        expSteps: [
          { tr: '1) Tüm büyüklükleri metre cinsine çevirelim: $a = 2.87 \\times (10^{-2}\\,\\text{m})^2 = 2.87 \\times 10^{-4}\\,\\text{m}^2$.', en: '1) Convert all quantities to meters: $a = 2.87 \\times (10^{-2}\\,\\text{m})^2 = 2.87 \\times 10^{-4}\\,\\text{m}^2$.' },
          { tr: '2) $b = 54.26\\,\\text{m}$ ve $c = 0.14 \\times 10^{-6}\\,\\text{m}$.', en: '2) $b = 54.26\\,\\text{m}$ and $c = 0.14 \\times 10^{-6}\\,\\text{m}$.' },
          { tr: '3) Oranı hesaplayalım: $f = \\frac{2.87 \\times 10^{-4}}{54.26 \\times 0.14 \\times 10^{-6}} = \\frac{287}{7.5964} \\approx 37.781\\,\\text{m}$.', en: '3) Compute the ratio: $f = \\frac{2.87 \\times 10^{-4}}{54.26 \\times 0.14 \\times 10^{-6}} = \\frac{287}{7.5964} \\approx 37.781\\,\\text{m}$.' },
          { tr: '4) Anlamlı basamak: $a$ (3), $b$ (4), $c = 0.14$ (2 anlamlı basamak). En az basamak 2 olduğundan sonuç $38\\,\\text{m}$ olarak yuvarlanır.', en: '4) Sig figs: $a$ has 3, $b$ has 4, $c=0.14$ has 2 sig figs. Rounding to 2 sig figs gives $38\\,\\text{m}$.' },
        ],
        keyTakeaway: {
          tr: '$\\text{cm}^2 \\to 10^{-4}\\,\\text{m}^2$ karesini almayı ve çarpma-bölmede en az anlamlı basamağa yuvarlamayı unutmayın.',
          en: 'Remember to square prefixes for area ($\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$) and round mult/div to the fewest sig figs.',
        },
        pdfPage: 48,
      },
      {
        q: {
          tr: '2022–23 Vize S1: Boyutsal olarak doğru bir denklem $A = BC$ şeklindedir. $A$’nın birimi $\\text{kg}\\cdot\\text{m/s}^2$, $B$’nin birimi $\\text{m/s}$ ise $C$’nin SI birimi nedir?',
          en: '2022–23 Midterm Q1: A dimensionally valid equation reads $A = BC$. If $A$ has units $\\text{kg}\\cdot\\text{m/s}^2$ and $B$ has units $\\text{m/s}$, what is the SI unit of $C$?',
        },
        opts: [
          { tr: '$\\text{kg/s}$', en: '$\\text{kg/s}$' },
          { tr: '$\\text{kg}\\cdot\\text{s}$', en: '$\\text{kg}\\cdot\\text{s}$' },
          { tr: '$\\text{kg}\\cdot\\text{m}^2/\\text{s}^3$', en: '$\\text{kg}\\cdot\\text{m}^2/\\text{s}^3$' },
          { tr: '$\\text{m}^2/\\text{s}^2$', en: '$\\text{m}^2/\\text{s}^2$' },
          { tr: '$\\text{kg/s}^2$', en: '$\\text{kg/s}^2$' },
        ],
        ans: 0,
        expSteps: [
          { tr: '1) $C = \\frac{A}{B}$ yazarak boyut/birim bölmesi yaparız.', en: '1) Isolate $C = A / B$ to divide units.' },
          { tr: '2) $[C] = \\frac{\\text{kg}\\cdot\\text{m/s}^2}{\\text{m/s}} = \\frac{\\text{kg}\\cdot\\text{m}}{\\text{s}^2} \\cdot \\frac{\\text{s}}{\\text{m}} = \\text{kg/s}$.', en: '2) $[C] = \\frac{\\text{kg}\\cdot\\text{m/s}^2}{\\text{m/s}} = \\text{kg/s}$.' },
        ],
        keyTakeaway: {
          tr: 'Bölme işleminde kesirleri ters çevirip çarparak sadeleştirme yapmak birim hatasını sıfırlar.',
          en: 'Always invert-and-multiply unit fractions to cancel cleanly without algebra slips.',
        },
        pdfPage: 44,
      },
      {
        q: {
          tr: 'Bir parçacığın hızı $v(t) = A t^3 + \\frac{B}{t + C}$ ile veriliyor. $v$ (m/s) ve $t$ (s) cinsinden ise $A$, $B$ ve $C$ sabitlerinin boyutları sırasıyla nedir?',
          en: 'A particle\'s velocity is $v(t) = A t^3 + \\frac{B}{t + C}$ with $v$ in m/s and $t$ in s. What are the dimensions of $A$, $B$, and $C$?',
        },
        opts: [
          { tr: '$LT^{-4},\\; L,\\; T$', en: '$LT^{-4},\\; L,\\; T$' },
          { tr: '$LT^{-3},\\; LT^{-1},\\; T$', en: '$LT^{-3},\\; LT^{-1},\\; T$' },
          { tr: '$LT^{-4},\\; LT^{-2},\\; T^{-1}$', en: '$LT^{-4},\\; LT^{-2},\\; T^{-1}$' },
          { tr: '$L^2T^{-4},\\; L,\\; T$', en: '$L^2T^{-4},\\; L,\\; T$' },
          { tr: '$T^{-4},\\; LT,\\; T$', en: '$T^{-4},\\; LT,\\; T$' },
        ],
        ans: 0,
        expSteps: [
          { tr: '1) Paydada $t + C$ toplandığı için $[C] = [t] = T$ olmak zorundadır.', en: '1) Since $t$ and $C$ are added, $[C] = [t] = T$.' },
          { tr: '2) İlk terim hız boyutuna eşit olmalı: $[A] T^3 = L T^{-1} \\implies [A] = L T^{-4}$.', en: '2) First term must match velocity: $[A] T^3 = L T^{-1} \\implies [A] = L T^{-4}$.' },
          { tr: '3) İkinci terim de hız boyutunda: $\\frac{[B]}{T} = L T^{-1} \\implies [B] = L$.', en: '3) Second term also has dimension of velocity: $[B]/T = L T^{-1} \\implies [B] = L$.' },
        ],
        keyTakeaway: {
          tr: 'Toplama işaretinin ayırdığı her parça ayrı ayrı sol tarafın boyutuna eşitlenmelidir.',
          en: 'Each term separated by $+$ or $-$ must independently equal the LHS dimension.',
        },
        pdfPage: 45,
      },
    ],
    slides: [
      {
        n: 44,
        t: { tr: '1.3 Boyut Analizi ve Denklem Kontrolü', en: '1.3 Dimensional Analysis' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 1 s.44 · Boyut Tablosu ve Örnek 1.2', en: 'Serway Ch. 1 p.44 · Dimensions Table & Example 1.2' },
        explanation: {
          tr: 'Fizikte herhangi bir denklemin geçerli olabilmesi için yalnızca aynı boyuttaki niceliklerin toplanabilmesi ve eşitlenebilmesi gerekir. Tablo 1.5’te alan, hacim, hız ve ivmenin $[L], [M], [T]$ cinsinden ifadeleri verilir.',
          en: 'Any physically valid equation must add, subtract, and equate quantities of the same dimension. Table 1.5 lists dimensions of area, volume, speed, and acceleration in terms of $[L], [M], [T]$.',
        },
        summaryPoints: [
          { tr: 'Boyut köşeli parantezle gösterilir: $[v] = L/T$, $[a] = L/T^2$.', en: 'Dimensions use brackets: $[v]=L/T$, $[a]=L/T^2$.' },
          { tr: 'Boyut analizi boyutsuz sabitleri (ör. $1/2$) vermez.', en: 'Dimensional analysis cannot find dimensionless prefactors (e.g. $1/2$).' },
        ],
        keyFormula: '$[x] = L, \\quad [v] = LT^{-1}, \\quad [a] = LT^{-2}, \\quad [F] = MLT^{-2}$',
      },
      {
        n: 46,
        t: { tr: '1.4 Birim Dönüşümleri', en: '1.4 Conversion of Units' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 1 s.46 · Çarpan-Etiket (Factor-Label) Yöntemi', en: 'Serway Ch. 1 p.46 · Factor-Label Unit Conversion' },
        explanation: {
          tr: 'Birimleri cebirsel nicelikler gibi düşünüp bire eşit olan dönüştürme oranlarıyla çarparak sadeleştirme yapılır. Alan veya hacim çevirirken üssü mutlaka dönüştürme faktörüne dağıtın.',
          en: 'Treat units as algebraic quantities and multiply by unit conversion ratios equal to 1. Always raise the conversion factor to the same power for area or volume.',
        },
        summaryPoints: [
          { tr: '$1\\,\\text{km/h} = \\frac{1000\\,\\text{m}}{3600\\,\\text{s}} = \\frac{1}{3.6}\\,\\text{m/s}$.', en: '$1\\,\\text{km/h} = \\frac{1}{3.6}\\,\\text{m/s}$.' },
          { tr: '$1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$, $1\\,\\text{mm}^3 = 10^{-9}\\,\\text{m}^3$.', en: '$1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$, $1\\,\\text{mm}^3 = 10^{-9}\\,\\text{m}^3$.' },
        ],
        keyFormula: '$90\\,\\frac{\\text{km}}{\\text{h}} \\cdot \\frac{10^3\\,\\text{m}}{1\\,\\text{km}} \\cdot \\frac{1\\,\\text{h}}{3600\\,\\text{s}} = 25\\,\\text{m/s}$',
      },
      {
        n: 48,
        t: { tr: '1.6 Anlamlı Basamaklar (Significant Figures)', en: '1.6 Significant Figures' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 1 s.48 · Ölçüm Belirsizliği ve Yuvarlama', en: 'Serway Ch. 1 p.48 · Uncertainty & Rounding Rules' },
        explanation: {
          tr: 'Ölçülen bir büyüklüğün güvenilir hane sayısıdır. Vizede hesap makinesinden çıkan uzun ondalıklı sonucu ham bırakmak yerine, verilen en az anlamlı basamaklı sayıya göre yuvarlamanız beklenir.',
          en: 'The count of reliably known digits in a measurement. On exams, round your final calculator value to match the limiting input precision.',
        },
        summaryPoints: [
          { tr: 'Çarpma/bölme: En az anlamlı basamağa sahip veriye eşitle.', en: 'Mult/Div: Match the lowest number of significant figures.' },
          { tr: 'Toplama/çıkarma: En az ondalık basamağa göre yuvarla.', en: 'Add/Sub: Match the fewest decimal places.' },
        ],
        keyFormula: '$f = \\frac{2.87\\times 10^{-4}}{54.26 \\times 0.14\\times 10^{-6}} = 37.78 \\xrightarrow{2\\text{ sig fig}} 38$',
      },
    ],
  },

  /* ============================================================
     MODÜL 2: BÖLÜM 2 — BİR BOYUTTA HAREKET (1D KINEMATICS)
     ============================================================ */
  {
    id: 'f2',
    tag: { tr: 'Bölüm 2', en: 'Chapter 2' },
    title: {
      tr: 'Bir Boyutta Hareket: Kinematik Denklemler, Grafikler ve Serbest Düşme',
      en: 'Motion in One Dimension: Kinematics, Graphs & Free Fall',
    },
    chapterLabel: { tr: 'Serway Ch. 2', en: 'Serway Ch. 2' },
    pageRange: 's. 57–94',
    pdfFile: '02_Motion_in_One_Dimension.pdf',
    pdfUrl: `${R2_BASE_URL}/02_Motion_in_One_Dimension.pdf`,
    pageOffset: 56,
    desc: {
      tr: 'Konum-yer değiştirme farkı, ortalama vs anlık hız/ivme, $x(t)$–$v(t)$–$a(t)$ grafik geçişleri (eğim ve alan), sabit ivmeli 4 temel kinematik denklem ve serbest düşme.',
      en: 'Position vs displacement, average vs instantaneous velocity/acceleration, $x(t)$–$v(t)$–$a(t)$ calculus & graph transitions, 4 constant-acceleration equations, and free fall.',
    },
    midtermScope: 'full',
    hapBilgiler: [
      {
        badge: { tr: 'Grafik Eğim & Alan', en: 'Graph Slope & Area' },
        q: {
          tr: '$x(t)$, $v(t)$ ve $a(t)$ grafikleri arasında türev ve integral geçişleri nasıl işler?',
          en: 'How do derivative and integral transitions link $x(t)$, $v(t)$, and $a(t)$ graphs?',
        },
        a: {
          tr: '**Eğim (Türev):** $x$-$t$ eğimi $\\to v(t)$; $v$-$t$ eğimi $\\to a(t)$. **Alan (İntegral):** $v$-$t$ grafiği altındaki işaretli alan $\\to \\Delta x$ yer değiştirmesini (mutlak değeri toplam yolu); $a$-$t$ altındaki alan $\\to \\Delta v$ hız değişimini verir.',
          en: '**Slope (Derivative):** Slope of $x$-$t$ gives $v(t)$; slope of $v$-$t$ gives $a(t)$. **Area (Integral):** Signed area under $v$-$t$ gives $\\Delta x$; area under $a$-$t$ gives $\\Delta v$.',
        },
        pdfPage: 62,
      },
      {
        badge: { tr: 'Yön Değiştirme Tuzağı', en: 'Turning Point Trap' },
        q: {
          tr: 'Bir cismin hızı anlık olarak sıfırken ($v=0$) ivmesi de sıfır olmak zorunda mıdır? Örnek verin.',
          en: 'If an object\'s instantaneous velocity is zero ($v=0$), must its acceleration also be zero? Explain.',
        },
        a: {
          tr: '**Kesinlikle hayır!** Yukarı atılan bir top en tepe noktada anlık olarak $v_y = 0$ olur ama ivmesi her an $a_y = -g = -9.8\\,\\text{m/s}^2$’dir. İvme sıfır olsaydı top havada asılı kalırdı!',
          en: '**Definitely not!** A ball thrown straight up has $v_y=0$ at the apex, yet its acceleration is still $a_y = -g = -9.8\\,\\text{m/s}^2$ downward.',
        },
        pdfPage: 75,
      },
      {
        badge: { tr: 'Tepki Süresi & Fren', en: 'Reaction + Braking' },
        q: {
          tr: 'Trafik/kamyon fren sorularında (2025 Vize S6) sürücünün tepki süresi boyunca araç nasıl hareket eder?',
          en: 'In braking problems with reaction time (2025 Midterm Q6), how does the vehicle move during the reaction interval?',
        },
        a: {
          tr: 'Tepki süresi $t_{\\text{tepki}}$ boyunca fren henüz basılmadığı için araç **sabit $v_0$ hızıyla** $\\Delta x_1 = v_0 t_{\\text{tepki}}$ yolunu alır. Ardından fren süresince $v_f^2 = v_0^2 + 2a\\Delta x_2$ uygulanır; toplam durma mesafesi $\\Delta x_1 + \\Delta x_2$’dir.',
          en: 'During reaction time $t_{\\text{react}}$, brakes are not applied yet, so the vehicle moves at **constant speed $v_0$**: $\\Delta x_1 = v_0 t_{\\text{react}}$, followed by decelerated braking $\\Delta x_2 = -v_0^2/(2a)$.',
        },
        pdfPage: 71,
      },
      {
        badge: { tr: 'İvme İşareti', en: 'Sign of Acceleration' },
        q: {
          tr: 'Negatif ivme ($a < 0$) her zaman cismin yavaşladığı anlamına mı gelir?',
          en: 'Does negative acceleration ($a < 0$) always mean an object is slowing down?',
        },
        a: {
          tr: '**Hayır!** Hızlanma/yavaşlama $v$ ile $a$’nın **aynı ya da zıt işaretli** olmasına bağlıdır. Eğer $v < 0$ iken $a < 0$ ise cisim $-x$ yönünde **hızlanır**. Yalnızca $v$ ve $a$ zıt işaretli ise yavaşlar.',
          en: '**No!** Speeding up or slowing down depends on whether $v$ and $a$ share the **same or opposite signs**. If both $v<0$ and $a<0$, the object speeds up in the $-x$ direction.',
        },
        pdfPage: 67,
      },
    ],
    summaryA4: [
      {
        h: { tr: '1. Kalkülüs Tabanlı Kinematik & Grafikler (s. 58–68, 78)', en: '1. Calculus Kinematics & Graphs (p. 58–68, 78)' },
        items: [
          { tr: '$v_{\\text{ort}} = \\frac{\\Delta x}{\\Delta t}$, anlık hız $v_x = \\frac{dx}{dt}$; $a_{\\text{ort}} = \\frac{\\Delta v_x}{\\Delta t}$, anlık ivme $a_x = \\frac{dv_x}{dt} = \\frac{d^2x}{dt^2}$.', en: '$v_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t}$, $v_x = \\frac{dx}{dt}$; $a_{\\text{avg}} = \\frac{\\Delta v_x}{\\Delta t}$, $a_x = \\frac{dv_x}{dt} = \\frac{d^2x}{dt^2}$.' },
          { tr: 'İntegral dönüşü: $v_f - v_i = \\int_{t_i}^{t_f} a_x(t)\\,dt$ ve $x_f - x_i = \\int_{t_i}^{t_f} v_x(t)\\,dt$.', en: 'Integration: $v_f - v_i = \\int_{t_i}^{t_f} a_x(t)\\,dt$ and $x_f - x_i = \\int_{t_i}^{t_f} v_x(t)\\,dt$.' },
          { tr: 'Zincir kuralı (ivme konuma bağlıysa): $a = \\frac{dv}{dt} = v\\frac{dv}{dx} \\implies \\int v\\,dv = \\int a(x)\\,dx$.', en: 'Chain rule for $a(x)$: $a = v\\frac{dv}{dx} \\implies \\int v\\,dv = \\int a(x)\\,dx$.' },
        ],
      },
      {
        h: { tr: '2. Sabit İvmeli 4 Temel Denklem & Serbest Düşme (s. 70–77)', en: '2. Four Constant-Acceleration Equations & Free Fall (p. 70–77)' },
        items: [
          { tr: '(1) $v_{xf} = v_{xi} + a_x t$ (eksik: $\\Delta x$)', en: '(1) $v_{xf} = v_{xi} + a_x t$ (missing $\\Delta x$)' },
          { tr: '(2) $x_f - x_i = \\frac{1}{2}(v_{xi} + v_{xf})t$ (eksik: $a_x$)', en: '(2) $x_f - x_i = \\frac{1}{2}(v_{xi} + v_{xf})t$ (missing $a_x$)' },
          { tr: '(3) $x_f - x_i = v_{xi} t + \\frac{1}{2} a_x t^2$ (eksik: $v_{xf}$)', en: '(3) $x_f - x_i = v_{xi} t + \\frac{1}{2} a_x t^2$ (missing $v_{xf}$)' },
          { tr: '(4) $v_{xf}^2 = v_{xi}^2 + 2 a_x (x_f - x_i)$ (eksik: $t$, zamansız hız)', en: '(4) $v_{xf}^2 = v_{xi}^2 + 2 a_x (x_f - x_i)$ (time-independent)' },
          { tr: 'Serbest düşme ($+y$ yukarı ise): $a_y = -g = -9.80\\,\\text{m/s}^2$. Tepe yüksekliği $h_{\\max} = \\frac{v_{yi}^2}{2g}$.', en: 'Free fall ($+y$ upward): $a_y = -g = -9.80\\,\\text{m/s}^2$. Apex height $h_{\\max} = \\frac{v_{yi}^2}{2g}$.' },
        ],
      },
    ],
    quiz: [
      {
        q: {
          tr: '2025 Vize S6: $20\\,\\text{m/s}$ sabit hızla giden bir kamyonun şoförü ileride kaza görür ve $0.50\\,\\text{s}$ tepki süresinden sonra $-1.25\\,\\text{m/s}^2$ sabit ivmeyle fren yaparak durur. Toplam durma mesafesi kaç metredir?',
          en: '2025 Midterm Q6: A truck traveling at $20\\,\\text{m/s}$ sees an accident ahead. After a $0.50\\,\\text{s}$ reaction time, the driver brakes at $-1.25\\,\\text{m/s}^2$ until stopping. What is the total stopping distance?',
        },
        opts: [
          { tr: '$150\\,\\text{m}$', en: '$150\\,\\text{m}$' },
          { tr: '$160\\,\\text{m}$', en: '$160\\,\\text{m}$' },
          { tr: '$170\\,\\text{m}$', en: '$170\\,\\text{m}$' },
          { tr: '$180\\,\\text{m}$', en: '$180\\,\\text{m}$' },
          { tr: '$200\\,\\text{m}$', en: '$200\\,\\text{m}$' },
        ],
        ans: 2,
        expSteps: [
          { tr: '1) **Tepki aşaması ($a = 0$):** Sürücü $t_1 = 0.50\\,\\text{s}$ boyunca $v_0 = 20\\,\\text{m/s}$ ile sabit hızda gider: $\\Delta x_1 = v_0 t_1 = 20 \\times 0.50 = 10\\,\\text{m}$.', en: '1) **Reaction phase ($a=0$):** For $t_1 = 0.50\\,\\text{s}$ at constant speed $v_0 = 20\\,\\text{m/s}$: $\\Delta x_1 = 20 \\times 0.50 = 10\\,\\text{m}$.' },
          { tr: '2) **Frenleme aşaması ($a = -1.25\\,\\text{m/s}^2$, $v_f = 0$):** Zamansız hız formülünden $0^2 = 20^2 + 2(-1.25)\\Delta x_2$.', en: '2) **Braking phase ($a = -1.25\\,\\text{m/s}^2$, $v_f = 0$):** Using $v_f^2 = v_0^2 + 2a\\Delta x_2$: $0 = 400 - 2.5\\Delta x_2$.' },
          { tr: '3) $\\Delta x_2 = \\frac{400}{2.5} = 160\\,\\text{m}$.', en: '3) $\\Delta x_2 = \\frac{400}{2.5} = 160\\,\\text{m}$.' },
          { tr: '4) **Toplam mesafe:** $\\Delta x_{\\text{toplam}} = \\Delta x_1 + \\Delta x_2 = 10 + 160 = 170\\,\\text{m}$.', en: '4) **Total distance:** $\\Delta x_{\\text{total}} = 10 + 160 = 170\\,\\text{m}$.' },
        ],
        keyTakeaway: {
          tr: 'İki aşamalı kinematik problemlerinde tepki süresindeki $\\Delta x_1 = v_0 t_1$ yolunu asla ihmal etmeyin; şıklarda daima hem $160\\,\\text{m}$ hem $170\\,\\text{m}$ yer alır.',
          en: 'Always split reaction-time problems into two stages; exams deliberately include the braking-only value ($160\\,\\text{m}$) as a distractor.',
        },
        pdfPage: 71,
      },
      {
        q: {
          tr: '2022–23 Vize S3: Bir parçacığın konumu $x(t) = 20 t - 5 t^3$ (metre ve saniye cinsinden) veriliyor. Parçacığın hızının sıfır olduğu anda ivmesi kaç $\\text{m/s}^2$’dir?',
          en: '2022–23 Midterm Q3: A particle\'s position is $x(t) = 20 t - 5 t^3$ (in m and s). What is its acceleration at the instant its velocity is zero?',
        },
        opts: [
          { tr: '$-24\\,\\text{m/s}^2$', en: '$-24\\,\\text{m/s}^2$' },
          { tr: '$-34.6\\,\\text{m/s}^2$', en: '$-34.6\\,\\text{m/s}^2$' },
          { tr: '$0$', en: '$0$' },
          { tr: '$-15\\,\\text{m/s}^2$', en: '$-15\\,\\text{m/s}^2$' },
          { tr: '$+34.6\\,\\text{m/s}^2$', en: '$+34.6\\,\\text{m/s}^2$' },
        ],
        ans: 1,
        expSteps: [
          { tr: '1) Hız fonksiyonu için $x(t)$’nin türevini alalım: $v(t) = \\frac{dx}{dt} = 20 - 15t^2$.', en: '1) Differentiate position to find velocity: $v(t) = \\frac{dx}{dt} = 20 - 15t^2$.' },
          { tr: '2) $v(t) = 0 \\implies 15t^2 = 20 \\implies t^2 = \\frac{4}{3} \\implies t = \\frac{2}{\\sqrt{3}} \\approx 1.155\\,\\text{s}$ ($t \\ge 0$).', en: '2) Set $v(t)=0 \\implies t^2 = \\frac{4}{3} \\implies t = \\frac{2}{\\sqrt{3}} \\approx 1.155\\,\\text{s}$.' },
          { tr: '3) İvme için ikinci türev: $a(t) = \\frac{dv}{dt} = -30t$.', en: '3) Differentiate velocity for acceleration: $a(t) = \\frac{dv}{dt} = -30t$.' },
          { tr: '4) Yerine koyarsak: $a = -30 \\cdot \\frac{2}{\\sqrt{3}} = -20\\sqrt{3} \\approx -34.6\\,\\text{m/s}^2$.', en: '4) Substitute: $a = -30(1.1547) \\approx -34.6\\,\\text{m/s}^2$.' },
        ],
        keyTakeaway: {
          tr: 'Sabit ivmeli olmayan ($t^3$ içeren) hareketlerde kinematik formüller KULLANILMAZ; doğrudan $v=dx/dt$ ve $a=dv/dt$ türevleri alınır.',
          en: 'Never use constant-acceleration formulas when $x(t)$ has $t^3$ or higher terms—always differentiate directly.',
        },
        pdfPage: 68,
      },
      {
        q: {
          tr: '2023–24 Vize S4: Bir gezegenin yüzeyinden düşey yukarı fırlatılan top $t = 2.5\\,\\text{s}$’de $15\\,\\text{m}$ maksimum yüksekliğe çıkıp $t = 5.0\\,\\text{s}$’de yere düşüyor. Gezegenin yerçekimi ivmesi kaç $\\text{m/s}^2$’dir?',
          en: '2023–24 Midterm Q4: A ball thrown vertically upward on a planet reaches a maximum height of $15\\,\\text{m}$ at $t = 2.5\\,\\text{s}$ and lands at $t = 5.0\\,\\text{s}$. Find $g$ on this planet.',
        },
        opts: [
          { tr: '$2.4\\,\\text{m/s}^2$', en: '$2.4\\,\\text{m/s}^2$' },
          { tr: '$4.8\\,\\text{m/s}^2$', en: '$4.8\\,\\text{m/s}^2$' },
          { tr: '$5.2\\,\\text{m/s}^2$', en: '$5.2\\,\\text{m/s}^2$' },
          { tr: '$6.0\\,\\text{m/s}^2$', en: '$6.0\\,\\text{m/s}^2$' },
          { tr: '$9.6\\,\\text{m/s}^2$', en: '$9.6\\,\\text{m/s}^2$' },
        ],
        ans: 1,
        expSteps: [
          { tr: '1) Tepe noktasından ($y_0 = 15\\,\\text{m}, v_0 = 0$) yere ($y = 0$) iniş süresini kullanalım: $\\Delta t = 5.0 - 2.5 = 2.5\\,\\text{s}$.', en: '1) Analyze the descent from the apex ($y_0 = 15\\,\\text{m}, v_0 = 0$) to ground ($y = 0$) in $\\Delta t = 2.5\\,\\text{s}$.' },
          { tr: '2) $y - y_0 = v_0 t - \\frac{1}{2} g t^2 \\implies 0 - 15 = 0 - \\frac{1}{2} g (2.5)^2$.', en: '2) $-15 = -\\frac{1}{2} g (6.25)$.' },
          { tr: '3) $g = \\frac{30}{6.25} = 4.8\\,\\text{m/s}^2$.', en: '3) $g = \\frac{30}{6.25} = 4.8\\,\\text{m/s}^2$.' },
        ],
        keyTakeaway: {
          tr: 'Yukarı atış problemlerini iniş yarısından ($v_{\\text{tepe}}=0$) çözmek iki bilinmeyenli denklem kurmaktan çok daha hızlıdır.',
          en: 'Solving from the apex ($v_{\\text{apex}}=0$) downward avoids finding $v_0$ first.',
        },
        pdfPage: 75,
      },
    ],
    slides: [
      {
        n: 61,
        t: { tr: '2.2 Anlık Hız ve Konum-Zaman Eğimi', en: '2.2 Instantaneous Velocity' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 2 s.61 · Teğetin Eğimi Olarak Anlık Hız', en: 'Serway Ch. 2 p.61 · Velocity as Tangent Slope' },
        explanation: {
          tr: 'Ortalama hız $\\Delta x/\\Delta t$ iki nokta arasındaki kesen doğrusunun eğimidir. $\\Delta t \\to 0$ limitinde bu kesen $x(t)$ eğrisinin teğetine dönüşür: $v_x = dx/dt$.',
          en: 'Average velocity $\\Delta x/\\Delta t$ is the slope of the secant line; as $\\Delta t\\to 0$, it becomes the tangent slope $v_x = dx/dt$.',
        },
        summaryPoints: [
          { tr: 'Anlık sürat, anlık hızın mutlak değeridir: $|v_x|$.', en: 'Instantaneous speed is $|v_x|$, never negative.' },
          { tr: '$x$-$t$ eğrisinin tepe ve çukur noktalarında $v_x = 0$ olur.', en: 'At peaks and troughs of $x(t)$, $v_x = 0$.' },
        ],
        keyFormula: '$v_x = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}$',
      },
      {
        n: 70,
        t: { tr: '2.6 Sabit İvmeli Parçacık Modeli', en: '2.6 Particle Under Constant Acceleration' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 2 s.70 · Kinematik Denklemlerin Türetilmesi', en: 'Serway Ch. 2 p.70 · Kinematic Equations Derivation' },
        explanation: {
          tr: 'İvme sabit olduğunda $v$-$t$ grafiği doğrusaldır ve altındaki yamuk alanından $x_f - x_i = v_{xi}t + \\frac{1}{2}a_x t^2$ elde edilir. Zamandan bağımsız 4. denklem enerji teoremine de temel oluşturur.',
          en: 'When acceleration is constant, the $v$-$t$ graph is linear and its trapezoidal area gives $x_f - x_i = v_{xi}t + \\frac{1}{2}a_x t^2$. Eliminating $t$ yields the velocity-squared formula.',
        },
        summaryPoints: [
          { tr: 'Her soru için 5 kinematik değişkenden ($\\Delta x, v_i, v_f, a, t$) 3’ü bilinir, verilmeyen değişkene göre formül seçilir.', en: 'Identify knowns among $(\\Delta x, v_i, v_f, a, t)$ and pick the equation missing the irrelevant variable.' },
        ],
        keyFormula: '$v_{xf} = v_{xi} + a_x t, \\quad \\Delta x = v_{xi} t + \\frac{1}{2}a_x t^2, \\quad v_{xf}^2 = v_{xi}^2 + 2a_x \\Delta x$',
      },
      {
        n: 74,
        t: { tr: '2.7 Serbest Düşen Cisimler', en: '2.7 Freely Falling Objects' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 2 s.74 · Yerçekimi Altında Düşey Hareket', en: 'Serway Ch. 2 p.74 · Vertical Motion Under Gravity' },
        explanation: {
          tr: 'Hava direnci ihmal edildiğinde kütleden bağımsız olarak tüm cisimler $g \\approx 9.80\\,\\text{m/s}^2$ aşağı yönlü sabit ivmeyle hareket eder.',
          en: 'Neglecting air resistance, all objects accelerate downward at $g \\approx 9.80\\,\\text{m/s}^2$ regardless of mass.',
        },
        summaryPoints: [
          { tr: 'Yukarı çıkış süresi ile aynı seviyeye iniş süresi eşittir.', en: 'Time up equals time down to the launch elevation.' },
          { tr: 'Aynı yükseklikten geçerken yukarı ve aşağı hızların büyüklükleri eşittir ($v_y = \\pm v_0$).', en: 'Speed at a given height is the same going up and coming down.' },
        ],
        keyFormula: '$y_f - y_i = v_{yi}t - \\frac{1}{2}gt^2, \\quad v_{yf}^2 = v_{yi}^2 - 2g(y_f - y_i)$',
      },
    ],
  },

  /* ============================================================
     MODÜL 3: BÖLÜM 3 — VEKTÖRLER (VECTORS)
     ============================================================ */
  {
    id: 'f3',
    tag: { tr: 'Bölüm 3', en: 'Chapter 3' },
    title: {
      tr: 'Vektörler: Kutupsal-Kartezyen Dönüşüm, Bileşenler ve Birim Vektörler',
      en: 'Vectors: Polar-Cartesian Conversion, Components & Unit Vectors',
    },
    chapterLabel: { tr: 'Serway Ch. 3', en: 'Serway Ch. 3' },
    pageRange: 's. 95–113',
    pdfFile: '03_Vectors.pdf',
    pdfUrl: `${R2_BASE_URL}/03_Vectors.pdf`,
    pageOffset: 94,
    desc: {
      tr: 'Koordinat sistemleri, grafiksel toplama/çıkarma, vektör bileşenleri ($A_x, A_y$), $\\hat{i}, \\hat{j}, \\hat{k}$ birim vektörleri ve $\\arctan(A_y/A_x)$ bölge (quadrant) düzeltmesi.',
      en: 'Coordinate systems, graphical addition/subtraction, components ($A_x, A_y$), unit vectors $\\hat{i}, \\hat{j}, \\hat{k}$, and quadrant correction for $\\arctan(A_y/A_x)$.',
    },
    midtermScope: 'full',
    hapBilgiler: [
      {
        badge: { tr: 'Bölge (Quadrant) Tuzağı', en: 'Quadrant Trap' },
        q: {
          tr: 'Hesap makinesi $\\theta = \\tan^{-1}(A_y / A_x)$ sonucunu $-90^\\circ$ ile $+90^\\circ$ arasında verir. II. veya III. bölgedeki bir vektörde ne yapılmalıdır?',
          en: 'Calculators return $\\tan^{-1}(A_y / A_x)$ only in $(-90^\\circ, +90^\\circ)$. What must you do for Quadrant II or III vectors?',
        },
        a: {
          tr: 'Eğer **$A_x < 0$** ise vektör II. veya III. bölgededir; hesap makinesinin verdiği açıya mutlaka **$+180^\\circ$** eklenmelidir! (Örn: $-22.6\\hat{i}-14.7\\hat{j}$ III. bölgededir: $33.1^\\circ + 180^\\circ = 213.1^\\circ$).',
          en: 'Whenever **$A_x < 0$**, the vector lies in Quadrant II or III, so you MUST add **$180^\\circ$** to the calculator angle! (e.g. $-22.6\\hat{i}-14.7\\hat{j} \\implies 33.1^\\circ + 180^\\circ = 213.1^\\circ$).',
        },
        pdfPage: 103,
      },
      {
        badge: { tr: 'Açı Referansı', en: 'Angle Reference' },
        q: {
          tr: 'Her zaman $A_x = A\\cos\\theta$ ve $A_y = A\\sin\\theta$ geçerli midir?',
          en: 'Are $A_x = A\\cos\\theta$ and $A_y = A\\sin\\theta$ always true?',
        },
        a: {
          tr: 'Sadece $\\theta$ açısı **$+x$ ekseninden saat yönünün tersine (CCW)** ölçüldüğünde geçerlidir! Eğer açı $+y$ ekseniyle veya $-x$ ekseniyle verilmişse önce $+x$ eksenine göre açıyı bulun ya da dik üçgenden komşu ($\\cos$) ve karşı ($\\sin$) kenarı okuyun.',
          en: 'Only when $\\theta$ is measured **CCW from the $+x$ axis**! If given relative to the $y$-axis or $-x$ axis, convert to standard angle or use adjacent ($\\cos$) / opposite ($\\sin$).',
        },
        pdfPage: 102,
      },
      {
        badge: { tr: 'Büyüklük vs Bileşen', en: 'Magnitude Check' },
        q: {
          tr: 'Bir vektörün bir bileşeninin büyüklüğü, vektörün kendi büyüklüğünden büyük olabilir mi?',
          en: 'Can the magnitude of a vector\'s component ever exceed the magnitude of the vector itself?',
        },
        a: {
          tr: '**Hayır.** $A = \\sqrt{A_x^2 + A_y^2}$ olduğundan $|A_x| \\le A$ ve $|A_y| \\le A$ daima sağlanır. Eşitlik yalnızca vektör o eksene paralelken oluşur.',
          en: '**No.** Since $A = \\sqrt{A_x^2 + A_y^2}$, $|A_x|\\le A$ and $|A_y|\\le A$ always hold.',
        },
        pdfPage: 103,
      },
    ],
    summaryA4: [
      {
        h: { tr: '1. Kutupsal ↔ Kartezyen & Birim Vektörler (s. 96–107)', en: '1. Polar ↔ Cartesian & Unit Vectors (p. 96–107)' },
        items: [
          { tr: 'Kutupsal $(r, \\theta) \\to$ Kartezyen: $x = r\\cos\\theta$, $y = r\\sin\\theta$.', en: 'Polar $(r,\\theta) \\to$ Cartesian: $x = r\\cos\\theta$, $y = r\\sin\\theta$.' },
          { tr: 'Kartezyen $(x, y) \\to$ Kutupsal: $r = \\sqrt{x^2 + y^2}$, $\\tan\\theta = \\frac{y}{x}$ ($x<0$ ise $+180^\\circ$ ekle).', en: 'Cartesian $(x,y) \\to$ Polar: $r = \\sqrt{x^2+y^2}$, $\\tan\\theta = y/x$ (add $180^\\circ$ if $x<0$).' },
          { tr: 'Bileşenlerle toplama/çıkarma: $\\vec{R} = \\vec{A} + \\vec{B} = (A_x+B_x)\\hat{i} + (A_y+B_y)\\hat{j} + (A_z+B_z)\\hat{k}$.', en: 'Component arithmetic: $\\vec{R} = (A_x+B_x)\\hat{i} + (A_y+B_y)\\hat{j} + (A_z+B_z)\\hat{k}$.' },
          { tr: 'Birim vektör yönü: $\\hat{u}_A = \\frac{\\vec{A}}{|\\vec{A}|}$.', en: 'Unit direction vector: $\\hat{u}_A = \\frac{\\vec{A}}{|\\vec{A}|}$.' },
        ],
      },
    ],
    quiz: [
      {
        q: {
          tr: '2023–24 Vize S5: $\\vec{A} + \\vec{B} = \\vec{C}$ işleminde $A = 12.0\\,\\text{m}$ ($+x$ ile $37.0^\\circ$ CCW) ve $C = 15.0\\,\\text{m}$ ($-x$ ekseni ile saat yönünün tersinde $30.0^\\circ$) ise $\\vec{B}$ vektörünün $+x$ ekseniyle yaptığı açı kaç derecedir?',
          en: '2023–24 Midterm Q5: In $\\vec{A} + \\vec{B} = \\vec{C}$, $A = 12.0\\,\\text{m}$ at $37.0^\\circ$ CCW from $+x$ and $C = 15.0\\,\\text{m}$ at $30.0^\\circ$ CCW from $-x$. Find the angle of $\\vec{B}$ from $+x$.',
        },
        opts: [
          { tr: '$180^\\circ$', en: '$180^\\circ$' },
          { tr: '$199^\\circ$', en: '$199^\\circ$' },
          { tr: '$213^\\circ$', en: '$213^\\circ$' },
          { tr: '$225^\\circ$', en: '$225^\\circ$' },
          { tr: '$237^\\circ$', en: '$237^\\circ$' },
        ],
        ans: 2,
        expSteps: [
          { tr: '1) $\\vec{A}$ bileşenleri: $A_x = 12\\cos 37^\\circ = 9.60$, $A_y = 12\\sin 37^\\circ = 7.20$.', en: '1) $\\vec{A}$ components: $A_x = 12\\cos 37^\\circ = 9.60$, $A_y = 12\\sin 37^\\circ = 7.20$.' },
          { tr: '2) $\\vec{C}$ yönü $-x$ ekseninden CCW $30^\\circ$ yani $+x$’ten $180^\\circ + 30^\\circ = 210^\\circ$’dir: $C_x = 15\\cos 210^\\circ = -13.0$, $C_y = 15\\sin 210^\\circ = -7.50$.', en: '2) $\\vec{C}$ is at $180^\\circ + 30^\\circ = 210^\\circ$ CCW from $+x$: $C_x = -13.0$, $C_y = -7.50$.' },
          { tr: '3) $\\vec{B} = \\vec{C} - \\vec{A} = (-13.0 - 9.60)\\hat{i} + (-7.50 - 7.20)\\hat{j} = -22.6\\hat{i} - 14.7\\hat{j}$.', en: '3) $\\vec{B} = \\vec{C} - \\vec{A} = -22.6\\hat{i} - 14.7\\hat{j}$.' },
          { tr: '4) Her iki bileşen negatif olduğu için vektör III. bölgededir: $\\theta = 180^\\circ + \\tan^{-1}\\!\\left(\\frac{-14.7}{-22.6}\\right) = 180^\\circ + 33.1^\\circ = 213^\\circ$.', en: '4) Both components are negative (Quadrant III): $\\theta = 180^\\circ + \\tan^{-1}(14.7/22.6) = 213^\\circ$.' },
        ],
        keyTakeaway: {
          tr: '$-x$ ekseniyle saatin tersi yönde $\\alpha$ demek, standart açı olarak $180^\\circ + \\alpha$ demektir. III. bölgede $+180^\\circ$ eklemeyi unutmayın!',
          en: 'CCW from $-x$ means $180^\\circ + \\alpha$. Always add $180^\\circ$ in Quadrants II & III.',
        },
        pdfPage: 104,
      },
      {
        q: {
          tr: '2025 Vize S11: $\\vec{A} = (3\\hat{i} + 2\\hat{j})$ ve $\\vec{B} = (\\hat{i} - 2\\hat{j})$ vektörleri için $2\\vec{A} - \\vec{B}$ vektörünün $+x$ ekseni ile yaptığı açı nedir?',
          en: '2025 Midterm Q11: Given $\\vec{A} = 3\\hat{i} + 2\\hat{j}$ and $\\vec{B} = \\hat{i} - 2\\hat{j}$, find the angle between $2\\vec{A} - \\vec{B}$ and the $+x$ axis.',
        },
        opts: [
          { tr: '$20.2^\\circ$', en: '$20.2^\\circ$' },
          { tr: '$39.8^\\circ$', en: '$39.8^\\circ$' },
          { tr: '$50.2^\\circ$', en: '$50.2^\\circ$' },
          { tr: '$56.3^\\circ$', en: '$56.3^\\circ$' },
          { tr: '$64.7^\\circ$', en: '$64.7^\\circ$' },
        ],
        ans: 2,
        expSteps: [
          { tr: '1) $2\\vec{A} = 6\\hat{i} + 4\\hat{j}$.', en: '1) $2\\vec{A} = 6\\hat{i} + 4\\hat{j}$.' },
          { tr: '2) $\\vec{R} = 2\\vec{A} - \\vec{B} = (6 - 1)\\hat{i} + (4 - (-2))\\hat{j} = 5\\hat{i} + 6\\hat{j}$.', en: '2) $\\vec{R} = 2\\vec{A} - \\vec{B} = 5\\hat{i} + 6\\hat{j}$.' },
          { tr: '3) Her iki bileşen pozitif (I. bölge): $\\theta = \\tan^{-1}(6/5) = \\tan^{-1}(1.2) = 50.2^\\circ$.', en: '3) Quadrant I: $\\theta = \\tan^{-1}(6/5) = 50.2^\\circ$.' },
        ],
        keyTakeaway: {
          tr: 'Eksi işaretini dağıtırken $-(-2\\hat{j}) = +2\\hat{j}$ işaret hatasına dikkat edin!',
          en: 'Watch the double negative when subtracting vector components: $4 - (-2) = +6$.',
        },
        pdfPage: 105,
      },
    ],
    slides: [
      {
        n: 96,
        t: { tr: '3.1 Koordinat Sistemleri (Kartezyen ↔ Kutupsal)', en: '3.1 Coordinate Systems' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 3 s.96 · Kutupsal ve Dik Koordinatlar', en: 'Serway Ch. 3 p.96 · Polar & Cartesian Coordinates' },
        explanation: {
          tr: 'Bir nokta $(x,y)$ veya $(r,\\theta)$ olarak tanımlanır. Dönüşüm denklemleri dik üçgen trigonometrisinden gelir ve $x<0$ durumunda $+180^\\circ$ bölge düzeltmesi gerektirir.',
          en: 'A point in a plane is described by $(x,y)$ or $(r,\\theta)$ via right-triangle trigonometry with Quadrant II/III angle adjustments.',
        },
        summaryPoints: [
          { tr: '$r = \\sqrt{x^2+y^2}$ daima pozitiftir.', en: '$r = \\sqrt{x^2+y^2}$ is always positive.' },
          { tr: 'Açı tanımlanırken referans ekseni dikkatle okunmalıdır.', en: 'Always verify which axis the angle is measured from.' },
        ],
        keyFormula: '$x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\quad r = \\sqrt{x^2+y^2}, \\quad \\tan\\theta = \\frac{y}{x}$',
      },
      {
        n: 102,
        t: { tr: '3.4 Vektör Bileşenleri ve Birim Vektörler', en: '3.4 Components and Unit Vectors' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 3 s.102 · İzdüşüm ve i, j, k Gösterimi', en: 'Serway Ch. 3 p.102 · Projections and Unit Vectors' },
        explanation: {
          tr: 'Grafik çizimi yerine analitik bileşen toplamı sıfır hata sağlar: $\\vec{R} = \\vec{A} + \\vec{B}$ için her eksen kendi içinde bağımsızca toplanır.',
          en: 'Analytical component addition avoids graphical measurement errors: sum $x$, $y$, and $z$ components independently.',
        },
        summaryPoints: [
          { tr: '$R_x = A_x + B_x$, $R_y = A_y + B_y$.', en: '$R_x = A_x + B_x$, $R_y = A_y + B_y$.' },
          { tr: '3B uzayda büyüklük: $R = \\sqrt{R_x^2 + R_y^2 + R_z^2}$.', en: '3D magnitude: $R = \\sqrt{R_x^2 + R_y^2 + R_z^2}$.' },
        ],
        keyFormula: '$\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}$',
      },
    ],
  },

  /* ============================================================
     MODÜL 4: BÖLÜM 4 — İKİ BOYUTTA HAREKET (2D MOTION)
     ============================================================ */
  {
    id: 'f4',
    tag: { tr: 'Bölüm 4', en: 'Chapter 4' },
    title: {
      tr: 'İki Boyutta Hareket: Eğik Atış, Dairesel İvme ve Bağıl Hız',
      en: 'Motion in Two Dimensions: Projectile, Circular Accel & Relative Velocity',
    },
    chapterLabel: { tr: 'Serway Ch. 4', en: 'Serway Ch. 4' },
    pageRange: 's. 114–146',
    pdfFile: '04_Motion_in_Two_Dimensions.pdf',
    pdfUrl: `${R2_BASE_URL}/04_Motion_in_Two_Dimensions.pdf`,
    pageOffset: 113,
    desc: {
      tr: '2B konum/hız/ivme vektörleri, $x$ ve $y$ eksenlerinin bağımsızlığı, eğik atış (menzil, max yükseklik, bina/kayalık atışları), düzgün/düzgün olmayan dairesel ivme ($a_r, a_t$) ve bağıl hız.',
      en: '2D position/velocity/acceleration vectors, independence of $x$ and $y$ motion, projectile motion (range, apex, cliff launches), radial/tangential acceleration ($a_r, a_t$), and relative velocity.',
    },
    midtermScope: 'full',
    hapBilgiler: [
      {
        badge: { tr: 'Menzil Formülü Tuzağı', en: 'Range Formula Trap' },
        q: {
          tr: '$R = \\frac{v_i^2 \\sin(2\\theta_i)}{g}$ menzil formülü bina veya kayalık tepesinden atılan bir cisim için kullanılabilir mi?',
          en: 'Can the range equation $R = \\frac{v_i^2 \\sin(2\\theta_i)}{g}$ be used for projectiles launched from a cliff or building roof?',
        },
        a: {
          tr: '**ASLA!** $R$ ve $h_{\\max}$ kısa yolları **yalnızca atış ve iniş yüksekliği aynı ($\\Delta y = 0$)** olduğunda geçerlidir. Yükseklik farkı ($\\Delta y \\ne 0$) varsa mutlaka $x(t) = v_{xi}t$ ve $y(t) = y_i + v_{yi}t - \\frac{1}{2}gt^2$ denklemleri çözülmelidir!',
          en: '**NEVER!** The range shortcut is valid **only when launch and landing elevations match ($\\Delta y = 0$)**. With any cliff or building height, solve $x(t)$ and $y(t)$ directly!',
        },
        pdfPage: 123,
      },
      {
        badge: { tr: 'Teğetsel + Merkezcil İvme', en: 'Total Circular Accel' },
        q: {
          tr: 'Dairesel bir virajda hızlanan veya yavaşlayan bir trenin (2023–24 Vize S8) toplam ivmesi nasıl bulunur?',
          en: 'How do you find the total acceleration of a train slowing down or speeding up along a circular bend (2023–24 Q8)?',
        },
        a: {
          tr: 'İki bileşen birbirine daima diktir: Merkezcil (radyal) ivme $a_r = \\frac{v^2}{r}$ (merkeze doğru) ve teğetsel ivme $a_t = \\frac{dv}{dt}$ (hız değişiminden). Toplam ivme büyüklüğü: $a = \\sqrt{a_r^2 + a_t^2}$.',
          en: 'The two components are always perpendicular: radial $a_r = v^2/r$ (inward) and tangential $a_t = dv/dt$ (along tangent). Total magnitude: $a = \\sqrt{a_r^2 + a_t^2}$.',
        },
        pdfPage: 130,
      },
      {
        badge: { tr: 'Eğik Atışta Tepe Hızı', en: 'Projectile Speed at Apex' },
        q: {
          tr: 'Eğik atılan bir merminin yörüngenin en tepe noktasındaki hızı ve ivmesi nedir?',
          en: 'What are the velocity and acceleration of a projectile at its highest point?',
        },
        a: {
          tr: 'Tepe noktasında düşey hız $v_y = 0$’dır; ancak yatay hız $v_x = v_i\\cos\\theta_i$ sabit kaldığından **hız sıfır değildir!** İvme ise yol boyunca daima $\\vec{a} = -g\\hat{j}$ (aşağı doğru) sabit kalır.',
          en: 'At the peak, $v_y = 0$ while $v_x = v_i\\cos\\theta_i$ stays constant, so **speed is NOT zero!** Acceleration remains $\\vec{a} = -g\\hat{j}$ throughout.',
        },
        pdfPage: 121,
      },
      {
        badge: { tr: 'Bağıl Hız Sırası', en: 'Relative Velocity Order' },
        q: {
          tr: 'A’nın B’ye göre hızı $\\vec{v}_{AB}$ nasıl yazılır ve indis sırası nasıl akılda tutulur?',
          en: 'How is the velocity of A relative to B ($\\vec{v}_{AB}$) written and remembered?',
        },
        a: {
          tr: '$\\vec{v}_{AB} = \\vec{v}_{A} - \\vec{v}_{B}$ (“bakan çıkarılır”). Genel zincir kuralı: $\\vec{v}_{AC} = \\vec{v}_{AB} + \\vec{v}_{BC}$ (içteki $B$ harfleri sadeleşir).',
          en: '$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$ (subtract the observer). Chain rule: $\\vec{v}_{AC} = \\vec{v}_{AB} + \\vec{v}_{BC}$.',
        },
        pdfPage: 133,
      },
    ],
    summaryA4: [
      {
        h: { tr: '1. Eğik Atış & Yörünge Denklemleri (s. 120–127)', en: '1. Projectile & Trajectory Equations (p. 120–127)' },
        items: [
          { tr: 'Yatay ($a_x = 0$): $v_x = v_i\\cos\\theta_i$, $x_f - x_i = (v_i\\cos\\theta_i)t$.', en: 'Horizontal ($a_x=0$): $v_x = v_i\\cos\\theta_i$, $\\Delta x = (v_i\\cos\\theta_i)t$.' },
          { tr: 'Düşey ($a_y = -g$): $v_y = v_i\\sin\\theta_i - gt$, $y_f - y_i = (v_i\\sin\\theta_i)t - \\frac{1}{2}gt^2$.', en: 'Vertical ($a_y=-g$): $v_y = v_i\\sin\\theta_i - gt$, $\\Delta y = (v_i\\sin\\theta_i)t - \\frac{1}{2}gt^2$.' },
          { tr: 'Yörünge parabolü: $y = (\\tan\\theta_i)x - \\frac{g}{2 v_i^2 \\cos^2\\theta_i} x^2$.', en: 'Trajectory: $y = (\\tan\\theta_i)x - \\frac{g}{2 v_i^2 \\cos^2\\theta_i} x^2$.' },
          { tr: 'Simetrik seviye ($\\Delta y = 0$): $h_{\\max} = \\frac{v_i^2\\sin^2\\theta_i}{2g}$, $R = \\frac{v_i^2\\sin(2\\theta_i)}{g}$.', en: 'Level ground ($\\Delta y = 0$): $h_{\\max} = \\frac{v_i^2\\sin^2\\theta_i}{2g}$, $R = \\frac{v_i^2\\sin(2\\theta_i)}{g}$.' },
        ],
      },
      {
        h: { tr: '2. Dairesel İvme & Bağıl Hareket (s. 128–135)', en: '2. Circular Acceleration & Relative Motion (p. 128–135)' },
        items: [
          { tr: 'Merkezcil ivme: $a_c = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}$ (daima merkeze yöneliktir).', en: 'Centripetal acceleration: $a_c = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}$ (always inward).' },
          { tr: 'Düzgün olmayan dairesel hareket: $a_t = \\frac{d|\\vec{v}|}{dt}$, $a = \\sqrt{a_r^2 + a_t^2}$.', en: 'Nonuniform circular motion: $a_t = \\frac{d|\\vec{v}|}{dt}$, $a = \\sqrt{a_r^2 + a_t^2}$.' },
          { tr: 'Bağıl hız ve ivme: $\\vec{v}_{PA} = \\vec{v}_{PB} + \\vec{v}_{BA}$; sabit hızlı referanslarda $\\vec{a}_{PA} = \\vec{a}_{PB}$.', en: 'Relative velocity: $\\vec{v}_{PA} = \\vec{v}_{PB} + \\vec{v}_{BA}$; for inertial frames $\\vec{a}_{PA} = \\vec{a}_{PB}$.' },
        ],
      },
    ],
    quiz: [
      {
        q: {
          tr: '2025 Vize S20: $45.0\\,\\text{m}$ yüksekliğindeki bir binanın tepesinden bir top yatay eksenle yukarı doğru $30.0^\\circ$ açı yapacak şekilde $20.0\\,\\text{m/s}$ hızla fırlatılıyor. Top yere çarpmadan hemen önce hızı kaç $\\text{m/s}$ olur? ($g = 10\\,\\text{m/s}^2$ veya $9.8\\,\\text{m/s}^2$)',
          en: '2025 Midterm Q20: A ball is thrown from the top of a $45.0\\,\\text{m}$ building at $20.0\\,\\text{m/s}$ at $30.0^\\circ$ above horizontal. What is its speed just before hitting the ground?',
        },
        opts: [
          { tr: '$20.0\\,\\text{m/s}$', en: '$20.0\\,\\text{m/s}$' },
          { tr: '$26.5\\,\\text{m/s}$', en: '$26.5\\,\\text{m/s}$' },
          { tr: '$35.8\\,\\text{m/s}$', en: '$35.8\\,\\text{m/s}$' },
          { tr: '$40.0\\,\\text{m/s}$', en: '$40.0\\,\\text{m/s}$' },
          { tr: '$42.2\\,\\text{m/s}$', en: '$42.2\\,\\text{m/s}$' },
        ],
        ans: 2,
        expSteps: [
          { tr: '1) Başlangıç bileşenleri: $v_{xi} = 20\\cos 30^\\circ = 10\\sqrt{3} \\approx 17.32\\,\\text{m/s}$, $v_{yi} = 20\\sin 30^\\circ = 10.0\\,\\text{m/s}$.', en: '1) Initial components: $v_{xi} = 20\\cos 30^\\circ = 17.32\\,\\text{m/s}$, $v_{yi} = 20\\sin 30^\\circ = 10.0\\,\\text{m/s}$.' },
          { tr: '2) Yatay hız korunur: $v_{xf} = 17.32\\,\\text{m/s}$.', en: '2) Horizontal speed stays constant: $v_{xf} = 17.32\\,\\text{m/s}$.' },
          { tr: '3) Düşey hız için ($\\Delta y = -45.0\\,\\text{m}, g = 9.8\\,\\text{m/s}^2$): $v_{yf}^2 = v_{yi}^2 - 2g\\Delta y = 10^2 - 2(9.8)(-45) = 100 + 882 = 982$.', en: '3) Vertical speed using $\\Delta y = -45.0\\,\\text{m}$: $v_{yf}^2 = 10^2 - 2(9.8)(-45) = 982$.' },
          { tr: '4) Toplam hız: $v_f = \\sqrt{v_{xf}^2 + v_{yf}^2} = \\sqrt{300 + 982} = \\sqrt{1282} \\approx 35.8\\,\\text{m/s}$ (enerjiyle de $v_f = \\sqrt{v_i^2 + 2gh} = \\sqrt{400 + 882} = 35.8\\,\\text{m/s}$ bulunur!).', en: '4) Total speed: $v_f = \\sqrt{300 + 982} = 35.8\\,\\text{m/s}$ (equivalently by energy: $v_f = \\sqrt{v_i^2 + 2gh}$).' },
        ],
        keyTakeaway: {
          tr: 'Sadece son sürat sorulduğunda zamana gerek duymadan $v_f = \\sqrt{v_i^2 + 2gh}$ (enerji korunumu) atış açısını bile bilmeden 10 saniyede doğru cevabı verir!',
          en: 'When only final speed is asked, $v_f = \\sqrt{v_i^2 + 2gh}$ solves it in seconds independently of launch angle.',
        },
        pdfPage: 124,
      },
      {
        q: {
          tr: '2023–24 Vize S8: Bir tren $R = 100\\,\\text{m}$ yarıçaplı dairesel virajı dönerken süratini $15.0\\,\\text{s}$ içinde sabit bir oranla $90.0\\,\\text{km/saat}$’ten $36.0\\,\\text{km/saat}$’e düşürüyor. Süratin $36.0\\,\\text{km/saat}$’e düştüğü anda toplam ivmesi kaç $\\text{m/s}^2$’dir?',
          en: '2023–24 Midterm Q8: A train rounds a circular curve of radius $100\\,\\text{m}$ while uniformly reducing its speed from $90.0\\,\\text{km/h}$ to $36.0\\,\\text{km/h}$ in $15.0\\,\\text{s}$. What is its total acceleration when speed reaches $36.0\\,\\text{km/h}$?',
        },
        opts: [
          { tr: '$0.71\\,\\text{m/s}^2$', en: '$0.71\\,\\text{m/s}^2$' },
          { tr: '$1.00\\,\\text{m/s}^2$', en: '$1.00\\,\\text{m/s}^2$' },
          { tr: '$1.41\\,\\text{m/s}^2$', en: '$1.41\\,\\text{m/s}^2$' },
          { tr: '$2.29\\,\\text{m/s}^2$', en: '$2.29\\,\\text{m/s}^2$' },
          { tr: '$2.53\\,\\text{m/s}^2$', en: '$2.53\\,\\text{m/s}^2$' },
        ],
        ans: 2,
        expSteps: [
          { tr: '1) Birimleri $\\text{m/s}$’ye çevirelim: $v_i = 90 / 3.6 = 25\\,\\text{m/s}$, $v_f = 36 / 3.6 = 10\\,\\text{m/s}$.', en: '1) Convert speeds: $v_i = 25\\,\\text{m/s}$, $v_f = 10\\,\\text{m/s}$.' },
          { tr: '2) Teğetsel ivme: $a_t = \\frac{v_f - v_i}{\\Delta t} = \\frac{10 - 25}{15} = -1.00\\,\\text{m/s}^2$.', en: '2) Tangential acceleration: $a_t = \\frac{10 - 25}{15} = -1.00\\,\\text{m/s}^2$.' },
          { tr: '3) İstenen andaki merkezcil ivme: $a_r = \\frac{v_f^2}{R} = \\frac{10^2}{100} = 1.00\\,\\text{m/s}^2$.', en: '3) Radial acceleration at $v_f = 10\\,\\text{m/s}$: $a_r = \\frac{10^2}{100} = 1.00\\,\\text{m/s}^2$.' },
          { tr: '4) Dik bileşenlerden toplam ivme: $a = \\sqrt{a_r^2 + a_t^2} = \\sqrt{1^2 + (-1)^2} = \\sqrt{2} \\approx 1.41\\,\\text{m/s}^2$.', en: '4) Total magnitude: $a = \\sqrt{1^2 + (-1)^2} = \\sqrt{2} \\approx 1.41\\,\\text{m/s}^2$.' },
        ],
        keyTakeaway: {
          tr: 'Yavaşlayan dairesel harekette yalnızca $v^2/r$’yi bulup bırakmayın; teğetsel yavaşlama ivmesi $a_t$ ile vektörel bileşke ($\\sqrt{a_r^2+a_t^2}$) alın.',
          en: 'Don\'t stop at $v^2/r$: combine perpendicular $a_r$ and $a_t$ via Pythagoras.',
        },
        pdfPage: 130,
      },
    ],
    slides: [
      {
        n: 120,
        t: { tr: '4.3 Eğik Atış Hareketi (Projectile Motion)', en: '4.3 Projectile Motion' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 4 s.120 · Yatay ve Düşey Bileşenlerin Bağımsızlığı', en: 'Serway Ch. 4 p.120 · Independence of Horizontal and Vertical Motion' },
        explanation: {
          tr: 'Eğik atış iki dik eksenin süperpozisyonudur: Yatayda sabit hızlı hareket ($a_x = 0$), düşeyde ise sabit $-g$ ivmeli serbest düşme. İki ekseni birbirine bağlayan tek ortak değişken zaman $t$’dir.',
          en: 'Projectile motion superposes constant horizontal velocity ($a_x = 0$) with constant downward acceleration ($a_y = -g$), linked solely by time $t$.',
        },
        summaryPoints: [
          { tr: 'Tepe noktasında $v_y = 0 \\implies t_{\\text{tepe}} = \\frac{v_i\\sin\\theta_i}{g}$.', en: 'At apex $v_y = 0 \\implies t_{\\text{peak}} = \\frac{v_i\\sin\\theta_i}{g}$.' },
          { tr: 'Aynı yükseklikte $\\theta_i = 45^\\circ$ maksimum menzil verir.', en: 'On level ground, $\\theta_i = 45^\\circ$ maximizes range.' },
        ],
        keyFormula: '$x_f = x_i + (v_i\\cos\\theta_i)t, \\quad y_f = y_i + (v_i\\sin\\theta_i)t - \\frac{1}{2}gt^2$',
      },
      {
        n: 130,
        t: { tr: '4.5 Teğetsel ve Radyal İvme', en: '4.5 Tangential and Radial Acceleration' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 4 s.130 · Eğri Yörüngede İvme Bileşenleri', en: 'Serway Ch. 4 p.130 · Acceleration Along Curved Path' },
        explanation: {
          tr: 'Eğrisel bir yolda hızın büyüklüğü değişiyorsa ivme yalnızca merkeze doğru değildir; teğet boyunca uzanan $a_t$ ve eğrilik merkezine bakan $a_r$ bileşenlerinin vektörel toplamıdır.',
          en: 'When speed changes along a curve, total acceleration is the vector sum of tangential acceleration $a_t$ (changes speed) and radial acceleration $a_r$ (changes direction).',
        },
        summaryPoints: [
          { tr: '$a_t = \\frac{d|\\vec{v}|}{dt}$ hızın büyüklüğünü değiştirir.', en: '$a_t = d|v|/dt$ changes speed.' },
          { tr: '$a_r = -a_c = -\\frac{v^2}{r}$ yönü değiştirir.', en: '$a_r = -v^2/r$ changes velocity direction.' },
        ],
        keyFormula: '$\\vec{a} = \\vec{a}_r + \\vec{a}_t, \\quad |\\vec{a}| = \\sqrt{\\left(\\frac{v^2}{r}\\right)^2 + \\left(\\frac{dv}{dt}\\right)^2}$',
      },
    ],
  },
];
