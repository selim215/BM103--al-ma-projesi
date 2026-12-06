import { FIZ103PastMidtermPaper } from '../types/fiz103';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const FIZ103_MIDTERM_2023: FIZ103PastMidtermPaper = {
  id: '2023-vize-a',
  yearLabel: { tr: '2023–2024 Vize', en: '2023–2024 Midterm' },
  groupLabel: { tr: 'Grup A · TR / EN', en: 'Group A · TR / EN' },
  examDate: '2023–2024',
  durationMin: 75,
  pdfFile: 'FIZ103_Vize_23-24_a3c91b2c.PDF',
  pdfUrl: `${R2_BASE_URL}/FIZ103_Vize_23-24_a3c91b2c.PDF`,
  pdfLabel: 'FIZ103 2023–24 Vize A (TR)',
  enPdfFile: 'Phys103_2023_Exam_-_Midterm_e326cae5.pdf',
  enPdfUrl: `${R2_BASE_URL}/Phys103_2023_Exam_-_Midterm_e326cae5.pdf`,
  enPdfLabel: 'PHYS103 2023–24 Midterm A (EN)',
  summaryNote: {
    tr: '20 çoktan seçmeli resmi çözümlü soru — anlamlı basamak, y–t grafiği, çift eğik düzlem makarası, teğetsel/merkezcil ivme, iki ipli dönen kütle, yay-sürtünme ve iş–enerji.',
    en: '20 official solved MCQs — sig figs, y–t graph, double-incline pulley, tangential/centripetal acceleration, two-string rotation, spring-friction, and work–energy.',
  },
  questions: [
    {
      num: 1,
      type: 'mcq',
      topicTag: { tr: '2D Konum Türevi & Hız Bileşenleri', en: '2D Position Derivative & Velocity' },
      questionLatex: {
        tr: 'Bir cismin konumu $x(t) = (8.0 + 15t - 3.5t^2)\\text{ m}$ ve $y(t) = (17 + 13t + 8.0t^2)\\text{ m}$ ile verilmektedir. Ne zaman hızın düşey ve yatay bileşenleri birbirine eşit olur?',
        en: 'A particle moves with $x(t) = (8.0 + 15t - 3.5t^2)\\text{ m}$ and $y(t) = (17 + 13t + 8.0t^2)\\text{ m}$. When are the horizontal and vertical velocity components equal?',
      },
      options: [
        { tr: '$87\\text{ ms}$', en: '$87\\text{ ms}$' },
        { tr: '$0.22\\text{ s}$', en: '$0.22\\text{ s}$' },
        { tr: '$0.44\\text{ s}$', en: '$0.44\\text{ s}$' },
        { tr: '$1.2\\text{ s}$', en: '$1.2\\text{ s}$' },
        { tr: '$3.1\\text{ s}$', en: '$3.1\\text{ s}$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (87 ms)', en: 'A (87 ms)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Türevler:** $v_x = dx/dt = 15 - 7.0t$ ve $v_y = dy/dt = 13 + 16t$.',
          en: '**1. Derivatives:** $v_x = 15 - 7.0t$, $v_y = 13 + 16t$.',
        },
        {
          tr: '**2. Eşitleme:** $15 - 7.0t = 13 + 16t \\implies 23t = 2 \\implies t = 0.0869\\text{ s} = 87\\text{ ms}$.',
          en: '**2. Equate:** $23t = 2 \\implies t = 0.0869\\text{ s} = 87\\text{ ms}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Saniye sonucu şıklarda milisaniye ($\\times 10^3$) olarak verilebilir.',
        en: 'Check units in options: $0.087\\text{ s} = 87\\text{ ms}$.',
      },
    },
    {
      num: 2,
      type: 'mcq',
      topicTag: { tr: 'Birim Dönüşümü & Anlamlı Basamak', en: 'Unit Conversion & Sig Figs' },
      questionLatex: {
        tr: '$a = 2.87\\text{ cm}^2$, $b = 54.26\\text{ m}$ ve $c = 0.14\\,\\mu\\text{m}$ olmak üzere $f = \\dfrac{a}{bc}$ ifadesini metre cinsinden (anlamlı basamak kurallarına uygun) ifade ediniz.',
        en: 'Given $a = 2.87\\text{ cm}^2$, $b = 54.26\\text{ m}$, $c = 0.14\\,\\mu\\text{m}$, evaluate $f = \\dfrac{a}{bc}$ in meters with proper significant figures.',
      },
      options: [
        { tr: '$0.3080\\text{ m}$', en: '$0.3080\\text{ m}$' },
        { tr: '$0.3778\\text{ m}$', en: '$0.3778\\text{ m}$' },
        { tr: '$0.38\\text{ m}$', en: '$0.38\\text{ m}$' },
        { tr: '$37.78\\text{ m}$', en: '$37.78\\text{ m}$' },
        { tr: '$38\\text{ m}$', en: '$38\\text{ m}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (38 m)', en: 'E (38 m)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. SI Dönüşümü:** $a = 2.87\\times 10^{-4}\\text{ m}^2$, $c = 0.14\\times 10^{-6}\\text{ m}$.',
          en: '**1. SI Conversion:** $a = 2.87\\times 10^{-4}\\text{ m}^2$, $c = 0.14\\times 10^{-6}\\text{ m}$.',
        },
        {
          tr: '**2. Hesap & Yuvarlama:** $f = \\dfrac{2.87\\times 10^{-4}}{54.26\\times 0.14\\times 10^{-6}} = 37.78\\text{ m}$. $c = 0.14$ iki anlamlı basamaklı olduğundan $f = 38\\text{ m}$.',
          en: '**2. Calculation & Sig Figs:** $f = 37.78\\text{ m}$; limited to 2 sig figs by $c=0.14\\,\\mu\\text{m} \\implies 38\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: '$1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$ ve çarpma/bölmede en az anlamlı basamak kuralı ($c=0.14 \\to 2$) geçerlidir.',
        en: 'Remember $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$ and round to the fewest sig figs (2).',
      },
    },
    {
      num: 3,
      type: 'mcq',
      topicTag: { tr: 'Trigonometri & Sabit Hızda Süre', en: 'Trigonometry & Constant-Speed Time' },
      questionLatex: {
        tr: 'Yeryüzünden $235\\text{ m}$ yükseklikte yatay doğrultuda $800\\text{ km/saat}$ hızla uçan uçak, eğimi $6.3^\\circ$ olan tepeyle karşılaşır. Pilot yön değiştirmezse kaç dakika sonra tepeye çarpar?',
        en: 'A plane flies horizontally at $235\\text{ m}$ altitude at $800\\text{ km/h}$ toward a slope rising at $6.3^\\circ$. How many minutes until impact if course is unchanged?',
      },
      options: [
        { tr: '$0.0027\\text{ dk}$', en: '$0.0027\\text{ min}$' },
        { tr: '$0.027\\text{ dk}$', en: '$0.027\\text{ min}$' },
        { tr: '$0.16\\text{ dk}$', en: '$0.16\\text{ min}$' },
        { tr: '$0.27\\text{ dk}$', en: '$0.27\\text{ min}$' },
        { tr: '$1.6\\text{ dk}$', en: '$1.6\\text{ min}$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (0.16 dk)', en: 'C (0.16 min)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Yatay Uzaklık:** $\\tan 6.3^\\circ = \\dfrac{0.235\\text{ km}}{X} \\implies X = 2.129\\text{ km}$.',
          en: '**1. Distance:** $X = 0.235 / \\tan 6.3^\\circ = 2.129\\text{ km}$.',
        },
        {
          tr: '**2. Dakika Cinsinden Süre:** $v = \\dfrac{800}{60}\\text{ km/dk} \\implies t = \\dfrac{2.129}{800/60} = 0.16\\text{ dk}$.',
          en: '**2. Time in min:** $t = \\dfrac{2.129}{800/60} = 0.16\\text{ min}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Hız $\\text{km/saat}$ verildiyse dakika isteminde $60$’a bölmek pratiktir.',
        en: 'Divide $\\text{km/h}$ by 60 to work directly in minutes.',
      },
    },
    {
      num: 4,
      type: 'mcq',
      topicTag: { tr: 'y–t Grafiğinden Yerçekimi İvmesi', en: 'Gravity from y–t Graph' },
      questionLatex: {
        tr: 'Bir gezegen yüzeyinden düşey yukarı fırlatılan topun $y\\text{–}t$ grafiği $t=2.5\\text{ s}$’de $y_{\\max}=15\\text{ m}$ tepe değerine ulaşıp $t=5.0\\text{ s}$’de yere dönüyor. Gezegendeki yerçekimi ivmesinin büyüklüğü kaç $\\text{m/s}^2$’dir?',
        en: 'A ball thrown vertically upward on a planet reaches $y_{\\max}=15\\text{ m}$ at $t=2.5\\text{ s}$ and lands at $5.0\\text{ s}$ on its $y\\text{–}t$ graph. Find $g$ on this planet.',
      },
      options: [
        { tr: '$2.4\\text{ m/s}^2$', en: '$2.4\\text{ m/s}^2$' },
        { tr: '$4.8\\text{ m/s}^2$', en: '$4.8\\text{ m/s}^2$' },
        { tr: '$5.2\\text{ m/s}^2$', en: '$5.2\\text{ m/s}^2$' },
        { tr: '$6.0\\text{ m/s}^2$', en: '$6.0\\text{ m/s}^2$' },
        { tr: '$9.6\\text{ m/s}^2$', en: '$9.6\\text{ m/s}^2$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (4.8 m/s²)', en: 'B (4.8 m/s²)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. İniş Simetrisi:** Tepede $v_y=0$ ve iniş süresi $t = 2.5\\text{ s}$.',
          en: '**1. Descent:** From peak ($v_y=0$), fall time is $2.5\\text{ s}$.',
        },
        {
          tr: '**2. Denklem:** $15 = \\frac{1}{2}g(2.5)^2 \\implies g = \\dfrac{30}{6.25} = 4.8\\text{ m/s}^2$.',
          en: '**2. Solve for g:** $g = 30 / 6.25 = 4.8\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: 'Tepe noktasından inişi ($v_0=0$) kullanmak ilk hızı bulma gereksinimini ortadan kaldırır.',
        en: 'Analyzing the descent from $v_{\\text{top}}=0$ skips finding $v_0$.',
      },
    },
    {
      num: 5,
      type: 'mcq',
      topicTag: { tr: 'Vektör Çıkarma & Bölge Açısı', en: 'Vector Subtraction & Quadrant Angle' },
      questionLatex: {
        tr: '$\\vec{A}+\\vec{B}=\\vec{C}$ işleminde $|\\vec{A}|=12.0\\text{ m}$ ($+x$ ile $37.0^\\circ$) ve $|\\vec{C}|=15.0\\text{ m}$ ($-x$ ekseninden saat yönü tersine $30.0^\\circ$, yani $210^\\circ$) ise $\\vec{B}$ vektörünün $+x$ ekseniyle yaptığı açı nedir?',
        en: 'In $\\vec{A}+\\vec{B}=\\vec{C}$, $|\\vec{A}|=12.0\\text{ m}$ at $37.0^\\circ$ and $|\\vec{C}|=15.0\\text{ m}$ at $30.0^\\circ$ CCW from $-x$ ($210^\\circ$). Find the angle of $\\vec{B}$ with $+x$.',
      },
      options: [
        { tr: '$180^\\circ$', en: '$180^\\circ$' },
        { tr: '$199^\\circ$', en: '$199^\\circ$' },
        { tr: '$213^\\circ$', en: '$213^\\circ$' },
        { tr: '$225^\\circ$', en: '$225^\\circ$' },
        { tr: '$237^\\circ$', en: '$237^\\circ$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (213°)', en: 'C (213°)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Bileşenler:** $\\vec{A}=9.60\\hat{i}+7.20\\hat{j}$, $\\vec{C}=15(\\cos 210^\\circ\\hat{i}+\\sin 210^\\circ\\hat{j})=-13.05\\hat{i}-7.50\\hat{j}$.',
          en: '**1. Components:** $\\vec{A}=9.60\\hat{i}+7.20\\hat{j}$, $\\vec{C}=-13.05\\hat{i}-7.50\\hat{j}$.',
        },
        {
          tr: '**2. $\\vec{B}=\\vec{C}-\\vec{A}$ & 3. Bölge:** $\\vec{B}=-22.6\\hat{i}-14.7\\hat{j} \\implies \\theta = 180^\\circ + \\arctan(14.7/22.6) = 213^\\circ$.',
          en: '**2. Third Quadrant:** $\\vec{B}=-22.6\\hat{i}-14.7\\hat{j} \\implies \\theta = 180^\\circ + 33.1^\\circ = 213^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'İki bileşen de negatifse vektör III. bölgededir; $\\arctan$ sonucuna mutlaka $180^\\circ$ eklenir.',
        en: 'When both components are negative (Quadrant III), add $180^\\circ$ to $\\arctan(|B_y/B_x|)$.',
      },
    },
    {
      num: 6,
      type: 'mcq',
      topicTag: { tr: 'Kutupsal Koordinatlar', en: 'Polar Coordinates' },
      questionLatex: {
        tr: 'Yer değiştirme vektörü $\\vec{r} = (45.0\\hat{i} + 20.0\\hat{j})\\text{ m}$ olarak verilmiştir. Kutupsal koordinatları $(r, \\theta)$ nedir?',
        en: 'Find the polar coordinates $(r, \\theta)$ of $\\vec{r} = (45.0\\hat{i} + 20.0\\hat{j})\\text{ m}$.',
      },
      options: [
        { tr: '$(49.2,\\; 48.0^\\circ)$', en: '$(49.2,\\; 48.0^\\circ)$' },
        { tr: '$(49.2,\\; 24.0^\\circ)$', en: '$(49.2,\\; 24.0^\\circ)$' },
        { tr: '$(45.0,\\; 66^\\circ)$', en: '$(45.0,\\; 66^\\circ)$' },
        { tr: '$(40.3,\\; 24.0^\\circ)$', en: '$(40.3,\\; 24.0^\\circ)$' },
        { tr: '$(40.3,\\; 30.0^\\circ)$', en: '$(40.3,\\; 30.0^\\circ)$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (49.2, 24.0°)', en: 'B (49.2, 24.0°)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Büyüklük & Açı:** $r = \\sqrt{45.0^2 + 20.0^2} = 49.2\\text{ m}$; $\\theta = \\arctan(20.0/45.0) = 24.0^\\circ$.',
          en: '**1. Magnitude & Angle:** $r = \\sqrt{45^2 + 20^2} = 49.2$, $\\theta = \\arctan(20/45) = 24.0^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'Birinci bölgede $\\theta = \\arctan(y/x)$ doğrudan açıyı verir.',
        en: 'In Quadrant I, $\\theta = \\arctan(y/x)$ directly gives the polar angle.',
      },
    },
    {
      num: 7,
      type: 'mcq',
      topicTag: { tr: 'Eğik Atış & Anlık Hız', en: 'Projectile Motion & Speed' },
      questionLatex: {
        tr: 'Bir taş $50.0\\text{ m/s}$ hızla ve $53.0^\\circ$ açıyla $h$ yüksekliğindeki bir kayalığa atılıyor. $5.00\\text{ s}$ sonra $A$ noktasına ulaştığına göre çarptığı andaki hızının büyüklüğü nedir? ($\\sin 53^\\circ=0.8,\\; \\cos 53^\\circ=0.6$)',
        en: 'A stone is thrown at $50.0\\text{ m/s}$ and $53.0^\\circ$ onto a cliff, landing at point $A$ after $5.00\\text{ s}$. Find its speed at $A$.',
      },
      options: [
        { tr: '$9.00\\text{ m/s}$', en: '$9.00\\text{ m/s}$' },
        { tr: '$28.6\\text{ m/s}$', en: '$28.6\\text{ m/s}$' },
        { tr: '$30.0\\text{ m/s}$', en: '$30.0\\text{ m/s}$' },
        { tr: '$31.3\\text{ m/s}$', en: '$31.3\\text{ m/s}$' },
        { tr: '$44.3\\text{ m/s}$', en: '$44.3\\text{ m/s}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (31.3 m/s)', en: 'D (31.3 m/s)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Hız Bileşenleri:** $v_x = 50.0(0.6) = 30.0\\text{ m/s}$, $v_y = 50.0(0.8) - 9.80(5.00) = 40 - 49 = -9.0\\text{ m/s}$.',
          en: '**1. Components:** $v_x = 30.0\\text{ m/s}$, $v_y = 40 - 9.80(5) = -9.0\\text{ m/s}$.',
        },
        {
          tr: '**2. Büyüklük:** $v = \\sqrt{30.0^2 + (-9.0)^2} = \\sqrt{981} = 31.3\\text{ m/s}$.',
          en: '**2. Magnitude:** $v = \\sqrt{30^2 + 9^2} = 31.3\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: '$h$ kayalık yüksekliğini bilmeye gerek olmadan $t=5\\text{ s}$ anındaki bileşenlerden sürat bulunur.',
        en: 'Knowing impact time $t=5.00\\text{ s}$ makes $h$ unnecessary.',
      },
    },
    {
      num: 8,
      type: 'mcq',
      topicTag: { tr: 'Dairesel Virajda Toplam İvme', en: 'Total Acceleration on Curved Track' },
      questionLatex: {
        tr: 'Bir tren $r = 100\\text{ m}$ yarıçaplı virajı dönerken süratini $15.0\\text{ s}$ içinde $90.0\\text{ km/saat}$’ten $36.0\\text{ km/saat}$’e sabit ivmeyle düşürüyor. $36.0\\text{ km/saat}$’e düştüğü andaki toplam ivmesi kaç $\\text{m/s}^2$’dir?',
        en: 'A train on a $100\\text{ m}$-radius turn slows uniformly from $90.0\\text{ km/h}$ to $36.0\\text{ km/h}$ in $15.0\\text{ s}$. Find its total acceleration magnitude when reaching $36.0\\text{ km/h}$.',
      },
      options: [
        { tr: '$0.71$', en: '$0.71$' },
        { tr: '$1.00$', en: '$1.00$' },
        { tr: '$1.41$', en: '$1.41$' },
        { tr: '$2.29$', en: '$2.29$' },
        { tr: '$2.53$', en: '$2.53$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (1.41 m/s²)', en: 'C (1.41 m/s²)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Birim & Teğetsel İvme:** $v_i = 25\\text{ m/s}$, $v_s = 10\\text{ m/s} \\implies a_t = (10-25)/15 = -1.0\\text{ m/s}^2$.',
          en: '**1. Tangential:** $v_i = 25$, $v_f = 10\\text{ m/s} \\implies a_t = -1.0\\text{ m/s}^2$.',
        },
        {
          tr: '**2. Merkezcil & Toplam:** $a_r = 10^2 / 100 = 1.0\\text{ m/s}^2 \\implies a = \\sqrt{a_r^2 + a_t^2} = \\sqrt{2} = 1.41\\text{ m/s}^2$.',
          en: '**2. Radial & Total:** $a_r = 1.0\\text{ m/s}^2 \\implies a = \\sqrt{1^2+1^2} = 1.41\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: '$a_t$ ve $a_r$ daima birbirine dik olduğundan Pisagor uygulanır.',
        en: 'Tangential and radial accelerations are orthogonal: $a = \\sqrt{a_t^2 + a_r^2}$.',
      },
    },
    {
      num: 9,
      type: 'mcq',
      topicTag: { tr: 'Çift Eğik Düzlem & İp Gerilmesi', en: 'Double Incline Pulley Tension' },
      questionLatex: {
        tr: 'Kütleleri $3.50\\text{ kg}$ ve $8.00\\text{ kg}$ olan iki blok $35.0^\\circ$ açılı iki sürtünmesiz eğik düzlem üzerinde makara üzerinden geçen iple bağlıdır. İpteki gerilme nedir? ($g = 9.80\\text{ m/s}^2$)',
        en: 'Blocks of $3.50\\text{ kg}$ and $8.00\\text{ kg}$ sit on frictionless $35.0^\\circ$ inclines joined over a pulley. Find the rope tension.',
      },
      options: [
        { tr: '$16.3\\text{ N}$', en: '$16.3\\text{ N}$' },
        { tr: '$18.6\\text{ N}$', en: '$18.6\\text{ N}$' },
        { tr: '$27.4\\text{ N}$', en: '$27.4\\text{ N}$' },
        { tr: '$31.2\\text{ N}$', en: '$31.2\\text{ N}$' },
        { tr: '$37.8\\text{ N}$', en: '$37.8\\text{ N}$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (27.4 N)', en: 'C (27.4 N)' },
      questionPage: 4,
      officialNote: {
        tr: 'Resmi PDF çözümünde ara satırda baskı hatasıyla $3\\times 8.5$ yazılmışsa da gerçek değerler $m_1=3.50$, $m_2=8.00$ ile $T = \\frac{2(3.50)(8.00)(9.80)\\sin 35^\\circ}{11.50} = 27.36\\text{ N} \\approx 27.4\\text{ N}$’dur.',
        en: 'Note: The printed solution has a typo ($3\\times 8.5$ in the intermediate fraction), while the actual values $3.50\\text{ kg}$ and $8.00\\text{ kg}$ yield the exact same answer $27.4\\text{ N}$.',
      },
      stepByStepSolution: [
        {
          tr: '**1. Newton Denklemleri:** $T - m_1 g\\sin\\theta = m_1 a$ ve $m_2 g\\sin\\theta - T = m_2 a$.',
          en: '**1. Equations:** $T - m_1 g\\sin\\theta = m_1 a$, $m_2 g\\sin\\theta - T = m_2 a$.',
        },
        {
          tr: '**2. Gerilme Formülü:** $T = \\dfrac{2m_1 m_2 g\\sin 35^\\circ}{m_1 + m_2} = \\dfrac{2(3.50)(8.00)(9.80)(0.5736)}{11.50} = 27.4\\text{ N}$.',
          en: '**2. Tension:** $T = \\dfrac{2(3.50)(8.00)(9.80)\\sin 35^\\circ}{11.50} = 27.4\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Simetrik $\\theta$ açılı çift eğik düzlemde $T = \\frac{2m_1 m_2 g\\sin\\theta}{m_1+m_2}$’dir.',
        en: 'On symmetric inclines, $T = \\frac{2m_1 m_2 g\\sin\\theta}{m_1+m_2}$.',
      },
    },
    {
      num: 10,
      type: 'mcq',
      topicTag: { tr: 'Yatay İtme ile Eğik Düzlem', en: 'Horizontal Push on Frictionless Incline' },
      questionLatex: {
        tr: '$m = 2.50\\text{ kg}$ blok, $45.0^\\circ$ sürtünmesiz eğik düzlemde yatay $F = 32.0\\text{ N}$ kuvvetle yukarı itiliyor. Bloğun ivmesi kaç $\\text{m/s}^2$’dir?',
        en: 'A $2.50\\text{ kg}$ block is pushed up a frictionless $45.0^\\circ$ incline by horizontal $F = 32.0\\text{ N}$ (TR stem values used by official key). Find its acceleration.',
      },
      options: [
        { tr: '$1.14\\text{ m/s}^2$', en: '$1.14\\text{ m/s}^2$' },
        { tr: '$2.12\\text{ m/s}^2$', en: '$2.12\\text{ m/s}^2$' },
        { tr: '$3.00\\text{ m/s}^2$', en: '$3.00\\text{ m/s}^2$' },
        { tr: '$5.30\\text{ m/s}^2$', en: '$5.30\\text{ m/s}^2$' },
        { tr: '$9.80\\text{ m/s}^2$', en: '$9.80\\text{ m/s}^2$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (2.12 m/s²)', en: 'B (2.12 m/s²)' },
      questionPage: 4,
      officialNote: {
        tr: 'İngilizce kitapçıkta soru metni hatalı biçimde $30^\\circ, 25\\text{ N}, 3\\text{ kg}$ basılmışsa da kendi resmi çözümü TR değerleri ($45^\\circ, 32\\text{ N}, 2.5\\text{ kg}$) ile $2.12\\text{ m/s}^2$ hesaplamaktadır.',
        en: 'Official EN booklet stem misprinted $(30^\\circ, 25\\text{ N}, 3\\text{ kg})$, while its own official key uses the TR values $(45^\\circ, 32.0\\text{ N}, 2.50\\text{ kg})$ giving $2.12\\text{ m/s}^2$.',
      },
      stepByStepSolution: [
        {
          tr: '**1. Eğik Yüzey Eksenleri:** $\\sum F_x = F\\cos 45^\\circ - mg\\sin 45^\\circ = ma$.',
          en: '**1. Along Incline:** $a = \\dfrac{F\\cos 45^\\circ - mg\\sin 45^\\circ}{m}$.',
        },
        {
          tr: '**2. Hesap:** $a = \\dfrac{32.0 - 2.50(9.80)}{2.50\\sqrt{2}} = \\dfrac{7.50}{3.536} = 2.12\\text{ m/s}^2$.',
          en: '**2. Value:** $a = \\dfrac{32.0 - 24.5}{2.50\\sqrt{2}} = 2.12\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: 'Yatay kuvvetin eğik düzlem eksenindeki izdüşümü $F\\cos\\theta$’dır.',
        en: 'Horizontal force projects onto the incline as $F\\cos\\theta$.',
      },
    },
    {
      num: 11,
      type: 'mcq',
      topicTag: { tr: 'Sürtünmeli Yatayda Durma Mesafesi', en: 'Stopping Distance with Friction' },
      questionLatex: {
        tr: 'Düz yatay zeminde $\\mu_k = 0.18$ sürtünme katsayılı yüzeyde $4.50\\text{ m/s}$ ilk hız kazandırılan kutu durana kadar kaç metre yol alır? ($g = 9.80\\text{ m/s}^2$)',
        en: 'A box slides across a flat floor ($\\mu_k = 0.18$) starting at $4.50\\text{ m/s}$. How far does it slide before stopping?',
      },
      options: [
        { tr: '$4.17\\text{ m}$', en: '$4.17\\text{ m}$' },
        { tr: '$4.45\\text{ m}$', en: '$4.45\\text{ m}$' },
        { tr: '$4.87\\text{ m}$', en: '$4.87\\text{ m}$' },
        { tr: '$5.42\\text{ m}$', en: '$5.42\\text{ m}$' },
        { tr: '$5.75\\text{ m}$', en: '$5.75\\text{ m}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (5.75 m)', en: 'E (5.75 m)' },
      questionPage: 5,
      stepByStepSolution: [
        {
          tr: '**1. İvme:** $a = -\\mu_k g = -0.18(9.80) = -1.764\\text{ m/s}^2$.',
          en: '**1. Deceleration:** $a = -\\mu_k g = -1.764\\text{ m/s}^2$.',
        },
        {
          tr: '**2. Mesafe:** $\\Delta x = \\dfrac{4.50^2}{2(1.764)} = 5.74\\text{ m}$ (resmi şık: $5.75\\text{ m}$).',
          en: '**2. Distance:** $\\Delta x = \\dfrac{4.50^2}{2(1.76)} = 5.75\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Serbest kaymada yatay durma mesafesi $\\Delta x = \\dfrac{v_i^2}{2\\mu_k g}$ kütleden bağımsızdır.',
        en: 'Stopping distance $\\Delta x = v_i^2/(2\\mu_k g)$ is independent of mass.',
      },
    },
    {
      num: 12,
      type: 'mcq',
      topicTag: { tr: 'İki İple Düşey Mil Etrafında Dönme', en: 'Two Strings Rotating on Vertical Rod' },
      questionLatex: {
        tr: '$4.00\\text{ kg}$’lık blok düşey çubuk üzerinde aralarında $2.00\\text{ m}$ mesafe bulunan iki gergin $1.25\\text{ m}$’lik iple dönmektedir. Üst ipteki gerilme $80\\text{ N}$ ise merkezcil kuvvetin büyüklüğü nedir?',
        en: 'A $4.00\\text{ kg}$ block revolves around a vertical rod held by two $1.25\\text{ m}$ strings anchored $2.00\\text{ m}$ apart. If $T_{\\text{upper}} = 80\\text{ N}$, find the centripetal force.',
      },
      options: [
        { tr: '$37\\text{ N}$', en: '$37\\text{ N}$' },
        { tr: '$45\\text{ N}$', en: '$45\\text{ N}$' },
        { tr: '$63\\text{ N}$', en: '$63\\text{ N}$' },
        { tr: '$67\\text{ N}$', en: '$67\\text{ N}$' },
        { tr: '$75\\text{ N}$', en: '$75\\text{ N}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (67 N)', en: 'D (67 N)' },
      questionPage: 5,
      stepByStepSolution: [
        {
          tr: '**1. Geometri (3–4–5):** $\\cos\\theta = \\dfrac{1.00}{1.25} = 0.80 \\implies \\theta = 36.9^\\circ,\\; \\sin\\theta = 0.60$.',
          en: '**1. Geometry:** $\\cos\\theta = 1.00/1.25 = 0.80 \\implies \\sin\\theta = 0.60$.',
        },
        {
          tr: '**2. Alt İp & Merkezcil Kuvvet:** $(80 - T_{\\text{alt}})\\cos\\theta = mg \\implies T_{\\text{alt}} = 80 - \\dfrac{39.2}{0.80} = 31\\text{ N}$. $\\sum F_r = (80+31)\\sin 36.9^\\circ = 66.6 \\approx 67\\text{ N}$.',
          en: '**2. Lower Tension & Centripetal:** $T_{\\text{lower}} = 31\\text{ N} \\implies F_r = (80+31)(0.60) \\approx 67\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'İki gergin ipte dikey bileşenler farkı $mg$’yi dengeler, yatay bileşenler toplamı merkezcil kuvveti verir.',
        en: 'Vertical tension difference balances $mg$; horizontal sum provides $F_r$.',
      },
    },
    {
      num: 13,
      type: 'mcq',
      topicTag: { tr: 'Tepe & Çukurda Normal Kuvvet', en: 'Hilltop & Valley Normal Force' },
      questionLatex: {
        tr: 'Aynı yarıçaplı tepe ve çukurda sabit süratle giden araçta $70.0\\text{ kg}$’lık sürücüye tepede koltuğun normal kuvveti $0$ ise çukur tabanında kaç N’dur?',
        en: 'A $70.0\\text{ kg}$ driver travels at constant speed over equal-radius hill and valley. If $n_{\\text{top}}=0$, find $n_{\\text{bottom}}$.',
      },
      options: [
        { tr: '$1734$', en: '$1734$' },
        { tr: '$1856$', en: '$1856$' },
        { tr: '$1970$', en: '$1970$' },
        { tr: '$1190$', en: '$1190$' },
        { tr: '$1372$', en: '$1372$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (1372 N)', en: 'E (1372 N)' },
      questionPage: 6,
      stepByStepSolution: [
        {
          tr: '**1. Tepe ve Çukur:** Tepede $mv^2/R = mg$; çukurda $n = mg + mv^2/R = 2mg = 2(70.0)(9.80) = 1372\\text{ N}$.',
          en: '**1. Top & Bottom:** $mv^2/R = mg \\implies n_{\\text{bottom}} = 2mg = 1372\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Tepe sıfır-normal hızında çukurda normal kuvvet her zaman $2mg$ olur.',
        en: 'At zero-normal crest speed, valley normal force equals $2mg$.',
      },
    },
    {
      num: 14,
      type: 'mcq',
      topicTag: { tr: 'Döner Tabla Üzerinde Para', en: 'Coin on Rotating Turntable' },
      questionLatex: {
        tr: 'Madeni para ile döner tabla arasındaki statik sürtünme katsayısı $0.30$ ve tabla $33.3\\text{ devir/dk}$ ile dönüyor. Paranın kaymadan kalabileceği en büyük yarıçap nedir?',
        en: 'A coin rests on a turntable spinning at $33.3\\text{ rpm}$ with $\\mu_s = 0.30$. Find the maximum radius before slipping.',
      },
      options: [
        { tr: '$0.024\\text{ m}$', en: '$0.024\\text{ m}$' },
        { tr: '$0.048\\text{ m}$', en: '$0.048\\text{ m}$' },
        { tr: '$0.121\\text{ m}$', en: '$0.121\\text{ m}$' },
        { tr: '$0.266\\text{ m}$', en: '$0.266\\text{ m}$' },
        { tr: '$0.484\\text{ m}$', en: '$0.484\\text{ m}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (0.266 m)', en: 'D (0.266 m)' },
      questionPage: 6,
      officialNote: {
        tr: 'Resmi PDF çözüm satırında $\\mu_s=0.30$ yerine yanlışlıkla $0.33$ yazıldığından $0.266\\text{ m}$ (D) resmi cevap kabul edilmiştir; $\\mu_s=0.30$ ile gerçek sayısal değer $0.242\\text{ m}$’dir.',
        en: 'Official solution key substituted $\\mu_s=0.33$ instead of $0.30$ in the final fraction, yielding official choice D ($0.266\\text{ m}$); true value with $0.30$ is $0.242\\text{ m}$.',
      },
      stepByStepSolution: [
        {
          tr: '**1. Açısal Hız:** $\\omega = \\dfrac{33.3 \\times 2\\pi}{60} = 3.487\\text{ rad/s}$.',
          en: '**1. Angular Speed:** $\\omega = 3.487\\text{ rad/s}$.',
        },
        {
          tr: '**2. Yarıçap ($\\mu_s g = \\omega^2 R$):** Resmi çözümde $\\dfrac{0.33\\times 9.80}{3.487^2} = 0.266\\text{ m}$ alınmıştır.',
          en: '**2. Max Radius:** Official key sets $R = \\dfrac{0.33\\times 9.80}{3.487^2} = 0.266\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Döner tablada maksimum yarıçap $R_{\\max} = \\mu_s g / \\omega^2$ bağıntısıyla bulunur.',
        en: 'Maximum non-slip radius on a turntable is $R_{\\max} = \\mu_s g / \\omega^2$.',
      },
    },
    {
      num: 15,
      type: 'mcq',
      topicTag: { tr: 'Yay + Kinetik Sürtünme Hız Hesabı', en: 'Spring + Kinetic Friction Speed' },
      questionLatex: {
        tr: '$m = 2.00\\text{ kg}$ blok, $k = 500\\text{ N/m}$ yayına bağlıdır. $x_i = 5.00\\text{ cm}$ çekilip bırakıldığında ($\\mu_k = 0.350$) denge noktasından geçerken hızı nedir?',
        en: 'A $2.00\\text{ kg}$ block attached to a $k=500\\text{ N/m}$ spring is released from $x_i=5.00\\text{ cm}$ with $\\mu_k=0.350$. Find its speed at $x=0$.',
      },
      options: [
        { tr: '$0.531\\text{ m/s}$', en: '$0.531\\text{ m/s}$' },
        { tr: '$0.697\\text{ m/s}$', en: '$0.697\\text{ m/s}$' },
        { tr: '$0.811\\text{ m/s}$', en: '$0.811\\text{ m/s}$' },
        { tr: '$1.13\\text{ m/s}$', en: '$1.13\\text{ m/s}$' },
        { tr: '$1.66\\text{ m/s}$', en: '$1.66\\text{ m/s}$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (0.531 m/s)', en: 'A (0.531 m/s)' },
      questionPage: 6,
      stepByStepSolution: [
        {
          tr: '**1. Enerji Dengesi:** $\\frac{1}{2}mv^2 = \\frac{1}{2}k x_i^2 - \\mu_k m g x_i$.',
          en: '**1. Energy:** $\\frac{1}{2}mv^2 = \\frac{1}{2}kx_i^2 - \\mu_k m g x_i$.',
        },
        {
          tr: '**2. Hesap:** $v = \\sqrt{\\dfrac{500(0.05)^2}{2.00} - 2(0.350)(9.80)(0.05)} = \\sqrt{0.625 - 0.343} = 0.531\\text{ m/s}$.',
          en: '**2. Speed:** $v = \\sqrt{0.625 - 0.343} = 0.531\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Sürtünme işi $\\mu_k m g x_i$, başlangıç yay potansiyel enerjisinden çıkarılır.',
        en: 'Subtract friction loss $\\mu_k m g x_i$ from $\\frac{1}{2}kx_i^2$.',
      },
    },
    {
      num: 16,
      type: 'mcq',
      topicTag: { tr: 'Değişken İvmeli Kuvvetin İşi', en: 'Work by Position-Varying Force' },
      questionLatex: {
        tr: '$m = 100\\text{ g}$ kütleli top $a(x) = (300 + 2000x + 600x^2)\\text{ m/s}^2$ ivmeyle $x=2.0\\text{ m}$’den $x=5.0\\text{ m}$’ye hareket ediyor. Yapılan iş kaç kJ’dur?',
        en: 'A $100\\text{ g}$ ball moves from $x=2.0\\text{ m}$ to $5.0\\text{ m}$ with $a(x) = (300 + 2000x + 600x^2)\\text{ m/s}^2$. Find the work in kJ.',
      },
      options: [
        { tr: '$4.5$', en: '$4.5$' },
        { tr: '$5.3$', en: '$5.3$' },
        { tr: '$5.8$', en: '$5.8$' },
        { tr: '$7.2$', en: '$7.2$' },
        { tr: '$8.9$', en: '$8.9$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (4.5 kJ)', en: 'A (4.5 kJ)' },
      questionPage: 7,
      stepByStepSolution: [
        {
          tr: '**1. Kuvvet ($m = 0.1\\text{ kg}$):** $F(x) = 30 + 200x + 60x^2$.',
          en: '**1. Force:** $F(x) = 0.1\\,a(x) = 30 + 200x + 60x^2$.',
        },
        {
          tr: '**2. İntegral:** $W = \\int_2^5 (30 + 200x + 60x^2)\\,dx = [30x + 100x^2 + 20x^3]_2^5 = 5150 - 620 = 4530\\text{ J} \\approx 4.5\\text{ kJ}$.',
          en: '**2. Integral:** $W = [30x + 100x^2 + 20x^3]_2^5 = 4530\\text{ J} \\approx 4.5\\text{ kJ}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Önce $F(x)=ma(x)$ ile $m=0.1\\text{ kg}$ çarpılır, sonra integrali alınır.',
        en: 'Multiply $a(x)$ by $m = 0.1\\text{ kg}$ before integrating over $x$.',
      },
    },
    {
      num: 17,
      type: 'mcq',
      topicTag: { tr: 'Vektörel Skaler Çarpım & Kinetik Enerji', en: 'Dot-Product Work & Kinetic Energy' },
      questionLatex: {
        tr: '$\\vec{r}_i = (2\\hat{i} + 5\\hat{j})\\text{ m}$’den $\\vec{r}_s = (6\\hat{i} - 2\\hat{j})\\text{ m}$’ye hareket eden $2.0\\text{ kg}$ cisme $(4\\hat{i} - 3\\hat{j})\\text{ N}$ sabit net kuvvet etkiyor. İlk sürati $4\\text{ m/s}$ ise son kinetik enerjisi kaç J’dur?',
        en: 'A constant net force $(4\\hat{i} - 3\\hat{j})\\text{ N}$ acts on a $2.0\\text{ kg}$ object moving from $(2\\hat{i}+5\\hat{j})\\text{ m}$ to $(6\\hat{i}-2\\hat{j})\\text{ m}$. If $v_i = 4\\text{ m/s}$, find $K_f$.',
      },
      options: [
        { tr: '$42\\text{ J}$', en: '$42\\text{ J}$' },
        { tr: '$53\\text{ J}$', en: '$53\\text{ J}$' },
        { tr: '$65\\text{ J}$', en: '$65\\text{ J}$' },
        { tr: '$73\\text{ J}$', en: '$73\\text{ J}$' },
        { tr: '$86\\text{ J}$', en: '$86\\text{ J}$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (53 J)', en: 'B (53 J)' },
      questionPage: 7,
      stepByStepSolution: [
        {
          tr: '**1. İş:** $\\Delta\\vec{r} = 4\\hat{i} - 7\\hat{j} \\implies W = (4)(4) + (-3)(-7) = 16 + 21 = 37\\text{ J}$.',
          en: '**1. Work:** $\\Delta\\vec{r} = 4\\hat{i} - 7\\hat{j} \\implies W = 16 + 21 = 37\\text{ J}$.',
        },
        {
          tr: '**2. Son Kinetik Enerji:** $K_s = K_i + W = \\frac{1}{2}(2.0)(4^2) + 37 = 16 + 37 = 53\\text{ J}$.',
          en: '**2. Final KE:** $K_f = 16 + 37 = 53\\text{ J}$.',
        },
      ],
      keyTakeaway: {
        tr: '$W_{\\text{net}} = \\vec{F}\\cdot\\Delta\\vec{r} = K_f - K_i$.',
        en: '$W_{\\text{net}} = \\vec{F}\\cdot\\Delta\\vec{r} = K_f - K_i$.',
      },
    },
    {
      num: 18,
      type: 'mcq',
      topicTag: { tr: 'Bağlı Sistem İş–Enerji & Sürtünme', en: 'Coupled Blocks Energy & Friction' },
      questionLatex: {
        tr: 'Masa üstündeki $3.00\\text{ kg}$ blok makarayla sarkıtılan $5.00\\text{ kg}$ bloğa bağlıdır. Durgun halden bırakılıp $5.00\\text{ kg}$ blok $1.5\\text{ m}$ aşağı düştüğünde sürat $3.74\\text{ m/s}$ ise yatay yüzeyin sürtünme katsayısı kaçtır?',
        en: 'A $3.00\\text{ kg}$ block on a table is tied to a hanging $5.00\\text{ kg}$ mass. After falling $1.5\\text{ m}$ from rest, speed is $3.74\\text{ m/s}$. Find $\\mu_k$.',
      },
      options: [
        { tr: '$0.10$', en: '$0.10$' },
        { tr: '$0.20$', en: '$0.20$' },
        { tr: '$0.30$', en: '$0.30$' },
        { tr: '$0.40$', en: '$0.40$' },
        { tr: '$0.50$', en: '$0.50$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (0.40)', en: 'D (0.40)' },
      questionPage: 8,
      stepByStepSolution: [
        {
          tr: '**1. Enerji Korunumu:** $m_2 g h - \\mu_k m_1 g h = \\frac{1}{2}(m_1 + m_2)v^2$.',
          en: '**1. Energy Balance:** $m_2 g h - \\mu_k m_1 g h = \\frac{1}{2}(m_1+m_2)v^2$.',
        },
        {
          tr: '**2. Hesap:** $\\mu_k = \\dfrac{5(9.8)(1.5) - \\frac{1}{2}(8)(3.74)^2}{3(9.8)(1.5)} = \\dfrac{73.5 - 55.95}{44.1} = 0.40$.',
          en: '**2. Value:** $\\mu_k = \\dfrac{73.5 - 55.95}{44.1} = 0.40$.',
        },
      ],
      keyTakeaway: {
        tr: 'Sistemde iki kütle aynı hızla hareket ettiği için kinetik enerjide $(m_1+m_2)$ yazılır.',
        en: 'Both blocks share the same speed, so total kinetic energy uses $(m_1+m_2)$.',
      },
    },
    {
      num: 19,
      type: 'mcq',
      topicTag: { tr: 'Sürtünmeli Eğik Düzlemde Durma', en: 'Friction on Ramp Energy Method' },
      questionLatex: {
        tr: '$10.0\\text{ kg}$ blok, $v_i = 10\\text{ m/s}$ ilk hızla $30^\\circ$’lik eğik düzlemde yukarı fırlatılıp $d = 4.0\\text{ m}$ yol aldıktan sonra durmaktadır. $\\mu_k$ kaçtır?',
        en: 'A $10.0\\text{ kg}$ block slides $d = 4.0\\text{ m}$ up a $30^\\circ$ incline from $10\\text{ m/s}$ before stopping. Find $\\mu_k$.',
      },
      options: [
        { tr: '$0.43$', en: '$0.43$' },
        { tr: '$0.55$', en: '$0.55$' },
        { tr: '$0.59$', en: '$0.59$' },
        { tr: '$0.66$', en: '$0.66$' },
        { tr: '$0.90$', en: '$0.90$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (0.90)', en: 'E (0.90)' },
      questionPage: 8,
      stepByStepSolution: [
        {
          tr: '**1. Enerji Değişimi:** $\\Delta K = -\\frac{1}{2}(10)(10^2) = -500\\text{ J}$; $\\Delta U = 10(9.8)(4.0)\\sin 30^\\circ = +196\\text{ J}$.',
          en: '**1. Energy Change:** $\\Delta K = -500\\text{ J}$, $\\Delta U = +196\\text{ J}$.',
        },
        {
          tr: '**2. Sürtünme Katsayısı:** $f_k = \\dfrac{500 - 196}{4.0} = 76\\text{ N} \\implies \\mu_k = \\dfrac{76}{10(9.8)\\cos 30^\\circ} = 0.90$.',
          en: '**2. Coefficient:** $f_k = 76\\text{ N} \\implies \\mu_k = \\dfrac{76}{98\\cos 30^\\circ} = 0.90$.',
        },
      ],
      keyTakeaway: {
        tr: 'Mekanik enerji kaybı $\\Delta E_{\\text{mek}} = -f_k d$ doğrudan sürtünme kuvvetini verir.',
        en: 'Total mechanical energy loss $-(\\Delta K + \\Delta U) = f_k d$.',
      },
    },
    {
      num: 20,
      type: 'mcq',
      topicTag: { tr: 'Çekilen Blokta İş–Enerji Teoremi', en: 'Pulled Block Work–Energy' },
      questionLatex: {
        tr: 'Başlangıçta durgun $4.0\\text{ kg}$’lık blok $16\\text{ N}$ yatay kuvvetle yatay zeminde çekiliyor. $\\mu_k = 0.15$ ise $3.0\\text{ m}$ hareket ettikten sonraki hızı kaç $\\text{m/s}$’dir?',
        en: 'A $4.0\\text{ kg}$ block starting from rest is pulled by $16\\text{ N}$ horizontally across a floor ($\\mu_k = 0.15$). Find its speed after $3.0\\text{ m}$.',
      },
      options: [
        { tr: '$1.2$', en: '$1.2$' },
        { tr: '$2.8$', en: '$2.8$' },
        { tr: '$3.9$', en: '$3.9$' },
        { tr: '$6.8$', en: '$6.8$' },
        { tr: '$7.5$', en: '$7.5$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (3.9 m/s)', en: 'C (3.9 m/s)' },
      questionPage: 9,
      stepByStepSolution: [
        {
          tr: '**1. Net İş:** $f_k = 0.15(4.0)(9.8) = 5.88\\text{ N}$; $W_{\\text{net}} = (16 - 5.88)(3.0) = 30.36\\text{ J}$.',
          en: '**1. Net Work:** $W_{\\text{net}} = (16 - 5.88)(3.0) = 30.36\\text{ J}$.',
        },
        {
          tr: '**2. Hız:** $v_f = \\sqrt{\\dfrac{2(30.36)}{4.0}} = \\sqrt{15.18} = 3.90\\text{ m/s}$.',
          en: '**2. Final Speed:** $v_f = \\sqrt{15.18} = 3.90\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Net kuvvet işi $W_{\\text{net}} = (F - f_k)d = \\frac{1}{2}mv_f^2$ tek satırda çözer.',
        en: 'Net work $(F - f_k)d = \\frac{1}{2}mv_f^2$ gives $v_f$ immediately.',
      },
    },
  ],
};
