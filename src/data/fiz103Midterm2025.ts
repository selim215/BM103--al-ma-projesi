import { FIZ103PastMidtermPaper } from '../types/fiz103';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const FIZ103_MIDTERM_2025: FIZ103PastMidtermPaper = {
  id: '2025-vize-a',
  yearLabel: { tr: '2025–2026 Vize', en: '2025–2026 Midterm' },
  groupLabel: { tr: 'Grup A · Ver4', en: 'Group A · Ver4' },
  examDate: '2025',
  durationMin: 110,
  pdfFile: 'FIZ103_2025_VI_ZE-A_Ver4_3dd32aa9.pdf',
  pdfUrl: `${R2_BASE_URL}/FIZ103_2025_VI_ZE-A_Ver4_3dd32aa9.pdf`,
  pdfLabel: 'FIZ103 2025 Vize A (Ver4)',
  summaryNote: {
    tr: '20 çoktan seçmeli soru — eğik düzlem, vektör toplamı, v–t ve F–x grafikleri, tepe–çukur dairesel hareket, konik sarkaç, yay–sürtünme ve U(x) potansiyel enerji.',
    en: '20 multiple-choice questions — inclines, vector addition, v–t and F–x graphs, hill-valley circular motion, conical pendulum, spring-friction, and U(x) potential energy.',
  },
  questions: [
    {
      num: 1,
      type: 'mcq',
      topicTag: { tr: 'Eğik Düzlem Kinematiği', en: 'Incline Kinematics' },
      questionLatex: {
        tr: 'Bir bloğa $\\theta = 20.0^\\circ$ açılı sürtünmesiz bir eğik düzlemin alt ucunda $5.00\\text{ m/s}$ başlangıç sürati verilmiştir. Blok durmadan önce eğik düzlem boyunca kaç metre yol alır? ($g = 9.80\\text{ m/s}^2$)',
        en: 'A block is given an initial speed of $5.00\\text{ m/s}$ at the bottom of a frictionless incline angled at $\\theta = 20.0^\\circ$. How far up the incline does it travel before stopping? ($g = 9.80\\text{ m/s}^2$)',
      },
      options: [
        { tr: '$3.73\\text{ m}$', en: '$3.73\\text{ m}$' },
        { tr: '$2.58\\text{ m}$', en: '$2.58\\text{ m}$' },
        { tr: '$2.03\\text{ m}$', en: '$2.03\\text{ m}$' },
        { tr: '$1.36\\text{ m}$', en: '$1.36\\text{ m}$' },
        { tr: '$0.921\\text{ m}$', en: '$0.921\\text{ m}$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (3.73 m)', en: 'A (3.73 m)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Eksen Seçimi:** Eğik düzlem boyunca yukarı yön $+x$ seçilirse sürtünme olmadığından $\\sum F_x = -mg\\sin\\theta = ma_x$.',
          en: '**1. Axis Choice:** With $+x$ up the incline and zero friction, $\\sum F_x = -mg\\sin\\theta = ma_x$.',
        },
        {
          tr: '**2. İvme Hesabı:** Kütleler sadeleşir: $a_x = -9.80\\sin 20.0^\\circ = -3.35\\text{ m/s}^2$.',
          en: '**2. Acceleration:** $a_x = -9.80\\sin 20.0^\\circ = -3.35\\text{ m/s}^2$.',
        },
        {
          tr: '**3. Zamansız Hız Denklemi:** $0 = (5.00)^2 + 2(-3.35)\\Delta x \\implies \\Delta x = \\dfrac{25.0}{6.70} \\approx 3.73\\text{ m}$.',
          en: '**3. Distance:** $0 = 5.00^2 + 2(-3.35)\\Delta x \\implies \\Delta x \\approx 3.73\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Sürtünmesiz eğik düzlemde ivme kütleden bağımsız olarak her zaman $g\\sin\\theta$ büyüklüğündedir.',
        en: 'On a frictionless incline, acceleration magnitude is $g\\sin\\theta$, independent of mass.',
      },
    },
    {
      num: 2,
      type: 'mcq',
      topicTag: { tr: 'Newton 2. Yasası · Vektörel İvme', en: 'Newton 2nd Law · Vector Acceleration' },
      questionLatex: {
        tr: 'Kütlesi $10.0\\text{ kg}$ olan cisme $\\vec{F}_1 = (-2.00\\hat{i} + 2.00\\hat{j})\\text{ N}$, $\\vec{F}_2 = (5.00\\hat{i} - 3.00\\hat{j})\\text{ N}$ ve $\\vec{F}_3 = (-23.0\\hat{i})\\text{ N}$ kuvvetleri etki etmektedir. Cisim durgun halden harekete başlarsa $10.0\\text{ s}$ sonraki hız vektörü ($\\text{m/s}$) nedir?',
        en: 'A $10.0\\text{ kg}$ object is acted on by $\\vec{F}_1 = (-2.00\\hat{i} + 2.00\\hat{j})\\text{ N}$, $\\vec{F}_2 = (5.00\\hat{i} - 3.00\\hat{j})\\text{ N}$, and $\\vec{F}_3 = (-23.0\\hat{i})\\text{ N}$. Starting from rest, find its velocity vector after $10.0\\text{ s}$.',
      },
      options: [
        { tr: '$-43.2\\hat{i} - 0.60\\hat{j}$', en: '$-43.2\\hat{i} - 0.60\\hat{j}$' },
        { tr: '$-37.5\\hat{i} - 0.90\\hat{j}$', en: '$-37.5\\hat{i} - 0.90\\hat{j}$' },
        { tr: '$-30.7\\hat{i} - 1.50\\hat{j}$', en: '$-30.7\\hat{i} - 1.50\\hat{j}$' },
        { tr: '$-25.1\\hat{i} - 0.20\\hat{j}$', en: '$-25.1\\hat{i} - 0.20\\hat{j}$' },
        { tr: '$-20.0\\hat{i} - 1.00\\hat{j}$', en: '$-20.0\\hat{i} - 1.00\\hat{j}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (-20.0i - 1.00j m/s)', en: 'E (-20.0i - 1.00j m/s)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Bileşke Kuvvet:** $\\sum\\vec{F} = (-2.00 + 5.00 - 23.0)\\hat{i} + (2.00 - 3.00)\\hat{j} = (-20.0\\hat{i} - 1.00\\hat{j})\\text{ N}$.',
          en: '**1. Net Force:** $\\sum\\vec{F} = (-20.0\\hat{i} - 1.00\\hat{j})\\text{ N}$.',
        },
        {
          tr: '**2. İvme ve Hız:** $\\vec{a} = \\sum\\vec{F}/m = (-2.00\\hat{i} - 0.10\\hat{j})\\text{ m/s}^2 \\implies \\vec{v} = \\vec{a}t = (-20.0\\hat{i} - 1.00\\hat{j})\\text{ m/s}$.',
          en: '**2. Acceleration & Velocity:** $\\vec{a} = (-2.00\\hat{i} - 0.10\\hat{j})\\text{ m/s}^2 \\implies \\vec{v} = (-20.0\\hat{i} - 1.00\\hat{j})\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: '$\\hat{i}$ ve $\\hat{j}$ bileşenleri birbirinden bağımsız toplanır ve zamanla çarpılır.',
        en: '$\\hat{i}$ and $\\hat{j}$ components are summed and integrated independently.',
      },
    },
    {
      num: 3,
      type: 'mcq',
      topicTag: { tr: 'Aşağı Yönlü İtme & Sürtünme', en: 'Downward Push & Kinetic Friction' },
      questionLatex: {
        tr: '$4.00\\text{ kg}$ kütleli blok, $20.0\\text{ N}$’luk $F$ kuvvetiyle yatayın $\\theta = 37.0^\\circ$ aşağısına doğru itiliyor. Zemin ile blok arasındaki $\\mu_k = 0.10$ ise bloğun ivmesi ($\\text{m/s}^2$) kaçtır? ($g = 9.80\\text{ m/s}^2$)',
        en: 'A $4.00\\text{ kg}$ block is pushed with $F = 20.0\\text{ N}$ at $\\theta = 37.0^\\circ$ below horizontal. With $\\mu_k = 0.10$, find its acceleration ($\\text{m/s}^2$).',
      },
      options: [
        { tr: '$1.05$', en: '$1.05$' },
        { tr: '$1.89$', en: '$1.89$' },
        { tr: '$2.73$', en: '$2.73$' },
        { tr: '$3.15$', en: '$3.15$' },
        { tr: '$4.21$', en: '$4.21$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (2.73 m/s²)', en: 'C (2.73 m/s²)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Düşey Denge:** Kuvvet aşağı bastırdığı için $n = mg + F\\sin 37.0^\\circ = 39.20 + 12.04 = 51.24\\text{ N}$.',
          en: '**1. Normal Force:** $n = mg + F\\sin 37.0^\\circ = 51.24\\text{ N}$.',
        },
        {
          tr: '**2. Sürtünme ve İvme:** $f_k = 0.10(51.24) = 5.12\\text{ N}$. $\\sum F_x = F\\cos 37.0^\\circ - f_k = 16.0 - 5.12 = 10.9\\text{ N} \\implies a = 10.9 / 4.00 = 2.73\\text{ m/s}^2$.',
          en: '**2. Friction & Acceleration:** $f_k = 5.12\\text{ N}$; $a = (16.0 - 5.12)/4.00 = 2.73\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: 'Aşağı doğru bastıran kuvvette $n = mg + F\\sin\\theta$ olur; $n=mg$ almak en yaygın hatadır.',
        en: 'Pushing downward adds $F\\sin\\theta$ to the normal force: $n = mg + F\\sin\\theta$.',
      },
    },
    {
      num: 4,
      type: 'mcq',
      topicTag: { tr: 'Türevle İvme & Net Kuvvet', en: 'Acceleration via Derivative & Net Force' },
      questionLatex: {
        tr: '$0.250\\text{ kg}$ kütleli parçacık $x(t) = -13.00 + 2.00t - 6.00t^2 + 3.00t^3$ denklemiyle hareket eder. $t = 1.00\\text{ s}$ anında parçacığa etki eden net kuvvet birim vektör gösteriminde kaç N’dur?',
        en: 'A $0.250\\text{ kg}$ particle moves as $x(t) = -13.00 + 2.00t - 6.00t^2 + 3.00t^3$. In unit-vector notation, find the net force at $t = 1.00\\text{ s}$.',
      },
      options: [
        { tr: '$2.85\\hat{i}$', en: '$2.85\\hat{i}$' },
        { tr: '$2.50\\hat{i}$', en: '$2.50\\hat{i}$' },
        { tr: '$2.50\\hat{j}$', en: '$2.50\\hat{j}$' },
        { tr: '$1.95\\hat{j}$', en: '$1.95\\hat{j}$' },
        { tr: '$1.50\\hat{i}$', en: '$1.50\\hat{i}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (1.50i N)', en: 'E (1.50i N)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. İvme (2. Türev):** $v_x = 2.00 - 12.00t + 9.00t^2 \\implies a_x = -12.00 + 18.00t$.',
          en: '**1. Second Derivative:** $a_x(t) = -12.00 + 18.00t$.',
        },
        {
          tr: '**2. $t=1.00\\text{ s}$:** $a_x(1.00) = 6.00\\text{ m/s}^2 \\implies \\vec{F} = 0.250(6.00)\\hat{i} = 1.50\\hat{i}\\text{ N}$.',
          en: '**2. Net Force:** $a_x(1.00) = 6.00\\text{ m/s}^2 \\implies \\vec{F} = 1.50\\hat{i}\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Hareket $x$ ekseni boyunca tanımlıysa kuvvet yalnızca $\\hat{i}$ bileşenine sahiptir.',
        en: '1D motion along $x$ produces force strictly in the $\\hat{i}$ direction.',
      },
    },
    {
      num: 5,
      type: 'mcq',
      topicTag: { tr: 'v–t Grafiği Yorumlama', en: 'Interpreting v–t Graphs' },
      questionLatex: {
        tr: 'Verilen $v\\text{–}t$ grafiğinde ($t=100\\text{ s}$ ve $200\\text{ s}$’de $v=150\\text{ m/s}$, $t=350\\text{ s}$’de $v=0$, $t=400\\text{ s}$’de $v=-50\\text{ m/s}$):\\nI. $100\\text{–}350\\text{ s}$ aralığında $a_{\\text{ort}} = -0.6\\text{ m/s}^2$’dir.\\nII. $t = 200\\text{ s}$’de cisim yön değiştirmiştir.\\nIII. $350\\text{–}400\\text{ s}$ aralığında ivme pozitiftir.\\nIV. $t = 400\\text{ s}$ en yavaş olduğu andır.\\nHangileri doğrudur?',
        en: 'From the $v\\text{–}t$ graph ($v=150\\text{ m/s}$ at $100\\text{–}200\\text{ s}$, $v=0$ at $350\\text{ s}$, $v=-50\\text{ m/s}$ at $400\\text{ s}$): I. $a_{\\text{avg}}(100\\text{–}350) = -0.6\\text{ m/s}^2$; II. reverses at $200\\text{ s}$; III. positive acceleration on $350\\text{–}400\\text{ s}$; IV. slowest at $400\\text{ s}$. Which are true?',
      },
      options: [
        { tr: 'Yalnız I', en: 'I only' },
        { tr: 'I ve III', en: 'I and III' },
        { tr: 'II ve III', en: 'II and III' },
        { tr: 'II ve IV', en: 'II and IV' },
        { tr: 'I, III ve IV', en: 'I, III and IV' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (Yalnız I)', en: 'A (I only)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**I. Doğru:** $a_{\\text{ort}} = (0 - 150) / (350 - 100) = -0.6\\text{ m/s}^2$.',
          en: '**I. True:** $a_{\\text{avg}} = (0 - 150) / 250 = -0.6\\text{ m/s}^2$.',
        },
        {
          tr: '**II, III, IV Yanlış:** Yön değiştirme ve en yavaş an $v=0$ olan $t=350\\text{ s}$’dir; $350\\text{–}400\\text{ s}$ arasında eğim negatif olduğundan ivme negatiftir.',
          en: '**II, III, IV False:** Reversal and zero speed happen at $t=350\\text{ s}$; slope on $350\\text{–}400\\text{ s}$ is negative.',
        },
      ],
      keyTakeaway: {
        tr: '$v\\text{–}t$ grafiğinde yön değiştirme hız eğrisinin zaman eksenini kestiği ($v=0$) andır.',
        en: 'Turning points occur where $v(t)$ crosses zero, not at peaks.',
      },
    },
    {
      num: 6,
      type: 'mcq',
      topicTag: { tr: 'Tepki Süresi & Fren Mesafesi', en: 'Reaction Time & Braking Distance' },
      questionLatex: {
        tr: '$21\\text{ m/s}$ sabit hızla giden kamyon $110\\text{ m}$ ileride duran arabayı fark eder. Bir tepki süresinden sonra $-3\\text{ m/s}^2$ ivmeyle frenleyerek tam çarpmadan durur. Frenler devreye girene kadar kamyon kaç metre yol almıştır?',
        en: 'A truck at $21\\text{ m/s}$ spots a stopped car $110\\text{ m}$ ahead, reacts, then brakes at $-3\\text{ m/s}^2$ to stop just in time. How far did it travel before braking?',
      },
      options: [
        { tr: '$15.4\\text{ m}$', en: '$15.4\\text{ m}$' },
        { tr: '$20.6\\text{ m}$', en: '$20.6\\text{ m}$' },
        { tr: '$36.5\\text{ m}$', en: '$36.5\\text{ m}$' },
        { tr: '$51.3\\text{ m}$', en: '$51.3\\text{ m}$' },
        { tr: '$70.5\\text{ m}$', en: '$70.5\\text{ m}$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (36.5 m)', en: 'C (36.5 m)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Fren Mesafesi:** $0 = 21^2 + 2(-3)x_{\\text{fren}} \\implies x_{\\text{fren}} = 441 / 6 = 73.5\\text{ m}$.',
          en: '**1. Braking Distance:** $x_{\\text{brake}} = 21^2 / 6 = 73.5\\text{ m}$.',
        },
        {
          tr: '**2. Tepki Mesafesi:** $x_{\\text{tepki}} = 110 - 73.5 = 36.5\\text{ m}$.',
          en: '**2. Reaction Distance:** $x_{\\text{react}} = 110 - 73.5 = 36.5\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Toplam durma mesafesinden fren mesafesini çıkarmak tepki mesafesini doğrudan verir.',
        en: 'Subtract braking distance from total $110\\text{ m}$ gap to get reaction distance.',
      },
    },
    {
      num: 7,
      type: 'mcq',
      topicTag: { tr: 'Göreli Düşey Hareket (Sepet & Kedi)', en: '1D Rendezvous (Basket & Cat)' },
      questionLatex: {
        tr: 'Bir adam sepeti aşağı $0.8\\text{ m/s}$ sabit hızla indirmektedir. Sepet alt kattaki korkulukta duran kediyle aynı hizaya geldikten $6\\text{ s}$ sonra kedi ilk hızsız kendini aşağı bırakır. Kedi atladığı andan itibaren kaç saniye sonra sepete düşer? ($g = 9.80\\text{ m/s}^2$)',
        en: 'A basket descends at $0.8\\text{ m/s}$. Six seconds after passing a cat on a lower railing, the cat drops from rest. How long does it take to reach the basket?',
      },
      options: [
        { tr: '$2.89\\text{ s}$', en: '$2.89\\text{ s}$' },
        { tr: '$2.63\\text{ s}$', en: '$2.63\\text{ s}$' },
        { tr: '$1.57\\text{ s}$', en: '$1.57\\text{ s}$' },
        { tr: '$1.07\\text{ s}$', en: '$1.07\\text{ s}$' },
        { tr: '$0.686\\text{ s}$', en: '$0.686\\text{ s}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (1.07 s)', en: 'D (1.07 s)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Başlangıç Farkı:** $6\\text{ s}$ sonunda sepet $h = 0.8 \\times 6 = 4.8\\text{ m}$ aşağıdadır.',
          en: '**1. Head Start:** Basket is $4.8\\text{ m}$ below at $t=0$.',
        },
        {
          tr: '**2. Karşılaşma:** $4.8 + 0.8t = 4.9t^2 \\implies 4.9t^2 - 0.8t - 4.8 = 0 \\implies t = \\dfrac{0.8 + \\sqrt{94.72}}{9.8} \\approx 1.07\\text{ s}$.',
          en: '**2. Rendezvous:** $4.9t^2 - 0.8t - 4.8 = 0 \\implies t \\approx 1.07\\text{ s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Ortak saat ($t=0$ kedinin atladığı an) seçilip sepetin $4.8\\text{ m}$’lik ön mesafesi denkleme yazılır.',
        en: 'Set $t=0$ at the jump and include the basket’s $4.8\\text{ m}$ head start.',
      },
    },
    {
      num: 8,
      type: 'mcq',
      topicTag: { tr: 'Ortalama İvme & Yön Değişimi', en: 'Average Acceleration & Rebound' },
      questionLatex: {
        tr: '$50\\text{ g}$’lık esnek top $25\\text{ m/s}$ hızla duvara çarpıp $22\\text{ m/s}$ hızla geri dönüyor. Temas süresi $3.5\\text{ ms}$ ise topun ortalama ivmesinin büyüklüğü nedir?',
        en: 'A $50\\text{ g}$ ball hits a wall at $25\\text{ m/s}$ and rebounds at $22\\text{ m/s}$. Contact lasts $3.5\\text{ ms}$. Find $|\\vec{a}_{\\text{avg}}|$.',
      },
      options: [
        { tr: '$1.34 \\times 10^4\\text{ m/s}^2$', en: '$1.34 \\times 10^4\\text{ m/s}^2$' },
        { tr: '$1.62 \\times 10^3\\text{ m/s}^2$', en: '$1.62 \\times 10^3\\text{ m/s}^2$' },
        { tr: '$2.13 \\times 10^4\\text{ m/s}^2$', en: '$2.13 \\times 10^4\\text{ m/s}^2$' },
        { tr: '$1.03 \\times 10^3\\text{ m/s}^2$', en: '$1.03 \\times 10^3\\text{ m/s}^2$' },
        { tr: '$2.08 \\times 10^3\\text{ m/s}^2$', en: '$2.08 \\times 10^3\\text{ m/s}^2$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (1.34×10⁴ m/s²)', en: 'A (1.34×10⁴ m/s²)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Hız Değişimi:** $v_i = -25\\text{ m/s}$, $v_f = +22\\text{ m/s} \\implies \\Delta v = 22 - (-25) = 47\\text{ m/s}$.',
          en: '**1. Velocity Change:** $\\Delta v = 22 - (-25) = 47\\text{ m/s}$.',
        },
        {
          tr: '**2. Ortalama İvme:** $|a_{\\text{ort}}| = \\dfrac{47}{3.5 \\times 10^{-3}} = 1.34 \\times 10^4\\text{ m/s}^2$.',
          en: '**2. Acceleration:** $|a_{\\text{avg}}| = 47 / (3.5 \\times 10^{-3}) = 1.34 \\times 10^4\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: 'Zıt yönlü geri sekmede $\\Delta v$ için süratler toplanır ($25+22=47$).',
        en: 'Opposite rebound direction adds the speeds in $|\\Delta v|$.',
      },
    },
    {
      num: 9,
      type: 'mcq',
      topicTag: { tr: 'İş–Enerji Teoremi · Eğik Düzlem', en: 'Work–Energy Theorem on Incline' },
      questionLatex: {
        tr: '$18\\text{ kg}$’lık blok, $F = 150\\text{ N}$ yatay kuvvetiyle $\\theta = 32^\\circ$’lik sürtünmesiz eğik düzlem boyunca durgun halden $d = 5.0\\text{ m}$ yukarı itilmektedir. Sonrasındaki hızı nedir? ($g = 9.8\\text{ m/s}^2, \\cos 32^\\circ \\approx 0.85, \\sin 32^\\circ \\approx 0.53$)',
        en: 'An $18\\text{ kg}$ block is pushed from rest $d = 5.0\\text{ m}$ up a frictionless $32^\\circ$ incline by horizontal $F = 150\\text{ N}$. Find its speed afterward.',
      },
      options: [
        { tr: '$9.70\\text{ m/s}$', en: '$9.70\\text{ m/s}$' },
        { tr: '$10.30\\text{ m/s}$', en: '$10.30\\text{ m/s}$' },
        { tr: '$4.35\\text{ m/s}$', en: '$4.35\\text{ m/s}$' },
        { tr: '$5.51\\text{ m/s}$', en: '$5.51\\text{ m/s}$' },
        { tr: '$2.31\\text{ m/s}$', en: '$2.31\\text{ m/s}$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (4.35 m/s)', en: 'C (4.35 m/s)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. İşler:** $W_F = Fd\\cos 32^\\circ = 150(5.0)(0.85) = 637.5\\text{ J}$; $W_g = -mgd\\sin 32^\\circ = -18(9.8)(5.0)(0.53) = -467.46\\text{ J}$.',
          en: '**1. Work Terms:** $W_F = 637.5\\text{ J}$, $W_g = -467.46\\text{ J}$.',
        },
        {
          tr: '**2. Hız:** $\\frac{1}{2}(18)v_f^2 = 170.04\\text{ J} \\implies v_f = \\sqrt{18.89} = 4.35\\text{ m/s}$.',
          en: '**2. Final Speed:** $9 v_f^2 = 170.04 \\implies v_f = 4.35\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Yatay kuvvetin eğik düzlem boyunca yaptığı iş $F d \\cos\\theta$’dır.',
        en: 'Horizontal force contributes $Fd\\cos\\theta$ along the incline.',
      },
    },
    {
      num: 10,
      type: 'mcq',
      topicTag: { tr: 'Dikey Yay + Yerçekimi İş–Enerji', en: 'Vertical Spring + Gravity Energy Balance' },
      questionLatex: {
        tr: '$200\\text{ g}$ kütleli blok, $k = 48\\text{ N/cm}$ yay sabitli gevşek dikey yaya çarpmadan hemen önce $5\\text{ m/s}$ hızla bırakılıyor ve yaya yapışıyor. Yayı en fazla kaç cm sıkıştırır? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A $200\\text{ g}$ block hits a vertical spring ($k = 48\\text{ N/cm}$) at $5\\text{ m/s}$ and sticks. Find the maximum compression in cm.',
      },
      options: [
        { tr: '$5.0\\text{ cm}$', en: '$5.0\\text{ cm}$' },
        { tr: '$25.0\\text{ cm}$', en: '$25.0\\text{ cm}$' },
        { tr: '$2.5\\text{ cm}$', en: '$2.5\\text{ cm}$' },
        { tr: '$10.0\\text{ cm}$', en: '$10.0\\text{ cm}$' },
        { tr: '$3.27\\text{ cm}$', en: '$3.27\\text{ cm}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (3.27 cm)', en: 'E (3.27 cm)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. Birim Dönüşümü:** $m = 0.200\\text{ kg}$, $k = 48\\text{ N/cm} = 4800\\text{ N/m}$.',
          en: '**1. Conversions:** $m = 0.200\\text{ kg}$, $k = 4800\\text{ N/m}$.',
        },
        {
          tr: '**2. Enerji Korunumu:** $\\frac{1}{2}kd^2 - mgd = \\frac{1}{2}mv_i^2 \\implies 2400d^2 - 1.96d - 2.50 = 0 \\implies d = 0.03268\\text{ m} = 3.27\\text{ cm}$.',
          en: '**2. Quadratic:** $2400d^2 - 1.96d - 2.50 = 0 \\implies d = 3.27\\text{ cm}$.',
        },
      ],
      keyTakeaway: {
        tr: '$\\text{N/cm} \\to \\text{N/m}$ dönüşümünde $100$ ile çarpmayı unutmayın.',
        en: 'Multiply $\\text{N/cm}$ by $100$ to get $\\text{N/m}$.',
      },
    },
    {
      num: 11,
      type: 'mcq',
      topicTag: { tr: 'Vektör Çıkarma & Açı', en: 'Vector Subtraction & Angle' },
      questionLatex: {
        tr: '$\\vec{A} = 12\\hat{i} - 16\\hat{j}$ ve $\\vec{B} = -24\\hat{i} + 10\\hat{j}$ ise $\\vec{C} = 2\\vec{A} - \\vec{B}$ vektörünün $x$ ekseniyle yaptığı açı nedir?',
        en: 'Given $\\vec{A} = 12\\hat{i} - 16\\hat{j}$ and $\\vec{B} = -24\\hat{i} + 10\\hat{j}$, find the angle of $\\vec{C} = 2\\vec{A} - \\vec{B}$ with the $x$-axis.',
      },
      options: [
        { tr: '$-49.1^\\circ$', en: '$-49.1^\\circ$' },
        { tr: '$-41.2^\\circ$', en: '$-41.2^\\circ$' },
        { tr: '$+49.1^\\circ$', en: '$+49.1^\\circ$' },
        { tr: '$+41.2^\\circ$', en: '$+41.2^\\circ$' },
        { tr: '$221^\\circ$', en: '$221^\\circ$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (-41.2°)', en: 'B (-41.2°)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. Vektör İşlemi:** $\\vec{C} = (24 + 24)\\hat{i} + (-32 - 10)\\hat{j} = 48\\hat{i} - 42\\hat{j}$.',
          en: '**1. Subtraction:** $\\vec{C} = 48\\hat{i} - 42\\hat{j}$.',
        },
        {
          tr: '**2. Açı (IV. Bölge):** $\\theta = \\arctan(-42 / 48) = -41.2^\\circ$.',
          en: '**2. Angle:** $\\theta = \\arctan(-42/48) = -41.2^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'Eksi işaretini $\\vec{B}$’nin her iki bileşenine de dağıtın.',
        en: 'Distribute the negative sign to both components of $\\vec{B}$.',
      },
    },
    {
      num: 12,
      type: 'mcq',
      topicTag: { tr: 'Potansiyel Enerji Eğrisi & Denge', en: 'Potential Energy Curve & Equilibrium' },
      questionLatex: {
        tr: '$U(x)$ potansiyel enerji fonksiyonu $x_a$ ve $x_b$ minimumlarının ortasındaki $x_0$ noktasında maksimuma sahipse, $x_0$ noktasında hangi ifade doğrudur?',
        en: 'A potential energy $U(x)$ has a local maximum at $x_0$ between minima $x_a$ and $x_b$. At $x_0$:',
      },
      options: [
        { tr: 'Parçacığın ivmesi $+x$ yönündedir.', en: 'Acceleration is in the $+x$ direction.' },
        { tr: 'Parçacığın ivmesi sıfırdır.', en: 'Acceleration is zero.' },
        { tr: 'Parçacığın hızı artar.', en: 'Speed increases.' },
        { tr: 'Parçacığın ivmesi azalır.', en: 'Acceleration decreases.' },
        { tr: 'Parçacığın ivmesi $-x$ yönündedir.', en: 'Acceleration is in the $-x$ direction.' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (İvmesi sıfırdır)', en: 'B (Acceleration is zero)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. Eğim Sıfır:** $x_0$ yerel maksimum olduğundan $dU/dx = 0 \\implies F_x = -dU/dx = 0 \\implies a_x = 0$.',
          en: '**1. Zero Slope:** At a local maximum, $dU/dx = 0 \\implies F_x = 0 \\implies a = 0$.',
        },
      ],
      keyTakeaway: {
        tr: 'Ekstremum (min ve max) noktalarında kuvvet ve ivme anlık sıfırdır.',
        en: 'At both minima and maxima of $U(x)$, force and acceleration are zero.',
      },
    },
    {
      num: 13,
      type: 'mcq',
      topicTag: { tr: 'Tepe & Çukur Dairesel Hareket', en: 'Circular Hill & Valley Normal Force' },
      questionLatex: {
        tr: 'Aynı yarıçaplı tepe ve çukurdan sabit süratle geçen arabada sürücünün kütlesi $70.0\\text{ kg}$’dır. Tepede koltuğun normal kuvveti $0$ ise, çukurun en alt noktasında normal kuvvet kaç N’dur? ($g = 9.80\\text{ m/s}^2$)',
        en: 'A $70.0\\text{ kg}$ driver moves at constant speed over an equal-radius hill and valley. If normal force at the hilltop is $0$, find it at the valley bottom.',
      },
      options: [
        { tr: '$1190\\text{ N}$', en: '$1190\\text{ N}$' },
        { tr: '$1372\\text{ N}$', en: '$1372\\text{ N}$' },
        { tr: '$1734\\text{ N}$', en: '$1734\\text{ N}$' },
        { tr: '$1856\\text{ N}$', en: '$1856\\text{ N}$' },
        { tr: '$1970\\text{ N}$', en: '$1970\\text{ N}$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (1372 N)', en: 'B (1372 N)' },
      questionPage: 5,
      stepByStepSolution: [
        {
          tr: '**1. Tepe:** $mg - 0 = mv^2/R \\implies mv^2/R = mg$.',
          en: '**1. Top:** $mv^2/R = mg$.',
        },
        {
          tr: '**2. Çukur:** $n = mg + mv^2/R = 2mg = 2(70.0)(9.80) = 1372\\text{ N}$.',
          en: '**2. Bottom:** $n = 2mg = 1372\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Tepede ağırlıksızlık sınırında ($n=0$) çukur tabanındaki normal kuvvet $2mg$’ye çıkar.',
        en: 'When $n_{\\text{top}} = 0$, $n_{\\text{bottom}} = 2mg$.',
      },
    },
    {
      num: 14,
      type: 'mcq',
      topicTag: { tr: 'Bağlı Masa & Konik Sarkaç', en: 'Table Mass & Conical Pendulum' },
      questionLatex: {
        tr: 'Masa üzerindeki $m_1 = 0.48\\text{ kg}$ kütleli cisim $r_1 = 0.72\\text{ m}$ yarıçapta dönerken delikten geçen iple alttaki $m_2 = 0.36\\text{ kg}$ cisme bağlıdır. $m_2$ düşeyle $\\theta = 30^\\circ$ açı yaparak aynı açısal hızla konik sarkaç yapıyorsa $r_2$ yarıçapı kaç metredir?',
        en: '$m_1 = 0.48\\text{ kg}$ orbits at $r_1 = 0.72\\text{ m}$ on a frictionless table, tied through a hole to $m_2 = 0.36\\text{ kg}$ below swinging at $\\theta = 30^\\circ$ with the same $\\omega$. Find $r_2$.',
      },
      options: [
        { tr: '$0.24\\text{ m}$', en: '$0.24\\text{ m}$' },
        { tr: '$0.36\\text{ m}$', en: '$0.36\\text{ m}$' },
        { tr: '$0.48\\text{ m}$', en: '$0.48\\text{ m}$' },
        { tr: '$0.72\\text{ m}$', en: '$0.72\\text{ m}$' },
        { tr: '$0.96\\text{ m}$', en: '$0.96\\text{ m}$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (0.48 m)', en: 'C (0.48 m)' },
      questionPage: 5,
      stepByStepSolution: [
        {
          tr: '**1. Merkezcil Denklemler:** $T = m_1\\omega^2 r_1$ ve $T\\sin 30^\\circ = m_2\\omega^2 r_2$.',
          en: '**1. Radial Equations:** $T = m_1\\omega^2 r_1$ and $T\\sin 30^\\circ = m_2\\omega^2 r_2$.',
        },
        {
          tr: '**2. Oranlama:** $r_2 = \\dfrac{m_1 r_1 \\sin 30^\\circ}{m_2} = \\dfrac{0.48(0.72)(0.5)}{0.36} = 0.48\\text{ m}$.',
          en: '**2. Ratio:** $r_2 = \\dfrac{0.48(0.72)(0.5)}{0.36} = 0.48\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Aynı $\\omega$ ve ortak $T$ sayesinde kütle/yarıçap oranı $\\sin\\theta$ ile bağlanır.',
        en: 'Equal $\\omega$ and tension $T$ cancel out cleanly.',
      },
    },
    {
      num: 15,
      type: 'mcq',
      topicTag: { tr: 'Dönen Kama Üzerinde Denge', en: 'Rotating Frictionless Wedge' },
      questionLatex: {
        tr: 'Yatayla $\\theta = 26.0^\\circ$ açılı sürtünmesiz kama yüzeyi dikey eksende döndürülürken $0.20\\text{ kg}$’lık cisim merkezden eğik uzunluk $L = 20.0\\text{ cm}$ uzakta kaymadan duruyor. Cismin sürati kaç $\\text{cm/s}$’dir? ($g = 9.80\\text{ m/s}^2$)',
        en: 'A $0.20\\text{ kg}$ block stays at slant distance $L = 20.0\\text{ cm}$ on a frictionless rotating wedge angled at $\\theta = 26.0^\\circ$. Find its speed in $\\text{cm/s}$.',
      },
      options: [
        { tr: '$92.7\\text{ cm/s}$', en: '$92.7\\text{ cm/s}$' },
        { tr: '$97.8\\text{ cm/s}$', en: '$97.8\\text{ cm/s}$' },
        { tr: '$122\\text{ cm/s}$', en: '$122\\text{ cm/s}$' },
        { tr: '$152\\text{ cm/s}$', en: '$152\\text{ cm/s}$' },
        { tr: '$200\\text{ cm/s}$', en: '$200\\text{ cm/s}$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (92.7 cm/s)', en: 'A (92.7 cm/s)' },
      questionPage: 6,
      stepByStepSolution: [
        {
          tr: '**1. Yatay Yarıçap & Denge:** $r = L\\cos\\theta$, $N\\sin\\theta = mv^2/r$, $N\\cos\\theta = mg$.',
          en: '**1. Equilibrium:** $r = L\\cos\\theta$, $\\tan\\theta = v^2/(gr)$.',
        },
        {
          tr: '**2. Sürat:** $v = \\sqrt{gL\\sin\\theta} = \\sqrt{9.80(0.20)\\sin 26.0^\\circ} = 0.927\\text{ m/s} = 92.7\\text{ cm/s}$.',
          en: '**2. Speed:** $v = \\sqrt{gL\\sin 26^\\circ} = 92.7\\text{ cm/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Yörünge yarıçapı $L$ değil $r = L\\cos\\theta$ olduğu için $\\cos\\theta\\tan\\theta = \\sin\\theta$ kalır.',
        en: 'Horizontal radius is $r = L\\cos\\theta$, simplifying $gr\\tan\\theta$ to $gL\\sin\\theta$.',
      },
    },
    {
      num: 16,
      type: 'mcq',
      topicTag: { tr: 'Teğetsel ve Merkezcil İvme', en: 'Tangential & Centripetal Acceleration' },
      questionLatex: {
        tr: '$R = 500\\text{ m}$ dairesel pistte durgun halden başlayan araba $10\\text{ s}$ sabit teğetsel ivmeyle $40\\text{ m/s}$’ye ulaşıyor. Toplam yolun tam yarısını katettiği andaki merkezcil ivmesi kaç $\\text{m/s}^2$’dir?',
        en: 'On a $500\\text{ m}$-radius track, a car starts from rest with constant tangential acceleration to reach $40\\text{ m/s}$ in $10\\text{ s}$. Find its centripetal acceleration at half the total distance.',
      },
      options: [
        { tr: '$0.8\\text{ m/s}^2$', en: '$0.8\\text{ m/s}^2$' },
        { tr: '$1.6\\text{ m/s}^2$', en: '$1.6\\text{ m/s}^2$' },
        { tr: '$2.0\\text{ m/s}^2$', en: '$2.0\\text{ m/s}^2$' },
        { tr: '$3.2\\text{ m/s}^2$', en: '$3.2\\text{ m/s}^2$' },
        { tr: '$4.0\\text{ m/s}^2$', en: '$4.0\\text{ m/s}^2$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (1.6 m/s²)', en: 'B (1.6 m/s²)' },
      questionPage: 6,
      stepByStepSolution: [
        {
          tr: '**1. Yolun Yarısı:** $a_t = 4.0\\text{ m/s}^2 \\implies s_{\\text{top}} = \\frac{1}{2}(4)(10^2) = 200\\text{ m} \\implies s_{\\text{orta}} = 100\\text{ m}$.',
          en: '**1. Half Distance:** $a_t = 4.0\\text{ m/s}^2$, $s_{\\text{total}} = 200\\text{ m}$, midpoint $s = 100\\text{ m}$.',
        },
        {
          tr: '**2. Merkezcil İvme:** $v_{\\text{orta}}^2 = 2a_t s_{\\text{orta}} = 800 \\implies a_c = 800 / 500 = 1.6\\text{ m/s}^2$.',
          en: '**2. Centripetal Acceleration:** $v^2 = 2(4.0)(100) = 800 \\implies a_c = 800/500 = 1.6\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: 'Mesafenin yarısı, sürenin yarısı değildir ($v^2 = v_f^2/2$).',
        en: 'Halfway in distance gives $v^2 = v_f^2/2$, not $t_{\\text{total}}/2$.',
      },
    },
    {
      num: 17,
      type: 'mcq',
      topicTag: { tr: 'Kutupsal Koordinatlar & Uzaklık', en: 'Polar Coordinates & Distance' },
      questionLatex: {
        tr: 'Düzlemdeki iki nokta $(4.5\\text{ m}, 60.0^\\circ)$ ve $(4.2\\text{ m}, 120.0^\\circ)$ kutupsal koordinatlarına sahipse aralarındaki uzaklık kaç metredir?',
        en: 'Find the distance between two points with polar coordinates $(4.5\\text{ m}, 60.0^\\circ)$ and $(4.2\\text{ m}, 120.0^\\circ)$.',
      },
      options: [
        { tr: '$4.36\\text{ m}$', en: '$4.36\\text{ m}$' },
        { tr: '$8.94\\text{ m}$', en: '$8.94\\text{ m}$' },
        { tr: '$0.30\\text{ m}$', en: '$0.30\\text{ m}$' },
        { tr: '$1.45\\text{ m}$', en: '$1.45\\text{ m}$' },
        { tr: '$8.7\\text{ m}$', en: '$8.7\\text{ m}$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (4.36 m)', en: 'A (4.36 m)' },
      questionPage: 6,
      stepByStepSolution: [
        {
          tr: '**1. Kartezyen Koordinatlar:** $(x_1, y_1) = (2.25, 3.90)$, $(x_2, y_2) = (-2.10, 3.64)$.',
          en: '**1. Cartesian:** $(x_1, y_1) = (2.25, 3.90)$, $(x_2, y_2) = (-2.10, 3.64)$.',
        },
        {
          tr: '**2. Uzaklık:** $d = \\sqrt{(-4.35)^2 + (-0.26)^2} = \\sqrt{18.99} \\approx 4.36\\text{ m}$.',
          en: '**2. Distance:** $d = \\sqrt{(-4.35)^2 + (-0.26)^2} \\approx 4.36\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Kosinüs teoremi $d = \\sqrt{r_1^2 + r_2^2 - 2r_1 r_2 \\cos(\\Delta\\theta)}$ hızlı kontrol sağlar.',
        en: 'Law of cosines with $\\Delta\\theta = 60^\\circ$ verifies $4.36\\text{ m}$ instantly.',
      },
    },
    {
      num: 18,
      type: 'mcq',
      topicTag: { tr: 'F–x Grafiği Altındaki Alan (İş)', en: 'Work from Area Under F–x Graph' },
      questionLatex: {
        tr: 'Sürtünmesiz zeminde $8.0\\text{ kg}$’lık blok $x_1 = 0$’dan ($K_1 = 280\\text{ J}$) $x_3 = 6.5\\text{ m}$’ye grafikteki kuvvetle hareket ediyor ($W_{0\\to 5}=+140\\text{ J}$, resmi anahtar $W_{5\\to 6.5}=-30\\text{ J}$). $x_3=6.5\\text{ m}$’de hızı nedir?',
        en: 'An $8.0\\text{ kg}$ block moves from $x_1=0$ ($K_1=280\\text{ J}$) to $x_3=6.5\\text{ m}$ under the graphed force ($W_{0\\to 5}=+140\\text{ J}$, official key $W_{5\\to 6.5}=-30\\text{ J}$). Find its final speed.',
      },
      options: [
        { tr: '$11\\text{ m/s}$', en: '$11\\text{ m/s}$' },
        { tr: '$6.6\\text{ m/s}$', en: '$6.6\\text{ m/s}$' },
        { tr: '$8.4\\text{ m/s}$', en: '$8.4\\text{ m/s}$' },
        { tr: '$9.9\\text{ m/s}$', en: '$9.9\\text{ m/s}$' },
        { tr: '$5.2\\text{ m/s}$', en: '$5.2\\text{ m/s}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (9.9 m/s)', en: 'D (9.9 m/s)' },
      questionPage: 7,
      stepByStepSolution: [
        {
          tr: '**1. Net İş:** $W_{\\text{net}} = 140 - 30 = +110\\text{ J}$.',
          en: '**1. Net Work:** $W_{\\text{net}} = 140 - 30 = +110\\text{ J}$.',
        },
        {
          tr: '**2. Kinetik Enerji & Hız:** $\\frac{1}{2}(8.0)v_f^2 = 280 + 110 = 390\\text{ J} \\implies v_f = 9.87 \\approx 9.9\\text{ m/s}$.',
          en: '**2. Final Speed:** $4v_f^2 = 390 \\implies v_f \\approx 9.9\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: '$F\\text{–}x$ grafiğinde $x$ ekseni üstü $+$ iş, altı $-$ iştir; net iş $K_i$’ye eklenir.',
        en: 'Signed area under $F(x)$ equals $\\Delta K = K_f - K_i$.',
      },
    },
    {
      num: 19,
      type: 'mcq',
      topicTag: { tr: 'Konik Sarkaç Hızı', en: 'Conical Pendulum Speed' },
      questionLatex: {
        tr: '$7\\text{ g}$’lık bilye $160\\text{ cm}$’lik ipe asılıp düşeyle $60^\\circ$ açı yapacak biçimde yatay dairede dönüyor. Bilyenin hızı nedir? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A $7\\text{ g}$ ball on a $160\\text{ cm}$ string revolves in a horizontal circle at $60^\\circ$ to the vertical. Find its speed.',
      },
      options: [
        { tr: '$52.1\\text{ m/s}$', en: '$52.1\\text{ m/s}$' },
        { tr: '$5.21\\text{ m/s}$', en: '$5.21\\text{ m/s}$' },
        { tr: '$48.5\\text{ m/s}$', en: '$48.5\\text{ m/s}$' },
        { tr: '$4.85\\text{ m/s}$', en: '$4.85\\text{ m/s}$' },
        { tr: '$2.85\\text{ m/s}$', en: '$2.85\\text{ m/s}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (4.85 m/s)', en: 'D (4.85 m/s)' },
      questionPage: 7,
      stepByStepSolution: [
        {
          tr: '**1. Konik Sarkaç Bağıntısı:** $r = L\\sin 60^\\circ$, $v = \\sqrt{rg\\tan 60^\\circ} = \\sqrt{L g \\sin 60^\\circ \\tan 60^\\circ}$.',
          en: '**1. Conical Pendulum Formula:** $v = \\sqrt{L g \\sin 60^\\circ \\tan 60^\\circ}$.',
        },
        {
          tr: '**2. Hesap ($L = 1.60\\text{ m}$):** $v = \\sqrt{1.60(9.8)(0.866)(1.732)} = 4.85\\text{ m/s}$.',
          en: '**2. Value:** $v = 4.85\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'İp uzunluğunu $160\\text{ cm} \\to 1.60\\text{ m}$ çevirmeyi unutmayın.',
        en: 'Convert $160\\text{ cm}$ to $1.60\\text{ m}$; mass is unnecessary.',
      },
    },
    {
      num: 20,
      type: 'mcq',
      topicTag: { tr: 'Yüksekten Eğik Atış & Çarpma Sürati', en: 'Elevated Projectile Impact Speed' },
      questionLatex: {
        tr: 'Bir top $45\\text{ m}$ yükseklikteki binanın tepesinden yatayla $30^\\circ$ açı yapacak şekilde $15\\text{ m/s}$ ilk hızla atılıyor. Yere çarpma hızı nedir? ($g = 10\\text{ m/s}^2$)',
        en: 'A ball is launched from a $45\\text{ m}$ roof at $15\\text{ m/s}$ at $30^\\circ$ above horizontal. Find its impact speed ($g = 10\\text{ m/s}^2$).',
      },
      options: [
        { tr: '$18.2\\text{ m/s}$', en: '$18.2\\text{ m/s}$' },
        { tr: '$15.1\\text{ m/s}$', en: '$15.1\\text{ m/s}$' },
        { tr: '$38.4\\text{ m/s}$', en: '$38.4\\text{ m/s}$' },
        { tr: '$30.9\\text{ m/s}$', en: '$30.9\\text{ m/s}$' },
        { tr: '$33.5\\text{ m/s}$', en: '$33.5\\text{ m/s}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (33.5 m/s)', en: 'E (33.5 m/s)' },
      questionPage: 7,
      stepByStepSolution: [
        {
          tr: '**1. Enerji Kısa Yolu:** $v_f = \\sqrt{v_0^2 + 2gh} = \\sqrt{15^2 + 2(10)(45)} = \\sqrt{1125} = 33.5\\text{ m/s}$.',
          en: '**1. Energy Shortcut:** $v_f = \\sqrt{15^2 + 2(10)(45)} = 33.5\\text{ m/s}$.',
        },
        {
          tr: '**2. Kinematik Kontrol:** $t=3.84\\text{ s}$, $v_x = 13.0\\text{ m/s}$, $v_y = -30.9\\text{ m/s} \\implies |\\vec{v}| = 33.5\\text{ m/s}$.',
          en: '**2. Kinematics Check:** $v_x = 13.0\\text{ m/s}$, $v_y = -30.9\\text{ m/s} \\implies 33.5\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Yere çarpma sürati için $v_f = \\sqrt{v_0^2 + 2gh}$ her atış açısında geçerlidir.',
        en: '$v_f = \\sqrt{v_0^2 + 2gh}$ holds for any launch angle.',
      },
    },
  ],
};
