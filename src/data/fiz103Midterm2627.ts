import { FIZ103PastMidtermPaper } from '../types/fiz103';
import { buildR2Url } from '../utils/pdfLoader';

const PDF_FILE = 'FİZ103 VİZE 26-27.pdf';
const PDF_URL = buildR2Url(PDF_FILE);

export const FIZ103_MIDTERM_2627: FIZ103PastMidtermPaper = {
  id: '2026-vize-a',
  yearLabel: { tr: '2026–2027 Vize', en: '2026–2027 Midterm' },
  groupLabel: { tr: 'Grup A · Çözümlü', en: 'Group A · Solved' },
  examDate: '2026',
  durationMin: 75,
  pdfFile: PDF_FILE,
  pdfUrl: PDF_URL,
  pdfLabel: 'FIZ103 2026–27 Vize A (Çözümlü)',
  summaryNote: {
    tr: '15 soru (1 boşluk doldurma + 14 çoktan seçmeli, 75 dk, resmi çözümlü) — eylemsizlik, tepki süresi/fren, vektör farkı, tren vagonları, 2D ivme, duvar arası çubuk dengesi, kamyonda sarkaç, eğik atış, konik salıncak, masa deliği ve iş–kinetik enerji.',
    en: '15 questions (1 fill-in-the-blank + 14 MCQs, 75 min, with full worked solutions) — inertia, reaction/braking, vector subtraction, train wagons, 2D acceleration, rod equilibrium, accelerating pendulum, projectile up an incline, conical swing, table hole, and work-KE.',
  },
  questions: [
    {
      num: 1,
      type: 'classical',
      topicTag: { tr: 'Newton 1. Yasası · Eylemsizlik', en: "Newton's 1st Law · Inertia" },
      questionLatex: {
        tr: 'Bir cismin hareketindeki değişime karşı koyma eğilimine ......................... denir.',
        en: 'The tendency of an object to resist any attempt to change its velocity (state of motion) is called ......................... .',
      },
      correctLabel: { tr: 'eylemsizlik', en: 'inertia (eylemsizlik)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Newton\'un 1. Yasası:** Bir cisim üzerine net dış kuvvet etki etmedikçe durgunsa durgun kalır, hareket halindeyse sabit hızla hareketini sürdürür.',
          en: '**1. Newton\'s First Law:** An object maintains its state of rest or uniform motion unless acted on by a net external force.',
        },
        {
          tr: '**2. Kavram:** Cismin hızındaki / hareketindeki bu değişime karşı koyma eğilimine **eylemsizlik (inertia)** denir ve ölçüsü kütledir.',
          en: '**2. Definition:** This resistance to change in motion is **inertia**, quantified by the object\'s mass.',
        },
      ],
      keyTakeaway: {
        tr: 'Eylemsizlik bir kuvvet değildir; cismin kütlesiyle orantılı olarak hız değişimine gösterdiği dirençtir.',
        en: 'Inertia is not a force; it is an object\'s mass-dependent resistance to acceleration.',
      },
    },
    {
      num: 2,
      type: 'mcq',
      topicTag: { tr: '1D Kinematik · Tepki Süresi & Fren', en: '1D Kinematics · Reaction & Braking' },
      questionLatex: {
        tr: 'Düz bir yolda $20\\text{ m/s}$ hızla giden bir sürücü yolda bir engel görüyor. $0.80\\text{ s}$ sonra frene basıyor ve araç sabit $5.0\\text{ m/s}^2$ büyüklüğünde bir ivmeyle yavaşlayarak duruyor. Buna göre,\n\nI. Sürücü engeli gördüğü andan durana kadar araç $56\\text{ m}$ yol alır.\nII. Araç aynı koşullarda $40\\text{ m/s}$ hızla gitseydi bu mesafe $4$ katına çıkardı.\nIII. Frenleme sırasında alınması gereken toplam fren mesafesinin yarısı kat edildiğinde aracın hızı $10\\text{ m/s}$\'den büyüktür.\n\nyargılarından hangileri doğrudur?',
        en: 'A driver moving at $20\\text{ m/s}$ on a straight road spots an obstacle, reacts for $0.80\\text{ s}$, then brakes at a constant deceleration of $5.0\\text{ m/s}^2$ until stopping. Which statements are true?\n\nI. Total stopping distance from spotting the obstacle is $56\\text{ m}$.\nII. At $40\\text{ m/s}$ under the same conditions, the total distance would be $4$ times as large.\nIII. When half of the braking distance has been covered, the car\'s speed is greater than $10\\text{ m/s}$.',
      },
      options: [
        { tr: 'Yalnız I', en: 'Only I' },
        { tr: 'Yalnız II', en: 'Only II' },
        { tr: 'I ve II', en: 'I and II' },
        { tr: 'I ve III', en: 'I and III' },
        { tr: 'I, II ve III', en: 'I, II and III' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (I ve III)', en: 'D (I and III)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**I (Doğru):** Tepki mesafesi $x_{\\text{tepki}} = v_0 t_r = 20 \\times 0.80 = 16\\text{ m}$. Fren mesafesi $v^2 = v_0^2 - 2a\\Delta x \\implies 0 = 20^2 - 2(5.0)\\Delta x_{\\text{fren}} \\implies \\Delta x_{\\text{fren}} = 40\\text{ m}$. Toplam yol $= 16 + 40 = 56\\text{ m}$.',
          en: '**I (True):** Reaction distance $x_r = 20 \\times 0.80 = 16\\text{ m}$; braking distance $\\Delta x_b = \\frac{20^2}{2(5.0)} = 40\\text{ m}$; total $= 56\\text{ m}$.',
        },
        {
          tr: '**II (Yanlış):** $v_0 = 40\\text{ m/s}$ için tepki yolu $40 \\times 0.80 = 32\\text{ m}$ ($2$ kat), fren yolu $\\frac{40^2}{10} = 160\\text{ m}$ ($4$ kat) olur. Toplam yol $32 + 160 = 192\\text{ m} \\neq 4 \\times 56 = 224\\text{ m}$ ($\\approx 3.43$ kattır).',
          en: '**II (False):** At $40\\text{ m/s}$, reaction is $32\\text{ m}$ ($2\\times$) and braking is $160\\text{ m}$ ($4\\times$), giving $192\\text{ m} \\neq 224\\text{ m}$.',
        },
        {
          tr: '**III (Doğru):** Fren mesafesinin yarısı $\\Delta x = 20\\text{ m}$ olduğunda $v^2 = 20^2 - 2(5.0)(20) = 200 \\implies v = \\sqrt{200} \\approx 14.1\\text{ m/s} > 10\\text{ m/s}$.',
          en: '**III (True):** Halfway through braking ($\\Delta x = 20\\text{ m}$), $v^2 = 400 - 2(5)(20) = 200 \\implies v \\approx 14.1\\text{ m/s} > 10\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Hız $2$ katına çıktığında fren yolu $4$ katına çıkar ama tepki yolu yalnızca $2$ katına çıktığı için toplam durma mesafesi $4$ katına çıkmaz.',
        en: 'Doubling speed quadruples braking distance, but only doubles reaction distance, so total stopping distance increases by less than $4\\times$.',
      },
    },
    {
      num: 3,
      type: 'mcq',
      topicTag: { tr: 'Vektör İşlemleri · Vektör Çıkarma', en: 'Vector Operations · Subtraction' },
      questionLatex: {
        tr: '$\\vec{R} = \\vec{F}_1 - \\vec{F}_2$ ifadesine göre $\\vec{R}$ vektörü Newton biriminde aşağıdakilerden hangisidir? ($F_1 = 120\\text{ N}$ 1. bölgede $+x$ ile $60.0^\\circ$, $F_2 = 80\\text{ N}$ 2. bölgede $-x$ ile $75.0^\\circ$; $\\sin 60^\\circ = 0.87,\\; \\cos 60^\\circ = 0.50,\\; \\sin 75^\\circ = 0.97,\\; \\cos 75^\\circ = 0.26$ alınız.)',
        en: 'Find $\\vec{R} = \\vec{F}_1 - \\vec{F}_2$ in Newtons ($F_1 = 120\\text{ N}$ at $60.0^\\circ$ above $+x$, $F_2 = 80\\text{ N}$ at $75.0^\\circ$ above $-x$; use $\\sin 60^\\circ = 0.87,\\; \\cos 60^\\circ = 0.50,\\; \\sin 75^\\circ = 0.97,\\; \\cos 75^\\circ = 0.26$).',
      },
      options: [
        { tr: '$11\\hat{i} + 16\\hat{j}$', en: '$11\\hat{i} + 16\\hat{j}$' },
        { tr: '$66\\hat{i} + 60\\hat{j}$', en: '$66\\hat{i} + 60\\hat{j}$' },
        { tr: '$93\\hat{i} + 32\\hat{j}$', en: '$93\\hat{i} + 32\\hat{j}$' },
        { tr: '$63\\hat{i} + 55\\hat{j}$', en: '$63\\hat{i} + 55\\hat{j}$' },
        { tr: '$81\\hat{i} + 27\\hat{j}$', en: '$81\\hat{i} + 27\\hat{j}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (81i + 27j)', en: 'E (81i + 27j)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. $\\vec{F}_1$ Bileşenleri:** $F_{1x} = 120\\cos 60^\\circ = 60.0\\text{ N}$, $F_{1y} = 120\\sin 60^\\circ = 104.4\\text{ N}$.',
          en: '**1. Components of $\\vec{F}_1$:** $F_{1x} = 60.0\\text{ N}$, $F_{1y} = 104.4\\text{ N}$.',
        },
        {
          tr: '**2. $\\vec{F}_2$ Bileşenleri (2. Bölge):** $F_{2x} = -80\\cos 75^\\circ = -20.8\\text{ N}$, $F_{2y} = +80\\sin 75^\\circ = 77.6\\text{ N}$.',
          en: '**2. Components of $\\vec{F}_2$ (2nd quad):** $F_{2x} = -20.8\\text{ N}$, $F_{2y} = 77.6\\text{ N}$.',
        },
        {
          tr: '**3. Çıkarma $\\vec{R} = \\vec{F}_1 - \\vec{F}_2$:** $R_x = 60.0 - (-20.8) = 80.8 \\approx 81\\text{ N}$, $R_y = 104.4 - 77.6 = 26.8 \\approx 27\\text{ N} \\implies \\vec{R} = 81\\hat{i} + 27\\hat{j}$.',
          en: '**3. Subtract:** $R_x = 60.0 - (-20.8) \\approx 81\\text{ N}$, $R_y = 104.4 - 77.6 \\approx 27\\text{ N} \\implies \\vec{R} = 81\\hat{i} + 27\\hat{j}$.',
        },
      ],
      keyTakeaway: {
        tr: '2. bölgedeki bir vektörün $x$ bileşeni eksidir; $\\vec{F}_1 - \\vec{F}_2$ işleminde eksi ile eksi çarpılınca $+20.8$ eklenir.',
        en: 'A 2nd-quadrant vector has negative $x$-component, so subtracting it flips its $x$-sign to positive.',
      },
    },
    {
      num: 4,
      type: 'mcq',
      topicTag: { tr: 'Vektör İşlemleri · Skaler & Vektörel Çarpım', en: 'Vector Ops · Dot & Cross Product' },
      questionLatex: {
        tr: '$\\mathbf{A}$ ve $\\mathbf{B}$ sıfırdan farklı iki vektördür. Buna göre aşağıdakilerden hangileri **her zaman** doğrudur?\n\nI. $\\mathbf{A} \\cdot \\mathbf{B} = \\mathbf{B} \\cdot \\mathbf{A}$\nII. $\\mathbf{A} \\times \\mathbf{B} = \\mathbf{B} \\times \\mathbf{A}$\nIII. $\\mathbf{A} \\cdot (\\mathbf{A} \\times \\mathbf{B}) = 0$\nIV. $\\mathbf{A} \\times \\mathbf{B} = 0$ ise $\\mathbf{A}$ ile $\\mathbf{B}$ birbirine diktir.',
        en: '$\\mathbf{A}$ and $\\mathbf{B}$ are two nonzero vectors. Which of the following are **always** true?\n\nI. $\\mathbf{A} \\cdot \\mathbf{B} = \\mathbf{B} \\cdot \\mathbf{A}$\nII. $\\mathbf{A} \\times \\mathbf{B} = \\mathbf{B} \\times \\mathbf{A}$\nIII. $\\mathbf{A} \\cdot (\\mathbf{A} \\times \\mathbf{B}) = 0$\nIV. If $\\mathbf{A} \\times \\mathbf{B} = 0$, then $\\mathbf{A}$ and $\\mathbf{B}$ are perpendicular.',
      },
      options: [
        { tr: 'Yalnız I', en: 'Only I' },
        { tr: 'I ve II', en: 'I and II' },
        { tr: 'I ve III', en: 'I and III' },
        { tr: 'I, II ve III', en: 'I, II and III' },
        { tr: 'I, III ve IV', en: 'I, III and IV' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (I ve III)', en: 'C (I and III)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**I (Doğru):** Skaler çarpım değişme özelliğine sahiptir: $\\mathbf{A}\\cdot\\mathbf{B} = AB\\cos\\theta = \\mathbf{B}\\cdot\\mathbf{A}$.',
          en: '**I (True):** Dot product is commutative.',
        },
        {
          tr: '**II (Yanlış):** Vektörel çarpım anti-değişmelidir: $\\mathbf{A} \\times \\mathbf{B} = -(\\mathbf{B} \\times \\mathbf{A})$ (sıra değişince yön ters döner).',
          en: '**II (False):** Cross product is anti-commutative: $\\mathbf{A}\\times\\mathbf{B} = -\\mathbf{B}\\times\\mathbf{A}$.',
        },
        {
          tr: '**III (Doğru):** $\\mathbf{A} \\times \\mathbf{B}$ vektörü hem $\\mathbf{A}$\'ya hem $\\mathbf{B}$\'ye diktir; dik vektörlerin skaler çarpımı $0$\'dır.',
          en: '**III (True):** $\\mathbf{A}\\times\\mathbf{B}$ is perpendicular to $\\mathbf{A}$, so their dot product vanishes.',
        },
        {
          tr: '**IV (Yanlış):** $|\\mathbf{A} \\times \\mathbf{B}| = AB\\sin\\theta = 0 \\implies \\theta = 0^\\circ$ veya $180^\\circ$ (vektörler dik değil, paralel/antiparaleldir).',
          en: '**IV (False):** $\\mathbf{A}\\times\\mathbf{B}=0$ means $\\sin\\theta = 0$, so the vectors are parallel or antiparallel, not perpendicular.',
        },
      ],
      keyTakeaway: {
        tr: '$\\mathbf{A}\\times\\mathbf{B}$ çarpımı $\\mathbf{A}$ ve $\\mathbf{B}$\'ye diktir; sıfır olması paralel ($0^\\circ/180^\\circ$) olduklarını gösterir.',
        en: '$\\mathbf{A}\\times\\mathbf{B}$ is orthogonal to both $\\mathbf{A}$ and $\\mathbf{B}$; zero cross product means parallel vectors.',
      },
    },
    {
      num: 5,
      type: 'mcq',
      topicTag: { tr: '1D Kinematik · Sabit İvme & Ortalama Hız', en: '1D Kinematics · Constant Acceleration' },
      questionLatex: {
        tr: 'Elif metro peronuna koşarak indiğinde treninin çoktan hareket etmeye başladığını fark ediyor ve durup önünden geçen vagonları izliyor. Her vagon $8.60\\text{ m}$ uzunluğunda. Birinci vagonun Elif\'in önünden geçmesi $1.50\\text{ s}$ sürüyor, ikinci vagon ise $1.10\\text{ s}$\'de geçiyor. Trenin ivmesi sabit olduğuna göre büyüklüğü kaçtır? (Vagonlar arasındaki boşluk önemsenmeyecektir.)',
        en: 'Elif notices her train has already started moving and watches the cars pass her. Each car is $8.60\\text{ m}$ long. The first car passes in $1.50\\text{ s}$, and the second car passes in $1.10\\text{ s}$. Assuming constant acceleration, what is the magnitude of the train\'s acceleration?',
      },
      options: [
        { tr: '$7.64\\text{ m/s}^2$', en: '$7.64\\text{ m/s}^2$' },
        { tr: '$5.09\\text{ m/s}^2$', en: '$5.09\\text{ m/s}^2$' },
        { tr: '$1.90\\text{ m/s}^2$', en: '$1.90\\text{ m/s}^2$' },
        { tr: '$1.60\\text{ m/s}^2$', en: '$1.60\\text{ m/s}^2$' },
        { tr: '$1.39\\text{ m/s}^2$', en: '$1.39\\text{ m/s}^2$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (1.60 m/s²)', en: 'D (1.60 m/s²)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Orta An Hızı Özelliği:** Sabit ivmeli harekette bir zaman aralığının ortalama hızı, o aralığın tam **orta anındaki** anlık hıza eşittir.',
          en: '**1. Midpoint Velocity Rule:** Under constant acceleration, average velocity over an interval equals instantaneous velocity at the midpoint time.',
        },
        {
          tr: '**2. İki Vagonun Orta Anları:** Birinci vagon ($0 \\to 1.50\\text{ s}$) orta anı $t_1 = 0.75\\text{ s}$, hız $v_1 = \\frac{8.60}{1.50} = 5.733\\text{ m/s}$. İkinci vagon ($1.50 \\to 2.60\\text{ s}$) orta anı $t_2 = 1.50 + 0.55 = 2.05\\text{ s}$, hız $v_2 = \\frac{8.60}{1.10} = 7.818\\text{ m/s}$.',
          en: '**2. Midpoint Times:** Car 1 midpoint $t_1 = 0.75\\text{ s}$, $v_1 = 5.733\\text{ m/s}$. Car 2 midpoint $t_2 = 2.05\\text{ s}$, $v_2 = 7.818\\text{ m/s}$.',
        },
        {
          tr: '**3. İvme:** $a = \\dfrac{v_2 - v_1}{t_2 - t_1} = \\dfrac{7.818 - 5.733}{2.05 - 0.75} = \\dfrac{2.085}{1.30} \\approx 1.60\\text{ m/s}^2$.',
          en: '**3. Acceleration:** $a = \\dfrac{7.818 - 5.733}{2.05 - 0.75} \\approx 1.60\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: 'Ardışık iki aralık sorusunda iki bilinmeyenli denklem kurmak yerine orta an hızları ($v(t_{\\text{orta}}) = \\Delta x / \\Delta t$) ile doğrudan $\\Delta v / \\Delta t$ hesabı yapılır.',
        en: 'Using $v(t_{\\text{mid}}) = \\Delta x / \\Delta t$ solves two-interval constant-acceleration problems in two lines.',
      },
    },
    {
      num: 6,
      type: 'mcq',
      topicTag: { tr: '2D Kinematik · Sabit İvme & Mesafe', en: '2D Kinematics · Constant Acceleration' },
      questionLatex: {
        tr: '$A$ ve $B$ cisimleri, $xy$ koordinat sisteminin orijininden aynı anda ve durgun hâlde harekete başlamaktadır. Cisimlerin ivmeleri sırasıyla $\\vec{a}_A = (3.5\\hat{i} + 2.5\\hat{j})\\text{ m/s}^2$ ve $\\vec{a}_B = (-1.5\\hat{i} + 1.0\\hat{j})\\text{ m/s}^2$ şeklindedir. Buna göre hareket başladıktan $5.0\\text{ s}$ sonra iki cisim arasındaki mesafe nedir?',
        en: 'Objects $A$ and $B$ start from rest at the origin simultaneously with accelerations $\\vec{a}_A = (3.5\\hat{i} + 2.5\\hat{j})\\text{ m/s}^2$ and $\\vec{a}_B = (-1.5\\hat{i} + 1.0\\hat{j})\\text{ m/s}^2$. What is the distance between them at $t = 5.0\\text{ s}$?',
      },
      options: [
        { tr: '$45\\text{ m}$', en: '$45\\text{ m}$' },
        { tr: '$50\\text{ m}$', en: '$50\\text{ m}$' },
        { tr: '$55\\text{ m}$', en: '$55\\text{ m}$' },
        { tr: '$60\\text{ m}$', en: '$60\\text{ m}$' },
        { tr: '$65\\text{ m}$', en: '$65\\text{ m}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (65 m)', en: 'E (65 m)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Göreli İvme veya Ayrı Konumlar:** $\\vec{a}_{AB} = \\vec{a}_A - \\vec{a}_B = (3.5 - (-1.5))\\hat{i} + (2.5 - 1.0)\\hat{j} = (5.0\\hat{i} + 1.5\\hat{j})\\text{ m/s}^2$.',
          en: '**1. Relative Acceleration:** $\\vec{a}_{AB} = \\vec{a}_A - \\vec{a}_B = (5.0\\hat{i} + 1.5\\hat{j})\\text{ m/s}^2$.',
        },
        {
          tr: '**2. $t = 5.0\\text{ s}$ Konum Farkı:** $\\Delta\\vec{r} = \\frac{1}{2}\\vec{a}_{AB} t^2 = \\frac{1}{2}(5.0\\hat{i} + 1.5\\hat{j})(25) = (62.5\\hat{i} + 18.75\\hat{j})\\text{ m}$.',
          en: '**2. Separation Vector:** $\\Delta\\vec{r} = \\frac{1}{2}(5.0\\hat{i} + 1.5\\hat{j})(25) = (62.5\\hat{i} + 18.75\\hat{j})\\text{ m}$.',
        },
        {
          tr: '**3. Uzaklık:** $d = \\sqrt{62.5^2 + 18.75^2} = \\sqrt{3906.25 + 351.56} \\approx 65.3 \\approx 65\\text{ m}$.',
          en: '**3. Distance:** $d = \\sqrt{62.5^2 + 18.75^2} \\approx 65\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'İki cisim de aynı noktadan durgun başlıyorsa aralarındaki vektörel mesafe doğrudan göreli ivme $\\vec{a}_A - \\vec{a}_B$ üzerinden $\\frac{1}{2}|\\vec{a}_A - \\vec{a}_B|t^2$ olarak bulunabilir.',
        en: 'Starting from rest at the same origin, separation is simply $\\frac{1}{2}|\\vec{a}_A - \\vec{a}_B|t^2$.',
      },
    },
    {
      num: 7,
      type: 'mcq',
      topicTag: { tr: 'Statik Denge & Sürtünme · İki Duvar Arası Çubuk', en: 'Static Friction & Equilibrium' },
      questionLatex: {
        tr: '$m = 0.6\\text{ kg}$ kütleli bir çubuk iki duvar arasında dengededir. Duvarlarla çubuğun arasındaki statik sürtünme katsayıları $\\mu_{s1} = 1.2$ ve $\\mu_{s2} = 0.8$\'dir. Her iki temas noktasındaki sürtünmenin maksimum statik sürtünme değerinde olduğu kabul edilirse, duvarların çubuğa uyguladığı normal kuvvetlerin büyüklükleri toplamı ve sürtünme kuvvetlerinin büyüklükleri toplamı kaç $\\text{N}$\'dur? ($g = 10\\text{ m/s}^2$)',
        en: 'A $0.6\\text{ kg}$ rod is in equilibrium between two vertical walls with static friction coefficients $\\mu_{s1} = 1.2$ and $\\mu_{s2} = 0.8$. Assuming both contacts are at maximum static friction, find the sum of normal force magnitudes and the sum of friction force magnitudes ($g = 10\\text{ m/s}^2$).',
      },
      options: [
        { tr: '$-6.0\\text{ N},\\; 6.0\\text{ N}$', en: '$-6.0\\text{ N},\\; 6.0\\text{ N}$' },
        { tr: '$6.0\\text{ N},\\; 6.0\\text{ N}$', en: '$6.0\\text{ N},\\; 6.0\\text{ N}$' },
        { tr: '$-3.0\\text{ N},\\; -6.0\\text{ N}$', en: '$-3.0\\text{ N},\\; -6.0\\text{ N}$' },
        { tr: '$3.0\\text{ N},\\; -3.0\\text{ N}$', en: '$3.0\\text{ N},\\; -3.0\\text{ N}$' },
        { tr: '$-6.0\\text{ N},\\; -3.0\\text{ N}$', en: '$-6.0\\text{ N},\\; -3.0\\text{ N}$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (6.0 N, 6.0 N)', en: 'B (6.0 N, 6.0 N)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Yatay Kuvvet Dengesi:** İki duvar zıt yönde normal kuvvet uygular: $\\sum F_x = n_1 - n_2 = 0 \\implies n_1 = n_2$.',
          en: '**1. Horizontal Equilibrium:** $\\sum F_x = n_1 - n_2 = 0 \\implies n_1 = n_2$.',
        },
        {
          tr: '**2. Düşey Kuvvet Dengesi:** $f_1 + f_2 - mg = 0 \\implies f_1 + f_2 = mg = (0.6)(10) = 6.0\\text{ N}$.',
          en: '**2. Vertical Equilibrium:** $f_1 + f_2 = mg = (0.6)(10) = 6.0\\text{ N}$.',
        },
        {
          tr: '**3. Maksimum Statik Sürtünme:** $f_1 + f_2 = (\\mu_{s1} + \\mu_{s2})n_1 = (1.2 + 0.8)n_1 = 2.0 n_1 = 6.0 \\implies n_1 = n_2 = 3.0\\text{ N}$.',
          en: '**3. Normal Forces:** $(1.2 + 0.8)n_1 = 6.0 \\implies n_1 = n_2 = 3.0\\text{ N}$.',
        },
        {
          tr: '**4. Büyüklük Toplamları:** $n_1 + n_2 = 6.0\\text{ N}$ ve $f_1 + f_2 = 6.0\\text{ N}$ (Büyüklük sorulduğu için ikisi de pozitiftir).',
          en: '**4. Sums of Magnitudes:** $n_1 + n_2 = 6.0\\text{ N}$ and $f_1 + f_2 = 6.0\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Kuvvet büyüklüklerinin toplamı asla negatif olamaz; yatay dengeden $n_1 = n_2$, düşey dengeden $f_1 + f_2 = mg$ yazılır.',
        en: 'Magnitudes are non-negative; horizontal equilibrium forces $n_1 = n_2$ while vertical equilibrium sets $f_1 + f_2 = mg$.',
      },
    },
    {
      num: 8,
      type: 'mcq',
      topicTag: { tr: 'Newton Yasaları · İvmeli Araçta Sarkaç', en: "Newton's Laws · Accelerating Frame Pendulum" },
      questionLatex: {
        tr: 'Bir kamyon hareketsiz durmaktadır ve üzerinde, kamyona hafif bir iple asılı bir kütle bulunmaktadır. Kamyon aniden sağa doğru $a$ ivmesiyle harekete geçince sarkaç ile ilgili aşağıdakilerden hangisi doğrudur?',
        en: 'A mass hangs from a light string inside a stationary truck. When the truck suddenly accelerates to the right with acceleration $a$, what is true about the pendulum?',
      },
      options: [
        { tr: 'Düşeyle sola doğru $\\sin^{-1}(g/a)$ açısı yapar.', en: 'Tilts left making angle $\\sin^{-1}(g/a)$ with vertical.' },
        { tr: 'Düşeyle sağa doğru $\\tan^{-1}(a/g)$ açısı yapar.', en: 'Tilts right making angle $\\tan^{-1}(a/g)$ with vertical.' },
        { tr: 'Düşeyle sola doğru $\\sin^{-1}(a/g)$ açısı yapar.', en: 'Tilts left making angle $\\sin^{-1}(a/g)$ with vertical.' },
        { tr: 'Düşeyle sağa doğru $\\tan^{-1}(g/a)$ açısı yapar.', en: 'Tilts right making angle $\\tan^{-1}(g/a)$ with vertical.' },
        { tr: 'Düşeyle sola doğru $\\tan^{-1}(a/g)$ açısı yapar.', en: 'Tilts left making angle $\\tan^{-1}(a/g)$ with vertical.' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (Sola doğru tan⁻¹(a/g))', en: 'E (Left, tan⁻¹(a/g))' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Yön:** Kamyon sağa $+a$ ile ivmelenirken kütleye sağa doğru net kuvvet uygulayabilmek için ip **sola** doğru yatık olmalıdır ($T\\sin\\theta$ sağa çeker).',
          en: '**1. Tilt Direction:** To provide rightward tension $T\\sin\\theta = ma$, the hanging mass swings to the **left**.',
        },
        {
          tr: '**2. Kuvvet Denklemleri:** Düşeyde $T\\cos\\theta = mg$, yatayda $T\\sin\\theta = ma$.',
          en: '**2. Equations of Motion:** $T\\cos\\theta = mg$ and $T\\sin\\theta = ma$.',
        },
        {
          tr: '**3. Açı:** Oranlarsak $\\tan\\theta = \\dfrac{a}{g} \\implies \\theta = \\tan^{-1}\\left(\\dfrac{a}{g}\\right)$ (düşeyle sola doğru).',
          en: '**3. Angle:** Dividing gives $\\tan\\theta = a/g \\implies \\theta = \\tan^{-1}(a/g)$ to the left.',
        },
      ],
      keyTakeaway: {
        tr: 'İvmelenen araçta sarkaç her zaman ivme yönünün **tersine** sapar ve $\\tan\\theta = a/g$ bağıntısını sağlar.',
        en: 'Inside an accelerating vehicle, a pendulum always leans opposite to $\\vec{a}$ with $\\tan\\theta = a/g$.',
      },
    },
    {
      num: 9,
      type: 'mcq',
      topicTag: { tr: 'Newton Yasaları · Bağlı Kütleler (3 Blok)', en: "Newton's Laws · Coupled 3-Block System" },
      questionLatex: {
        tr: 'Tüm yüzeyler ve makara sürtünmesiz; makara ve ipin kütleleri ihmal edilebilir kabul edildiğinde $m_1 = 2\\text{ kg}$, $m_2 = 4\\text{ kg}$ ve $M = 10\\text{ kg}$ kütlelerinin arasında herhangi bir hareketin oluşmasını engellemek için gereken yatay $F$ kuvveti nedir? ($g = 10\\text{ m/s}^2$)',
        en: 'All surfaces and the pulley are frictionless, and the pulley/string are massless ($m_1 = 2\\text{ kg}$, $m_2 = 4\\text{ kg}$, $M = 10\\text{ kg}$). What horizontal force $F$ prevents any relative motion between $m_1$, $m_2$, and $M$? ($g = 10\\text{ m/s}^2$)',
      },
      options: [
        { tr: '$120\\text{ N}$', en: '$120\\text{ N}$' },
        { tr: '$220\\text{ N}$', en: '$220\\text{ N}$' },
        { tr: '$280\\text{ N}$', en: '$280\\text{ N}$' },
        { tr: '$320\\text{ N}$', en: '$320\\text{ N}$' },
        { tr: '$520\\text{ N}$', en: '$520\\text{ N}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (320 N)', en: 'D (320 N)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. Bağıl Hareket Olmama Şartı:** $m_2$ aşağı kaymadığı için düşey dengededir: $T = m_2 g = (4)(10) = 40\\text{ N}$.',
          en: '**1. No Vertical Slip:** For $m_2$, $T = m_2 g = 40\\text{ N}$.',
        },
        {
          tr: '**2. Ortak İvme ($m_1$):** Sürtünmesiz üst yüzeydeki $m_1$\'i sağa çeken tek yatay kuvvet $T$\'dir: $T = m_1 a \\implies a = \\dfrac{m_2}{m_1}g = \\dfrac{4}{2}(10) = 20\\text{ m/s}^2$.',
          en: '**2. System Acceleration:** For $m_1$, $T = m_1 a \\implies a = \\frac{m_2}{m_1}g = 20\\text{ m/s}^2$.',
        },
        {
          tr: '**3. Toplam Kuvvet:** Tüm sistem birlikte $a$ ivmesiyle gider: $F = (m_1 + m_2 + M)a = (2 + 4 + 10)(20) = 16 \\times 20 = 320\\text{ N}$.',
          en: '**3. Applied Force:** $F = (m_1 + m_2 + M)a = 16 \\times 20 = 320\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Üç blok birbirine göre durgun kalacaksa tüm sistem aynı yatay $a = (m_2/m_1)g$ ivmesiyle hareket etmek zorundadır.',
        en: 'For zero relative motion, all three blocks share $a = (m_2/m_1)g$, so $F = M_{\\text{total}} a$.',
      },
    },
    {
      num: 10,
      type: 'mcq',
      topicTag: { tr: 'Eğik Atış · Eğik Düzlem Üzerine Atış', en: 'Projectile Motion · Launch Up an Incline' },
      questionLatex: {
        tr: 'Bir cisim, yatayla $\\phi = 25.0^\\circ$ açı yapan eğimli bir düzlemin alt ucundan, yatayla $\\theta_i = 55.0^\\circ$ açı yapacak şekilde $v_i = 18.0\\text{ m/s}$ ilk hızla fırlatılıyor. Cismin eğimli düzlem boyunca aldığı $d$ mesafesini hesaplayınız. ($g = 10\\text{ m/s}^2$)',
        en: 'A projectile is launched from the foot of an incline of angle $\\phi = 25.0^\\circ$ with initial speed $v_i = 18.0\\text{ m/s}$ at $\\theta_i = 55.0^\\circ$ above horizontal. Find the distance $d$ along the incline where it lands ($g = 10\\text{ m/s}^2$).',
      },
      options: [
        { tr: '$22.6\\text{ m}$', en: '$22.6\\text{ m}$' },
        { tr: '$25.6\\text{ m}$', en: '$25.6\\text{ m}$' },
        { tr: '$28.9\\text{ m}$', en: '$28.9\\text{ m}$' },
        { tr: '$31.6\\text{ m}$', en: '$31.6\\text{ m}$' },
        { tr: '$33.1\\text{ m}$', en: '$33.1\\text{ m}$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (22.6 m)', en: 'A (22.6 m)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. Eğik Düzleme Çarpma Koşulu:** Çarpma noktası $(x, y) = (d\\cos\\phi,\\; d\\sin\\phi)$ eğim doğrusunun üzerindedir: $x = (v_i\\cos\\theta_i)t \\implies t = \\dfrac{d\\cos\\phi}{v_i\\cos\\theta_i}$.',
          en: '**1. Landing Coordinates:** $x = d\\cos\\phi = v_i\\cos\\theta_i\\,t \\implies t = \\frac{d\\cos\\phi}{v_i\\cos\\theta_i}$.',
        },
        {
          tr: '**2. Düşey Denklem:** $d\\sin\\phi = v_i\\sin\\theta_i\\,t - \\frac{1}{2}gt^2$ içine $t$ yazılıp $d$ çekilirse:',
          en: '**2. Vertical Substitution:** Plug $t$ into $d\\sin\\phi = v_i\\sin\\theta_i\\,t - \\frac{1}{2}gt^2$:',
        },
        {
          tr: '**3. Formül & Hesap:** $d = \\dfrac{2 v_i^2 \\cos\\theta_i \\sin(\\theta_i - \\phi)}{g \\cos^2\\phi} = \\dfrac{2(18.0)^2 \\cos 55^\\circ \\sin 30^\\circ}{10 \\cos^2 25^\\circ} = \\dfrac{648(0.5736)(0.5)}{10(0.8214)} \\approx 22.6\\text{ m}$.',
          en: '**3. Calculation:** $d = \\dfrac{2(18.0)^2 \\cos 55^\\circ \\sin 30^\\circ}{10 \\cos^2 25^\\circ} \\approx 22.6\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Eğik düzleme atış formülü $d = \\dfrac{2v_i^2\\cos\\theta_i\\sin(\\theta_i - \\phi)}{g\\cos^2\\phi}$ doğrudan $y = x\\tan\\phi$ kesişimiyle türetilir.',
        en: 'For a projectile hitting an incline $\\phi$, $d = \\frac{2v_i^2\\cos\\theta_i\\sin(\\theta_i - \\phi)}{g\\cos^2\\phi}$.',
      },
    },
    {
      num: 11,
      type: 'mcq',
      topicTag: { tr: 'Değişken Kuvvetin Yaptığı İş & İş–Enerji', en: 'Work by Variable Force & Work-KE' },
      questionLatex: {
        tr: '$x$-ekseni boyunca hareket eden $2\\text{ kg}$\'lık bir kütleye sadece $F_x(x) = (3x^2 + 2x)\\text{ N}$ kuvveti etki ediyor ($x$ metre). Cisim $x = 1\\text{ m}$\'den $x = 3\\text{ m}$\'ye giderse kütlenin kinetik enerjisindeki değişim ne kadardır?',
        en: 'A $2\\text{ kg}$ mass moving along the $x$-axis is acted on only by $F_x(x) = (3x^2 + 2x)\\text{ N}$. Find the change in its kinetic energy as it moves from $x = 1\\text{ m}$ to $x = 3\\text{ m}$.',
      },
      options: [
        { tr: '$38\\text{ J}$', en: '$38\\text{ J}$' },
        { tr: '$36\\text{ J}$', en: '$36\\text{ J}$' },
        { tr: '$34\\text{ J}$', en: '$34\\text{ J}$' },
        { tr: '$32\\text{ J}$', en: '$32\\text{ J}$' },
        { tr: '$28\\text{ J}$', en: '$28\\text{ J}$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (34 J)', en: 'C (34 J)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. İş–Kinetik Enerji Teoremi:** $\\Delta K = W_{\\text{net}} = \\int_{x_1}^{x_2} F_x(x)\\,dx$.',
          en: '**1. Work–KE Theorem:** $\\Delta K = W = \\int_1^3 F_x(x)\\,dx$.',
        },
        {
          tr: '**2. İntegral:** $\\Delta K = \\int_1^3 (3x^2 + 2x)\\,dx = \\left[x^3 + x^2\\right]_1^3 = (27 + 9) - (1 + 1) = 36 - 2 = 34\\text{ J}$.',
          en: '**2. Integrate:** $\\Delta K = [x^3 + x^2]_1^3 = 36 - 2 = 34\\text{ J}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Tek net kuvvet verildiyse $\\Delta K$ için hız veya kütle bilgisi gerekmez; doğrudan kuvvetin konum integrali alınır.',
        en: 'With only $F_x(x)$ acting, $\\Delta K = \\int F_x\\,dx$ without needing mass or speed.',
      },
    },
    {
      num: 12,
      type: 'mcq',
      topicTag: { tr: 'Konik Sarkaç · Dairesel Hareket', en: 'Conical Pendulum · Circular Motion' },
      questionLatex: {
        tr: 'Bir çocuk, düşey direğin tepesine bir iple bağlı olan sandalyeye oturmaktadır. Çocuk $r = 2.5\\text{ m}$ yarıçaplı dairesel yörüngede $4.0\\text{ m/s}$ sabit süratle dönmektedir. Çocuğun kütlesi $19\\text{ kg}$, sandalyenin kütlesi $1\\text{ kg}$\'dır. Buna göre ipin düşeyle yaptığı $\\theta$ açısı kaç derecedir? ($g = 10\\text{ m/s}^2$)',
        en: 'A child sits in a swing chair attached to the top of a vertical pole and moves in a horizontal circle of radius $r = 2.5\\text{ m}$ at constant speed $4.0\\text{ m/s}$. The child has mass $19\\text{ kg}$ and the chair $1\\text{ kg}$. Find angle $\\theta$ with the vertical ($g = 10\\text{ m/s}^2$).',
      },
      options: [
        { tr: '$15^\\circ$', en: '$15^\\circ$' },
        { tr: '$20^\\circ$', en: '$20^\\circ$' },
        { tr: '$28^\\circ$', en: '$28^\\circ$' },
        { tr: '$33^\\circ$', en: '$33^\\circ$' },
        { tr: '$52^\\circ$', en: '$52^\\circ$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (33°)', en: 'D (33°)' },
      questionPage: 5,
      stepByStepSolution: [
        {
          tr: '**1. Kuvvet Bileşenleri ($m = 19 + 1 = 20\\text{ kg}$):** Düşey denge $T\\cos\\theta = mg$; yatay merkezcil kuvvet $T\\sin\\theta = \\dfrac{mv^2}{r}$.',
          en: '**1. Force Components:** Vertical $T\\cos\\theta = mg$; horizontal $T\\sin\\theta = mv^2/r$.',
        },
        {
          tr: '**2. Oranla:** Kütleler sadeleşir: $\\tan\\theta = \\dfrac{v^2}{rg} = \\dfrac{(4.0)^2}{(2.5)(10)} = \\dfrac{16}{25} = 0.64$.',
          en: '**2. Ratio:** $\\tan\\theta = \\frac{v^2}{rg} = \\frac{16}{25} = 0.64$.',
        },
        {
          tr: '**3. Açı:** $\\theta = \\arctan(0.64) \\approx 32.62^\\circ \\approx 33^\\circ$.',
          en: '**3. Angle:** $\\theta = \\arctan(0.64) \\approx 33^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'Konik sarkaçta ipin düşeyle yaptığı açı kütleden bağımsızdır: $\\tan\\theta = \\frac{v^2}{rg}$.',
        en: 'In a conical pendulum, $\\tan\\theta = v^2/(rg)$ is independent of total mass.',
      },
    },
    {
      num: 13,
      type: 'mcq',
      topicTag: { tr: 'Masa Deliğinden Asılı Dairesel Hareket & Sürtünme', en: 'Table-Hole Circular Motion & Friction' },
      questionLatex: {
        tr: '$m_1 = 2.0\\text{ kg}$ ve $m_2 = 1.0\\text{ kg}$ kütleleri masa deliğinden geçen bir iple bağlanmıştır. $m_1$ kütlesi sürtünme katsayısı $\\mu_s$ olan yatay masada $r = 0.5\\text{ m}$ yarıçaplı yörüngede $v = 2.0\\text{ m/s}$ hızla dönmektedir. $m_2$\'nin dengede kalabilmesi ve $m_1$\'in dışarı doğru kaymaması için masa ile $m_1$ arasındaki statik sürtünme katsayısı en az kaç olmalıdır? ($g = 10\\text{ m/s}^2$)',
        en: 'Masses $m_1 = 2.0\\text{ kg}$ and $m_2 = 1.0\\text{ kg}$ are connected by a cord through a table hole. $m_1$ orbits at radius $r = 0.5\\text{ m}$ with speed $v = 2.0\\text{ m/s}$. Find the minimum static friction coefficient $\\mu_s$ so $m_2$ stays at rest and $m_1$ does not slide outward ($g = 10\\text{ m/s}^2$).',
      },
      options: [
        { tr: '$0.3$', en: '$0.3$' },
        { tr: '$0.4$', en: '$0.4$' },
        { tr: '$0.5$', en: '$0.5$' },
        { tr: '$0.6$', en: '$0.6$' },
        { tr: '$0.7$', en: '$0.7$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (0.3)', en: 'A (0.3)' },
      questionPage: 5,
      stepByStepSolution: [
        {
          tr: '**1. İp Gerilmesi:** $m_2$ dengede olduğundan $T = m_2 g = (1.0)(10) = 10\\text{ N}$.',
          en: '**1. Tension:** $T = m_2 g = 10\\text{ N}$.',
        },
        {
          tr: '**2. Gereken Merkezcil Kuvvet:** $F_c = \\dfrac{m_1 v^2}{r} = \\dfrac{(2.0)(2.0)^2}{0.5} = 16\\text{ N}$.',
          en: '**2. Required Centripetal Force:** $F_c = \\frac{m_1 v^2}{r} = 16\\text{ N}$.',
        },
        {
          tr: '**3. Sürtünmenin Yönü ve Katsayı:** $F_c > T$ olduğu için $m_1$ dışarı kaymak ister; statik sürtünme $f_s$ **merkeze doğru** $T$\'ye yardım eder: $T + f_s = F_c \\implies 10 + f_s = 16 \\implies f_s = 6\\text{ N}$.',
          en: '**3. Friction Direction:** Since $F_c > T$, $f_s$ points inward: $f_s = 16 - 10 = 6\\text{ N}$.',
        },
        {
          tr: '**4. $\\mu_s$ Hesabı:** $N = m_1 g = 20\\text{ N} \\implies \\mu_s = \\dfrac{f_s}{N} = \\dfrac{6}{20} = 0.3$.',
          en: '**4. Coefficient:** $\\mu_s = f_s / (m_1 g) = 6 / 20 = 0.3$.',
        },
      ],
      keyTakeaway: {
        tr: 'Merkezcil kuvvet $T$\'den büyükse $f_s$ merkeze doğru, küçükse dışarı doğrudur; iki kuvvetin toplamı $m_1 v^2/r$\'yi sağlar.',
        en: 'When $m_1 v^2/r > T$, static friction acts radially inward to help $T$ supply the centripetal force.',
      },
    },
    {
      num: 14,
      type: 'mcq',
      topicTag: { tr: 'İş–Enerji & Vektörel Skaler Çarpım', en: 'Work–KE & Dot Product Angle' },
      questionLatex: {
        tr: 'Bir parçacık $15.0\\text{ N}$\'luk sabit bir kuvvetin etkisi ile $\\vec{d} = (3.00\\hat{i} - 4.00\\hat{j} + 2.00\\hat{k})\\text{ m}$ yer değiştirmektedir. Parçacığın kinetik enerjisindeki değişim $30.0\\text{ J}$ ise, kuvvet ve yer değiştirme arasındaki açıyı bulunuz.',
        en: 'Under a constant force of magnitude $15.0\\text{ N}$, a particle undergoes displacement $\\vec{d} = (3.00\\hat{i} - 4.00\\hat{j} + 2.00\\hat{k})\\text{ m}$. If $\\Delta K = 30.0\\text{ J}$, find the angle between the force and the displacement.',
      },
      options: [
        { tr: '$68.2^\\circ$', en: '$68.2^\\circ$' },
        { tr: '$66.2^\\circ$', en: '$66.2^\\circ$' },
        { tr: '$64.2^\\circ$', en: '$64.2^\\circ$' },
        { tr: '$62.2^\\circ$', en: '$62.2^\\circ$' },
        { tr: '$60.2^\\circ$', en: '$60.2^\\circ$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (68.2°)', en: 'A (68.2°)' },
      questionPage: 5,
      stepByStepSolution: [
        {
          tr: '**1. Yer Değiştirme Büyüklüğü:** $d = |\\vec{d}| = \\sqrt{3.00^2 + (-4.00)^2 + 2.00^2} = \\sqrt{9 + 16 + 4} = \\sqrt{29} \\approx 5.385\\text{ m}$.',
          en: '**1. Displacement Magnitude:** $d = \\sqrt{9 + 16 + 4} = \\sqrt{29} \\approx 5.385\\text{ m}$.',
        },
        {
          tr: '**2. İş = Kinetik Enerji Değişimi:** $W = \\Delta K = Fd\\cos\\theta \\implies \\cos\\theta = \\dfrac{30.0}{(15.0)(5.385)} = \\dfrac{2.00}{5.385} \\approx 0.3714$.',
          en: '**2. Work–KE:** $\\cos\\theta = \\frac{30.0}{15.0 \\times 5.385} \\approx 0.3714$.',
        },
        {
          tr: '**3. Açı:** $\\theta = \\arccos(0.3714) \\approx 68.2^\\circ$.',
          en: '**3. Angle:** $\\theta = \\arccos(0.3714) \\approx 68.2^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'Net iş $W = \\Delta K = Fd\\cos\\theta$ bağıntısından kuvvet ile yer değiştirme arasındaki açı doğrudan çekilir.',
        en: 'From $W = \\Delta K = Fd\\cos\\theta$, the angle follows directly as $\\cos^{-1}(\\Delta K / (Fd))$.',
      },
    },
    {
      num: 15,
      type: 'mcq',
      topicTag: { tr: 'İş Hesabı · Vektörel Skaler Çarpım', en: 'Work · Vector Dot Product' },
      questionLatex: {
        tr: 'Bir parçacık kendisine etkiyen $\\vec{F} = (4\\hat{i} + 2\\hat{j} - 4\\hat{k})\\text{ N}$ kuvvetinin etkisi ile pozitif $x$ yönünde $5\\text{ m}$ hareket etmektedir. Bu kuvvetin parçacık üzerinde yaptığı iş kaç Joule\'dür?',
        en: 'A particle moves $5\\text{ m}$ in the $+x$ direction while acted upon by $\\vec{F} = (4\\hat{i} + 2\\hat{j} - 4\\hat{k})\\text{ N}$. How much work does this force do on the particle (in Joules)?',
      },
      options: [
        { tr: '$-20$', en: '$-20$' },
        { tr: '$-10$', en: '$-10$' },
        { tr: '$10$', en: '$10$' },
        { tr: '$20$', en: '$20$' },
        { tr: '$30$', en: '$30$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (20 J)', en: 'D (20 J)' },
      questionPage: 5,
      stepByStepSolution: [
        {
          tr: '**1. Yer Değiştirme Vektörü:** $+x$ yönünde $5\\text{ m} \\implies \\Delta\\vec{r} = (5\\hat{i})\\text{ m}$.',
          en: '**1. Displacement Vector:** $\\Delta\\vec{r} = (5\\hat{i})\\text{ m}$.',
        },
        {
          tr: '**2. Skaler Çarpım:** $W = \\vec{F} \\cdot \\Delta\\vec{r} = (4\\hat{i} + 2\\hat{j} - 4\\hat{k}) \\cdot (5\\hat{i}) = 4 \\times 5 = 20\\text{ J}$ (Hareket yönüne dik $y$ ve $z$ bileşenleri iş yapmaz).',
          en: '**2. Dot Product:** $W = (4\\hat{i} + 2\\hat{j} - 4\\hat{k}) \\cdot (5\\hat{i}) = 20\\text{ J}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Yalnızca yer değiştirme doğrultusundaki kuvvet bileşeni iş yapar; dik bileşenlerin ($\\hat{j}, \\hat{k}$) işi sıfırdır.',
        en: 'Only the force component parallel to displacement does work; perpendicular components do zero work.',
      },
    },
  ],
};
