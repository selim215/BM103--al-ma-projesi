import { FIZ103PastMidtermPaper } from '../types/fiz103';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const FIZ103_MIDTERM_2022: FIZ103PastMidtermPaper = {
  id: '2022-vize-a',
  yearLabel: { tr: '2022–2023 Vize', en: '2022–2023 Midterm' },
  groupLabel: { tr: 'Grup A', en: 'Group A' },
  examDate: '2022–2023',
  durationMin: 75,
  pdfFile: 'FIZ103_Vize_22-23_9f9c043a.pdf',
  pdfUrl: `${R2_BASE_URL}/FIZ103_Vize_22-23_9f9c043a.pdf`,
  pdfLabel: 'FIZ103 2022–23 Vize A',
  summaryNote: {
    tr: '20 çoktan seçmeli soru — boyut analizi, dalış uçağından füze bırakma, eğik atış tepe/taban hızı, silindir içi dönme (rotor), iş integrali, Atwood kovaları ve U(x) kuvvet türevi.',
    en: '20 multiple-choice questions — dimensional analysis, diving plane release, projectile top/launch ratio, rotor ride, work integral, Atwood buckets, and $F = -dU/dx$.',
  },
  questions: [
    {
      num: 1,
      type: 'mcq',
      topicTag: { tr: 'Boyut Analizi', en: 'Dimensional Analysis' },
      questionLatex: {
        tr: '$A = BC$ olduğunu ve $A$’nın $L/M$, $C$’nin ise $L/T$ boyutuna sahip olduğunu varsayalım. $B$’nin boyutu ne olur?',
        en: 'Suppose $A = BC$, where $[A] = L/M$ and $[C] = L/T$. What is the dimension of $B$?',
      },
      options: [
        { tr: '$L^2 T / M$', en: '$L^2 T / M$' },
        { tr: '$L^2 / TM$', en: '$L^2 / TM$' },
        { tr: '$TM / L^2$', en: '$TM / L^2$' },
        { tr: '$M / L^2 T$', en: '$M / L^2 T$' },
        { tr: '$T / M$', en: '$T / M$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (T/M)', en: 'E (T/M)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Boyut Bölmesi:** $[B] = \\dfrac{[A]}{[C]} = \\dfrac{L/M}{L/T} = \\dfrac{T}{M}$.',
          en: '**1. Ratio:** $[B] = [A]/[C] = (L/M)/(L/T) = T/M$.',
        },
      ],
      keyTakeaway: {
        tr: 'Bölme işleminde $L$ uzunluk boyutu sadeleşir.',
        en: 'Length $L$ cancels directly when dividing $[A]$ by $[C]$.',
      },
    },
    {
      num: 2,
      type: 'mcq',
      topicTag: { tr: 'Düşey Yukarı Atış', en: 'Vertical Upward Throw' },
      questionLatex: {
        tr: 'Bir atıcı $12\\text{ m/s}$ başlangıç hızıyla $y$ ekseni boyunca yukarı doğru beyzbol topu fırlatıyor. Topun çıkacağı maksimum yükseklik ve bu yüksekliğe çıkış süresi nedir? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A pitcher throws a ball straight up at $12\\text{ m/s}$. Find the maximum height and time to reach it.',
      },
      options: [
        { tr: '$1.2\\text{ s},\\; 7.3\\text{ m}$', en: '$1.2\\text{ s},\\; 7.3\\text{ m}$' },
        { tr: '$1.2\\text{ s},\\; 5.3\\text{ m}$', en: '$1.2\\text{ s},\\; 5.3\\text{ m}$' },
        { tr: '$1.0\\text{ s},\\; 6.3\\text{ m}$', en: '$1.0\\text{ s},\\; 6.3\\text{ m}$' },
        { tr: '$1.5\\text{ s},\\; 7.8\\text{ m}$', en: '$1.5\\text{ s},\\; 7.8\\text{ m}$' },
        { tr: '$1.5\\text{ s},\\; 10.3\\text{ m}$', en: '$1.5\\text{ s},\\; 10.3\\text{ m}$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (1.2 s, 7.3 m)', en: 'A (1.2 s, 7.3 m)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Çıkış Süresi & Yükseklik:** $t = \\dfrac{12}{9.8} = 1.22\\text{ s}$; $h_{\\max} = \\dfrac{12^2}{2(9.8)} = 7.35\\text{ m}$.',
          en: '**1. Time & Height:** $t = 12/9.8 = 1.2\\text{ s}$; $h_{\\max} = 144/19.6 = 7.3\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: '$t_{\\text{çıkış}} = v_0/g$ ve $h_{\\max} = v_0^2/(2g)$.',
        en: '$t_{\\text{up}} = v_0/g$ and $h_{\\max} = v_0^2/(2g)$.',
      },
    },
    {
      num: 3,
      type: 'mcq',
      topicTag: { tr: 'Konum Türevi ile İvme', en: 'Acceleration via Derivative' },
      questionLatex: {
        tr: '$x(t) = 2 + 3t - t^2$ denklemine göre hareket eden parçacığın $t = 3\\text{ s}$’deki ivmesi kaç $\\text{m/s}^2$’dir?',
        en: 'A particle moves with $x(t) = 2 + 3t - t^2$. Find its acceleration at $t = 3\\text{ s}$.',
      },
      options: [
        { tr: '$2$', en: '$2$' },
        { tr: '$-1$', en: '$-1$' },
        { tr: '$1$', en: '$1$' },
        { tr: '$-2$', en: '$-2$' },
        { tr: '$4$', en: '$4$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (-2 m/s²)', en: 'D (-2 m/s²)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. İkinci Türev:** $v(t) = 3 - 2t \\implies a(t) = -2\\text{ m/s}^2$ (her $t$ için sabit).',
          en: '**1. Second Derivative:** $v = 3 - 2t \\implies a = -2\\text{ m/s}^2$ (constant).',
        },
      ],
      keyTakeaway: {
        tr: '$t^2$ teriminin katsayısının $2$ katı sabit ivmeyi verir.',
        en: 'Acceleration equals twice the $t^2$ coefficient.',
      },
    },
    {
      num: 4,
      type: 'mcq',
      topicTag: { tr: 'Vektör Toplamının Bileşeni', en: 'Vector Sum x-Component' },
      questionLatex: {
        tr: 'Diyagramda $|\\vec{A}| = 12\\text{ m}$ ($+x$ ile $+45^\\circ$) ve $|\\vec{B}| = 8\\text{ m}$ (yataydan $-60^\\circ$) verilmiştir. $\\vec{A}+\\vec{B}$’nin $x$ bileşeni kaç m’dir? ($\\cos 45^\\circ=0.7,\\; \\cos 60^\\circ=0.5$)',
        en: 'In the diagram, $|\\vec{A}|=12\\text{ m}$ at $+45^\\circ$ and $|\\vec{B}|=8\\text{ m}$ at $-60^\\circ$ from horizontal. Find $(\\vec{A}+\\vec{B})_x$.',
      },
      options: [
        { tr: '$5.5$', en: '$5.5$' },
        { tr: '$7.6$', en: '$7.6$' },
        { tr: '$12.4$', en: '$12.4$' },
        { tr: '$14$', en: '$14$' },
        { tr: '$15$', en: '$15$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (12.4 m)', en: 'C (12.4 m)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. x-Bileşenleri:** $A_x = 12\\cos 45^\\circ = 12(0.7) = 8.4\\text{ m}$; $B_x = 8\\cos 60^\\circ = 8(0.5) = 4.0\\text{ m}$.',
          en: '**1. x-Components:** $A_x = 12(0.7) = 8.4\\text{ m}$, $B_x = 8(0.5) = 4.0\\text{ m}$.',
        },
        {
          tr: '**2. Toplam:** $A_x + B_x = 8.4 + 4.0 = 12.4\\text{ m}$.',
          en: '**2. Sum:** $8.4 + 4.0 = 12.4\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'İki vektörün de yatay yönelimi $+x$ tarafında olduğu için $x$ bileşenleri toplanır.',
        en: 'Both vectors point rightward, so both $x$-components are positive.',
      },
    },
    {
      num: 5,
      type: 'mcq',
      topicTag: { tr: 'Vektör İşlemi ve Açısı', en: 'Vector Operation & Angle' },
      questionLatex: {
        tr: '$\\vec{A} = 12\\hat{i} - 16\\hat{j}$ ve $\\vec{B} = -24\\hat{i} + 10\\hat{j}$ ise $\\vec{C} = 2\\vec{A} - \\vec{B}$ vektörünün $x$ ekseniyle yaptığı açı nedir?',
        en: 'Given $\\vec{A} = 12\\hat{i} - 16\\hat{j}$ and $\\vec{B} = -24\\hat{i} + 10\\hat{j}$, find the angle of $\\vec{C} = 2\\vec{A} - \\vec{B}$ with the $x$-axis.',
      },
      options: [
        { tr: '$-49^\\circ$', en: '$-49^\\circ$' },
        { tr: '$-41^\\circ$', en: '$-41^\\circ$' },
        { tr: '$+49^\\circ$', en: '$+49^\\circ$' },
        { tr: '$+41^\\circ$', en: '$+41^\\circ$' },
        { tr: '$+221^\\circ$', en: '$+221^\\circ$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (-41°)', en: 'B (-41°)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Vektör:** $\\vec{C} = (24 - (-24))\\hat{i} + (-32 - 10)\\hat{j} = 48\\hat{i} - 42\\hat{j}$.',
          en: '**1. Subtract:** $\\vec{C} = 48\\hat{i} - 42\\hat{j}$.',
        },
        {
          tr: '**2. Açı:** $\\theta = \\arctan(-42/48) = -41.2^\\circ \\approx -41^\\circ$.',
          en: '**2. Angle:** $\\theta = \\arctan(-42/48) \\approx -41^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'IV. bölgede ($+x, -y$) açı negatiftir.',
        en: 'Quadrant IV ($+x, -y$) gives a negative angle.',
      },
    },
    {
      num: 6,
      type: 'mcq',
      topicTag: { tr: 'Dalan Uçaktan Serbest Bırakılan Füze', en: 'Missile Released from Diving Plane' },
      questionLatex: {
        tr: 'Yatayla $30.0^\\circ$ dalış açısı yaparak $290.0\\text{ km/sa}$ hızla giden uçak füze bırakıyor. Yatay menzil $d = 700\\text{ m}$ olduğuna göre füzenin havada kalma süresi kaç saniyedir?',
        en: 'A plane diving at $30.0^\\circ$ below horizontal at $290.0\\text{ km/h}$ releases a missile whose horizontal travel is $d = 700\\text{ m}$. Find the flight time in seconds.',
      },
      options: [
        { tr: '$10$', en: '$10$' },
        { tr: '$11$', en: '$11$' },
        { tr: '$12$', en: '$12$' },
        { tr: '$13$', en: '$13$' },
        { tr: '$14$', en: '$14$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (10 s)', en: 'A (10 s)' },
      questionPage: 1,
      stepByStepSolution: [
        {
          tr: '**1. Yatay Hız Bileşeni:** $v_0 = 290/3.6 = 80.56\\text{ m/s} \\implies v_{0x} = 80.56\\cos 30^\\circ = 69.76\\text{ m/s}$.',
          en: '**1. Horizontal Speed:** $v_{0x} = (290/3.6)\\cos 30^\\circ = 69.76\\text{ m/s}$.',
        },
        {
          tr: '**2. Süre:** $t = d / v_{0x} = 700 / 69.76 = 10.03\\text{ s} \\approx 10\\text{ s}$.',
          en: '**2. Flight Time:** $t = 700 / 69.76 \\approx 10\\text{ s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Yatay hız sabit olduğundan yatay menzil $d = v_{0x} t$ hemen süreyi verir.',
        en: 'Constant $v_x$ directly gives $t = d / v_{0x}$.',
      },
    },
    {
      num: 7,
      type: 'mcq',
      topicTag: { tr: 'Eğik Atışta Çarpma Sürati', en: 'Projectile Impact Speed' },
      questionLatex: {
        tr: 'Bir taş $42\\text{ m/s}$ hızla ve $60.0^\\circ$ açıyla $h$ yüksekliğindeki kayalığa atılıyor. $5.5\\text{ s}$ sonra çarptığı andaki hızının büyüklüğü kaç $\\text{m/s}$’dir?',
        en: 'A stone is thrown at $42\\text{ m/s}$ and $60.0^\\circ$ onto a cliff, landing after $5.5\\text{ s}$. Find its impact speed.',
      },
      options: [
        { tr: '$24.4$', en: '$24.4$' },
        { tr: '$25.4$', en: '$25.4$' },
        { tr: '$26.4$', en: '$26.4$' },
        { tr: '$27.4$', en: '$27.4$' },
        { tr: '$28.4$', en: '$28.4$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (27.4 m/s)', en: 'D (27.4 m/s)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Bileşenler:** $v_x = 42\\cos 60^\\circ = 21.0\\text{ m/s}$; $v_y = 42\\sin 60^\\circ - 9.8(5.5) = 36.37 - 53.90 = -17.53\\text{ m/s}$.',
          en: '**1. Components:** $v_x = 21.0\\text{ m/s}$, $v_y = 36.37 - 53.90 = -17.53\\text{ m/s}$.',
        },
        {
          tr: '**2. Büyüklük:** $v = \\sqrt{21.0^2 + (-17.53)^2} = 27.36 \\approx 27.4\\text{ m/s}$.',
          en: '**2. Speed:** $v = \\sqrt{21^2 + 17.53^2} = 27.4\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Tepeden geçtikten sonra $v_y$ negatif olur ama kare alındığı için sürate pozitif eklenir.',
        en: 'Negative $v_y$ squares positively in $\\sqrt{v_x^2 + v_y^2}$.',
      },
    },
    {
      num: 8,
      type: 'mcq',
      topicTag: { tr: 'Tepe Noktası Hızı Oranı', en: 'Launch Angle from Peak Speed Ratio' },
      questionLatex: {
        tr: 'Bir merminin ilk hızının büyüklüğü, maksimum yükseklikteki hızının $5.00$ katıdır. Atılma açısı kaç derecedir?',
        en: 'A projectile’s launch speed is $5.00$ times its speed at maximum height. Find the launch angle in degrees.',
      },
      options: [
        { tr: '$82.5$', en: '$82.5$' },
        { tr: '$79.5$', en: '$79.5$' },
        { tr: '$80.5$', en: '$80.5$' },
        { tr: '$81.5$', en: '$81.5$' },
        { tr: '$78.5$', en: '$78.5$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (78.5°)', en: 'E (78.5°)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Tepe Hızı:** Maksimum yükseklikte $v_y=0$ olduğundan $v_{\\text{tepe}} = v_0\\cos\\theta$.',
          en: '**1. Peak Speed:** At peak height, $v_{\\text{top}} = v_0\\cos\\theta$.',
        },
        {
          tr: '**2. Açı:** $v_0 = 5(v_0\\cos\\theta) \\implies \\cos\\theta = 0.20 \\implies \\theta = \\arccos(0.20) = 78.5^\\circ$.',
          en: '**2. Angle:** $\\cos\\theta = 1/5 = 0.20 \\implies \\theta = 78.5^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'Maksimum yükseklikte yalnızca yatay hız $v_x = v_0\\cos\\theta$ kalır.',
        en: 'At peak altitude, speed is purely $v_0\\cos\\theta$.',
      },
    },
    {
      num: 9,
      type: 'mcq',
      topicTag: { tr: 'Grafikten İvme & Kuvvet Açısı', en: 'Force Angle from v_x–t Graph' },
      questionLatex: {
        tr: 'Sürtünmesiz buzda $4.0\\text{ kg}$ diske $\\vec{F}_1$ ($+x$ yönünde, $7.0\\text{ N}$) ve $\\vec{F}_2$ ($9.0\\text{ N}$) kuvvetleri etkiyor. $v_x\\text{–}t$ grafiği $t=0$’da $-4$, $t=3\\text{ s}$’de $+5\\text{ m/s}$ doğrusal artış gösteriyorsa $\\vec{F}_1$ ile $\\vec{F}_2$ arasındaki açı kaç derecedir?',
        en: 'A $4.0\\text{ kg}$ puck on frictionless ice experiences $F_1 = 7.0\\text{ N}$ along $+x$ and $F_2 = 9.0\\text{ N}$. Its $v_x\\text{–}t$ graph rises linearly from $-4$ to $+5\\text{ m/s}$ in $3\\text{ s}$. Find the angle between $\\vec{F}_1$ and $\\vec{F}_2$.',
      },
      options: [
        { tr: '$53.3$', en: '$53.3$' },
        { tr: '$54.3$', en: '$54.3$' },
        { tr: '$55.3$', en: '$55.3$' },
        { tr: '$56.3$', en: '$56.3$' },
        { tr: '$57.3$', en: '$57.3$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (56.3°)', en: 'D (56.3°)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Net x-Kuvveti:** $a_x = \\dfrac{5 - (-4)}{3} = 3.0\\text{ m/s}^2 \\implies F_{\\text{net},x} = 4.0(3.0) = 12.0\\text{ N}$.',
          en: '**1. Net x-Force:** $a_x = 3.0\\text{ m/s}^2 \\implies F_{\\text{net},x} = 12.0\\text{ N}$.',
        },
        {
          tr: '**2. Açı:** $F_{1x}+F_{2x} = 7.0 + F_{2x} = 12.0 \\implies F_{2x} = 5.0\\text{ N} \\implies \\theta = \\arccos(5.0/9.0) = 56.3^\\circ$.',
          en: '**2. Angle:** $F_{2x} = 5.0\\text{ N} \\implies \\theta = \\arccos(5/9) = 56.3^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: '$v_x\\text{–}t$ eğimi doğrudan $a_x$’i, o da net kuvvetin $x$ bileşenini verir.',
        en: 'Slope of $v_x\\text{–}t$ gives $a_x$, fixing $F_{2x}$.',
      },
    },
    {
      num: 10,
      type: 'mcq',
      topicTag: { tr: 'Statik Denge & Sürtünme Kuvveti', en: 'Static Equilibrium Friction Force' },
      questionLatex: {
        tr: 'Şekildeki sistem hareketsizdir. Her iki blok $W = 20\\text{ N}$ ağırlığındadır ve eğik düzlemin boyutları $a = 3\\text{ m}, b = 4\\text{ m}$ (3–4–5 üçgeni) şeklindedir. Eğik düzlemdeki bloğa etkiyen sürtünme kuvveti kaç N’dur?',
        en: 'The system shown is at rest. Both blocks weigh $W = 20\\text{ N}$ and the incline has legs $a = 3\\text{ m}, b = 4\\text{ m}$. Find the friction force on the incline block.',
      },
      options: [
        { tr: '$4$', en: '$4$' },
        { tr: '$8$', en: '$8$' },
        { tr: '$12$', en: '$12$' },
        { tr: '$16$', en: '$16$' },
        { tr: '$20$', en: '$20$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (8 N)', en: 'B (8 N)' },
      questionPage: 2,
      stepByStepSolution: [
        {
          tr: '**1. Sarkıtılan Bloktan Gerilme:** $T = W = 20\\text{ N}$.',
          en: '**1. Hanging Block:** $T = W = 20\\text{ N}$.',
        },
        {
          tr: '**2. Eğik Düzlem Dengesi:** $\\sin\\theta = 3/5 = 0.6$, $W\\sin\\theta = 20(0.6) = 12\\text{ N}$. $T > W\\sin\\theta$ olduğundan sürtünme aşağı doğru $f_s = 20 - 12 = 8\\text{ N}$ olur.',
          en: '**2. Friction:** $W\\sin\\theta = 12\\text{ N}$; $f_s = T - W\\sin\\theta = 20 - 12 = 8\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Statik sürtünme $\\mu_s N$ değil, denge koşulundan ($T - W\\sin\\theta$) belirlenir.',
        en: 'Static friction equals whatever balances the pull along the incline.',
      },
    },
    {
      num: 11,
      type: 'mcq',
      topicTag: { tr: 'Yatay Kuvvetli Eğik Düzlem İvmesi', en: 'Horizontal Force on Smooth Incline' },
      questionLatex: {
        tr: '$m = 3.0\\text{ kg}$’lık blok $30^\\circ$ sürtünmesiz eğik düzlemde yatay $F = 50\\text{ N}$ kuvvetle yukarı itiliyor. Bloğun ivmesi kaç $\\text{m/s}^2$’dir? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A $3.0\\text{ kg}$ block is pushed up a frictionless $30^\\circ$ incline by horizontal $F = 50\\text{ N}$. Find its acceleration ($g = 9.8\\text{ m/s}^2$).',
      },
      options: [
        { tr: '$9.5$', en: '$9.5$' },
        { tr: '$4.8$', en: '$4.8$' },
        { tr: '$4.6$', en: '$4.6$' },
        { tr: '$2.9$', en: '$2.9$' },
        { tr: '$2.3$', en: '$2.3$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (9.5 m/s²)', en: 'A (9.5 m/s²)' },
      questionPage: 2,
      officialNote: {
        tr: 'Öğrenci taramasında kurşun kalemle yanlışlıkla $\\sin 30^\\circ$ yerine $mg = 29.4$ çıkarılarak `(c) 4.6` yuvarlak içine alınmıştır. Doğru fizik: $(50\\cos 30^\\circ - 3.0\\times 9.8\\sin 30^\\circ)/3.0 = (43.30 - 14.70)/3.0 = 9.53\\text{ m/s}^2 \\to \\mathbf{(a)\\;9.5}$.',
        en: 'Critical check: Handwritten pencil work on the scan mistakenly subtracted $mg=29.4$ instead of $mg\\sin 30^\\circ=14.7$, circling (c) 4.6. True physics gives $(43.30 - 14.70)/3.0 = 9.53\\text{ m/s}^2 \\implies \\mathbf{(a)\\;9.5}$.',
      },
      stepByStepSolution: [
        {
          tr: '**1. Bileşenler:** Yüzey boyunca yukarı $F\\cos 30^\\circ = 50(0.866) = 43.30\\text{ N}$, aşağı $mg\\sin 30^\\circ = 3.0(9.8)(0.5) = 14.70\\text{ N}$.',
          en: '**1. Parallel Forces:** $F\\cos 30^\\circ = 43.30\\text{ N}$ up, $mg\\sin 30^\\circ = 14.70\\text{ N}$ down.',
        },
        {
          tr: '**2. İvme:** $a = \\dfrac{43.30 - 14.70}{3.0} = \\dfrac{28.60}{3.0} = 9.53 \\approx 9.5\\text{ m/s}^2$.',
          en: '**2. Acceleration:** $a = 28.60 / 3.0 = 9.53\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: 'Eğik düzlemde aşağı çeken ağırlık bileşeni $mg$ değil $mg\\sin\\theta$’dır!',
        en: 'Gravity along the incline is $mg\\sin\\theta$, not $mg$!',
      },
    },
    {
      num: 12,
      type: 'mcq',
      topicTag: { tr: 'Düz Virajda Maksimum Sürat', en: 'Max Speed on Flat Curve' },
      questionLatex: {
        tr: 'Kamyon kasasındaki yumurta kolisi ile kasa arasındaki $\\mu_s = 0.450$’dir. Kamyon $r = 25.0\\text{ m}$ yarıçaplı düz virajda koli kaymadan en fazla kaç $\\text{m/s}$ hızla gidebilir?',
        en: 'A crate sits on a truck bed with $\\mu_s = 0.450$. Find the max speed on a flat $25.0\\text{ m}$-radius turn without the crate slipping.',
      },
      options: [
        { tr: '$15.0$', en: '$15.0$' },
        { tr: '$14.5$', en: '$14.5$' },
        { tr: '$13.5$', en: '$13.5$' },
        { tr: '$12.0$', en: '$12.0$' },
        { tr: '$10.5$', en: '$10.5$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (10.5 m/s)', en: 'E (10.5 m/s)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Viraj Şartı:** $v_{\\max} = \\sqrt{\\mu_s g r} = \\sqrt{0.450(9.8)(25.0)} = \\sqrt{110.25} = 10.5\\text{ m/s}$.',
          en: '**1. Max Speed:** $v_{\\max} = \\sqrt{0.450(9.8)(25.0)} = 10.5\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Düz viraj limiti $v_{\\max} = \\sqrt{\\mu_s g r}$’dir.',
        en: 'Flat-turn limit is $v_{\\max} = \\sqrt{\\mu_s g r}$.',
      },
    },
    {
      num: 13,
      type: 'mcq',
      topicTag: { tr: 'Düşey Çemberin Tepesinde İp Gerilmesi', en: 'Vertical Circle Top Tension' },
      questionLatex: {
        tr: '$0.60\\text{ kg}$’lık cisim $0.80\\text{ m}$ uzunluğundaki ipte düşey düzlemde dönüyor. Yörüngenin en tepesinde hızı $6.00\\text{ m/s}$ ise ipteki gerilme kaç N’dur?',
        en: 'A $0.60\\text{ kg}$ mass swings in a vertical circle on a $0.80\\text{ m}$ string. If its speed at the top is $6.00\\text{ m/s}$, find the tension.',
      },
      options: [
        { tr: '$21.1$', en: '$21.1$' },
        { tr: '$14.7$', en: '$14.7$' },
        { tr: '$12.4$', en: '$12.4$' },
        { tr: '$8.88$', en: '$8.88$' },
        { tr: '$4.36$', en: '$4.36$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (21.1 N)', en: 'A (21.1 N)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Tepede Radyal Denge:** $T + mg = \\dfrac{mv^2}{r} \\implies T = 0.60\\left(\\dfrac{36}{0.80} - 9.8\\right) = 0.60(45 - 9.8) = 21.1\\text{ N}$.',
          en: '**1. Radial Equation:** $T = m(v^2/r - g) = 0.60(45 - 9.8) = 21.1\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'En tepede $T$ ve $mg$ aynı yönlüdür (ikisi de merkeze/aşağı bakar), bu yüzden $T = mv^2/r - mg$.',
        en: 'At the top both $T$ and $mg$ point downward: $T + mg = mv^2/r$.',
      },
    },
    {
      num: 14,
      type: 'mcq',
      topicTag: { tr: 'Dönen Silindir (Rotor) Minimum Hız', en: 'Rotating Cylinder (Rotor Ride)' },
      questionLatex: {
        tr: 'Yarıçapı $r = 2.5\\text{ m}$ olan dönen silindirin duvarında $\\mu_s = 0.5$ ile bir kişi düşmeden durabilmektedir. Kişinin kaymadan dönebilmesi için kritik çizgisel hızı kaç $\\text{m/s}$’dir? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A rider stays pinned against a rotating cylinder ($r = 2.5\\text{ m}$, $\\mu_s = 0.5$). Find the critical tangential speed ($\\text{m/s}$).',
      },
      options: [
        { tr: '$3$', en: '$3$' },
        { tr: '$5$', en: '$5$' },
        { tr: '$7$', en: '$7$' },
        { tr: '$9$', en: '$9$' },
        { tr: '$11$', en: '$11$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (7 m/s)', en: 'C (7 m/s)' },
      questionPage: 3,
      officialNote: {
        tr: 'Soru metninde "maksimum çizgisel hız" yazsa da fiziksel olarak kaymadan kalabilmek için gereken **minimum** çizgisel hız $v_{\\min} = \\sqrt{gr/\\mu_s} = 7\\text{ m/s}$ kastedilmektedir.',
        en: 'Note: The TR prompt says "maksimum" by translation quirk, whereas physically $v = \\sqrt{gr/\\mu_s} = 7\\text{ m/s}$ is the minimum speed required to prevent slipping down.',
      },
      stepByStepSolution: [
        {
          tr: '**1. Kuvvet Dengesi:** Yatayda $N = mv^2/r$, düşeyde $f_s = \\mu_s N = mg$.',
          en: '**1. Force Balance:** $N = mv^2/r$ and $\\mu_s N = mg$.',
        },
        {
          tr: '**2. Hız:** $v = \\sqrt{\\dfrac{gr}{\\mu_s}} = \\sqrt{\\dfrac{9.8(2.5)}{0.5}} = \\sqrt{49} = 7.0\\text{ m/s}$.',
          en: '**2. Speed:** $v = \\sqrt{9.8(2.5)/0.5} = \\sqrt{49} = 7.0\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Rotor probleminde duvarın normal kuvveti merkezcildir; dikey sürtünme ağırlığı tutar.',
        en: 'Wall normal force provides centripetal force; upward static friction balances $mg$.',
      },
    },
    {
      num: 15,
      type: 'mcq',
      topicTag: { tr: 'İvmeli Çekmede Yapılan İş', en: 'Work Done While Accelerating' },
      questionLatex: {
        tr: '$6000\\text{ N}$ ağırlığındaki ekipman $\\mu_k = 0.05$ sürtünmeli buzda $0.2\\text{ m/s}^2$ ivmeyle $1000\\text{ m}$ yatay çekiliyor. Kampçıların yaptığı iş kaç Joule’dur? ($g = 10\\text{ m/s}^2$)',
        en: 'A $6000\\text{ N}$ sled ($\\mu_k = 0.05$) is pulled horizontally $1000\\text{ m}$ at $a = 0.2\\text{ m/s}^2$. Find the work done by the pullers ($g = 10\\text{ m/s}^2$).',
      },
      options: [
        { tr: '$-1.2 \\times 10^6$', en: '$-1.2 \\times 10^6$' },
        { tr: '$51.8 \\times 10^5$', en: '$51.8 \\times 10^5$' },
        { tr: '$3.0 \\times 10^5\\text{ J}$', en: '$3.0 \\times 10^5\\text{ J}$' },
        { tr: '$4.2 \\times 10^5$', en: '$4.2 \\times 10^5$' },
        { tr: '$1.2 \\times 10^6$', en: '$1.2 \\times 10^6$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (4.2 × 10⁵ J)', en: 'D (4.2 × 10⁵ J)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Çekme Kuvveti:** $m = 6000/10 = 600\\text{ kg}$, $f_k = 0.05(6000) = 300\\text{ N}$. $T - 300 = 600(0.2) \\implies T = 420\\text{ N}$.',
          en: '**1. Tension:** $m = 600\\text{ kg}$, $f_k = 300\\text{ N}$, $T = 300 + 120 = 420\\text{ N}$.',
        },
        {
          tr: '**2. İş:** $W_T = T d = 420 \\times 1000 = 4.2 \\times 10^5\\text{ J}$.',
          en: '**2. Work:** $W_T = 420(1000) = 4.2 \\times 10^5\\text{ J}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Verilen $6000\\text{ N}$ kütle değil ağırlıktır; $m = 600\\text{ kg}$ dönüşümü şarttır.',
        en: '$6000\\text{ N}$ is weight, so mass is $m = 600\\text{ kg}$.',
      },
    },
    {
      num: 16,
      type: 'mcq',
      topicTag: { tr: 'Yaya Çarpan Bloğun Hızı', en: 'Block Compressing a Spring' },
      questionLatex: {
        tr: '$2\\text{ kg}$ blok sürtünmesiz düzlemde $6\\text{ m/s}$ hızla $k = 2\\text{ kN/m}$ yaya çarpıyor. Yay $15\\text{ cm}$ sıkıştırıldığında kütlenin hızı kaç $\\text{m/s}$’dir?',
        en: 'A $2\\text{ kg}$ block at $6\\text{ m/s}$ hits a $k = 2\\text{ kN/m}$ spring on a frictionless floor. Find its speed at $15\\text{ cm}$ compression.',
      },
      options: [
        { tr: '$3.7$', en: '$3.7$' },
        { tr: '$4.4$', en: '$4.4$' },
        { tr: '$4.9$', en: '$4.9$' },
        { tr: '$5.4$', en: '$5.4$' },
        { tr: '$14$', en: '$14$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (3.7 m/s)', en: 'A (3.7 m/s)' },
      questionPage: 3,
      stepByStepSolution: [
        {
          tr: '**1. Enerji Korunumu:** $\\frac{1}{2}(2)(6^2) = \\frac{1}{2}(2)v^2 + \\frac{1}{2}(2000)(0.15)^2 \\implies 36 = v^2 + 22.5$.',
          en: '**1. Energy:** $36 = v^2 + 22.5$.',
        },
        {
          tr: '**2. Hız:** $v = \\sqrt{13.5} = 3.67 \\approx 3.7\\text{ m/s}$.',
          en: '**2. Speed:** $v = \\sqrt{13.5} \\approx 3.7\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: '$k = 2\\text{ kN/m} = 2000\\text{ N/m}$ ve $15\\text{ cm} = 0.15\\text{ m}$ çevrimlerine dikkat edin.',
        en: 'Convert $2\\text{ kN/m} = 2000\\text{ N/m}$ and $15\\text{ cm} = 0.15\\text{ m}$.',
      },
    },
    {
      num: 17,
      type: 'mcq',
      topicTag: { tr: 'Değişken Kuvvetin Yaptığı İş', en: 'Work by Variable Force F(x)' },
      questionLatex: {
        tr: '$F(x) = 16x^3 + 8x$ kuvveti etkisindeki cisim $x=1\\text{ m}$’den $x=3\\text{ m}$’ye yer değiştirirse $F(x)$’in yapacağı iş kaç Joule’dur?',
        en: 'Find the work done by $F(x) = 16x^3 + 8x$ as a particle moves from $x = 1\\text{ m}$ to $x = 3\\text{ m}$.',
      },
      options: [
        { tr: '$348$', en: '$348$' },
        { tr: '$352$', en: '$352$' },
        { tr: '$368$', en: '$368$' },
        { tr: '$442$', en: '$442$' },
        { tr: '$500$', en: '$500$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (352 J)', en: 'B (352 J)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. İntegral:** $W = \\int_1^3 (16x^3 + 8x)\\,dx = [4x^4 + 4x^2]_1^3 = (324 + 36) - (4 + 4) = 360 - 8 = 352\\text{ J}$.',
          en: '**1. Integrate:** $[4x^4 + 4x^2]_1^3 = 360 - 8 = 352\\text{ J}$.',
        },
      ],
      keyTakeaway: {
        tr: '1D değişken kuvvette iş $W = \\int_{x_i}^{x_f} F(x)\\,dx$’tir.',
        en: 'Work by $F(x)$ in 1D is $\\int_{x_i}^{x_f} F(x)\\,dx$.',
      },
    },
    {
      num: 18,
      type: 'mcq',
      topicTag: { tr: 'Atwood Kovaları Enerji Korunumu', en: 'Atwood Buckets Energy' },
      questionLatex: {
        tr: 'Makara üzerinden bağlı $4.0\\text{ kg}$ kova zeminde, $12.0\\text{ kg}$ kova $2.00\\text{ m}$ yükseklikten serbest bırakılıyor. $12\\text{ kg}$ kovanın yere çarpma hızı kaç $\\text{m/s}$’dir? ($g = 9.80\\text{ m/s}^2$)',
        en: 'A $4.0\\text{ kg}$ bucket on the floor is tied over a pulley to a $12.0\\text{ kg}$ bucket $2.00\\text{ m}$ high. Released from rest, find the impact speed.',
      },
      options: [
        { tr: '$4.00$', en: '$4.00$' },
        { tr: '$2.00$', en: '$2.00$' },
        { tr: '$4.43$', en: '$4.43$' },
        { tr: '$3.60$', en: '$3.60$' },
        { tr: '$2.26$', en: '$2.26$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (4.43 m/s)', en: 'C (4.43 m/s)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. Enerji Dengesi:** Ağır kova $h$ inerken hafif kova $h$ yükselir: $(m_2 - m_1)gh = \\frac{1}{2}(m_1 + m_2)v^2$.',
          en: '**1. Conservation:** $(12 - 4)gh = \\frac{1}{2}(16)v^2$.',
        },
        {
          tr: '**2. Hesap:** $8(9.8)(2.00) = 8v^2 \\implies v = \\sqrt{19.6} = 4.43\\text{ m/s}$.',
          en: '**2. Speed:** $v = \\sqrt{19.6} = 4.43\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Ağır kova inerken hafif kova da yükseldiği için net potansiyel değişimi $(m_2 - m_1)gh$’tır.',
        en: 'Both masses change height oppositely: $\\Delta U_{\\text{net}} = -(m_2 - m_1)gh$.',
      },
    },
    {
      num: 19,
      type: 'mcq',
      topicTag: { tr: 'Sürtünmesiz Rayda Hız İfadesi', en: 'Frictionless Track Speed' },
      questionLatex: {
        tr: '$P$ noktasından ($h_1$) serbest bırakılan blok $h_2$ çukurundan geçip $Q$ noktasına ($h_3$) ulaşıyor. $Q$’dan geçerken hız ifadesi nedir?',
        en: 'Released from rest at height $h_1$ ($P$), a block slides smoothly through $h_2$ to height $h_3$ ($Q$). Find its speed at $Q$.',
      },
      options: [
        { tr: '$2g\\sqrt{h_1 - h_2}$', en: '$2g\\sqrt{h_1 - h_2}$' },
        { tr: '$2mg\\sqrt{h_3 - h_2}$', en: '$2mg\\sqrt{h_3 - h_2}$' },
        { tr: '$g\\sqrt{h_3 - h_2}$', en: '$g\\sqrt{h_3 - h_2}$' },
        { tr: '$\\sqrt{2g(h_1 - h_3)}$', en: '$\\sqrt{2g(h_1 - h_3)}$' },
        { tr: '$0$', en: '$0$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (√[2g(h₁ − h₃)])', en: 'D (√[2g(h₁ − h₃)])' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. Yol Bağımsızlığı:** $mgh_1 = mgh_3 + \\frac{1}{2}mv^2 \\implies v = \\sqrt{2g(h_1 - h_3)}$.',
          en: '**1. Path Independence:** $v = \\sqrt{2g(h_1 - h_3)}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Sürtünmesiz rayda aradaki $h_2$ çukuru son hızı etkilemez; yalnızca $h_1 - h_3$ farkı belirleyicidir.',
        en: 'Intermediate valley depth $h_2$ cancels out completely.',
      },
    },
    {
      num: 20,
      type: 'mcq',
      topicTag: { tr: 'Potansiyel Enerjiden Kuvvet (F = -dU/dx)', en: 'Conservative Force F = -dU/dx' },
      questionLatex: {
        tr: '$U(x) = 3x^2 + 4x$ potansiyel enerjisi altındaki cisme $x = 3.0\\text{ m}$ konumunda etkiyen korunumlu kuvvet kaç N’dur?',
        en: 'Given potential energy $U(x) = 3x^2 + 4x$ (in J), find the conservative force at $x = 3.0\\text{ m}$.',
      },
      options: [
        { tr: '$-28$', en: '$-28$' },
        { tr: '$-39$', en: '$-39$' },
        { tr: '$-18$', en: '$-18$' },
        { tr: '$-20$', en: '$-20$' },
        { tr: '$-22$', en: '$-22$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (-22 N)', en: 'E (-22 N)' },
      questionPage: 4,
      stepByStepSolution: [
        {
          tr: '**1. Negatif Türev:** $F_x(x) = -\\dfrac{dU}{dx} = -(6x + 4) \\implies F_x(3.0) = -(18 + 4) = -22\\text{ N}$.',
          en: '**1. Negative Derivative:** $F_x(3.0) = -(6(3)+4) = -22\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: '$F_x = -dU/dx$ formülündeki eksi işaretini kesinlikle unutmayın.',
        en: 'Never forget the minus sign in $F_x = -dU/dx$.',
      },
    },
  ],
};
