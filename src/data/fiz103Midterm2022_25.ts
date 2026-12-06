import { FIZ103PastMidtermPaper } from '../types/fiz103';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const FIZ103_MIDTERM_2022_25: FIZ103PastMidtermPaper = {
  id: '2022-25-secki',
  yearLabel: { tr: '2022–2025 Vize Seçkisi', en: '2022–2025 Midterm Archive' },
  groupLabel: { tr: 'Gazi Karma · 20 Soru', en: 'Gazi Selection · 20 Qs' },
  examDate: '2022–2025',
  durationMin: 90,
  pdfFile: 'FIZ103_PAST_EXAMS__1__534ca3c6.pdf',
  pdfUrl: `${R2_BASE_URL}/FIZ103_PAST_EXAMS__1__534ca3c6.pdf`,
  pdfLabel: 'FIZ103 2022–2025 Vize Seçkisi (s.14–21)',
  summaryNote: {
    tr: 'Gazi Fizik ders notlarındaki 2022–2025 arası çözümlü vize derlemesi — üst üste bloklar, duvara bastırılan blok, Tarzan ip gerilmesi, asansör ortalama gücü, döngü tepesi ve kopan olta ipi.',
    en: 'Curated 2022–2025 solved Gazi Physics I midterm compilation — stacked blocks, wall-pinned block, Tarzan rope tension, elevator power, loop-the-loop, and breaking string angle.',
  },
  questions: [
    {
      num: 1,
      type: 'mcq',
      topicTag: { tr: 'Yukarı Atış & Platforma Düşüş', en: 'Vertical Launch onto Platform' },
      questionLatex: {
        tr: 'Bir top $A$ noktasından $v_0 = 25\\text{ m/s}$ hızla düşey yukarı atılıp $h_{AB} = 11.25\\text{ m}$ yüksekteki $B$ platformuna düşüyor. Çarpma anındaki sürati nedir? ($g = 10\\text{ m/s}^2$)',
        en: 'A ball is thrown straight up at $25\\text{ m/s}$ from $A$ and lands on platform $B$ ($h_{AB} = 11.25\\text{ m}$ above $A$). Find its impact speed ($g = 10\\text{ m/s}^2$).',
      },
      options: [
        { tr: '$15\\text{ m/s}$', en: '$15\\text{ m/s}$' },
        { tr: '$17\\text{ m/s}$', en: '$17\\text{ m/s}$' },
        { tr: '$19\\text{ m/s}$', en: '$19\\text{ m/s}$' },
        { tr: '$20\\text{ m/s}$', en: '$20\\text{ m/s}$' },
        { tr: '$23\\text{ m/s}$', en: '$23\\text{ m/s}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (20 m/s)', en: 'D (20 m/s)' },
      questionPage: 14,
      stepByStepSolution: [
        {
          tr: '**1. Zamansız Hız:** $v_s^2 = v_0^2 - 2g h_{AB} = 25^2 - 2(10)(11.25) = 625 - 225 = 400$.',
          en: '**1. Kinematic Relation:** $v_f^2 = 25^2 - 2(10)(11.25) = 400$.',
        },
        {
          tr: '**2. Sürat:** $v_s = \\sqrt{400} = 20\\text{ m/s}$.',
          en: '**2. Speed:** $v_f = 20\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: '$h_{AB}$ net yer değiştirmesi doğrudan zamansız hız formülüne konur.',
        en: 'Plug net height gain $h_{AB}$ straight into $v_f^2 = v_0^2 - 2gh$.',
      },
    },
    {
      num: 2,
      type: 'mcq',
      topicTag: { tr: 'Anlık İvme (2. Türev)', en: 'Instantaneous Acceleration' },
      questionLatex: {
        tr: '$x(t) = 2t - 1.2t^2 + 4.2t^3$ denklemiyle hareket eden parçacığın $t = 0.5\\text{ s}$’deki ivmesi kaç $\\text{m/s}^2$’dir?',
        en: 'For $x(t) = 2t - 1.2t^2 + 4.2t^3$, find the acceleration at $t = 0.5\\text{ s}$.',
      },
      options: [
        { tr: '$12.6\\text{ m/s}^2$', en: '$12.6\\text{ m/s}^2$' },
        { tr: '$11.2\\text{ m/s}^2$', en: '$11.2\\text{ m/s}^2$' },
        { tr: '$10.2\\text{ m/s}^2$', en: '$10.2\\text{ m/s}^2$' },
        { tr: '$9.8\\text{ m/s}^2$', en: '$9.8\\text{ m/s}^2$' },
        { tr: '$7.6\\text{ m/s}^2$', en: '$7.6\\text{ m/s}^2$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (10.2 m/s²)', en: 'C (10.2 m/s²)' },
      questionPage: 14,
      stepByStepSolution: [
        {
          tr: '**1. İki Kez Türev:** $a(t) = d^2x/dt^2 = -2.4 + 25.2t$.',
          en: '**1. Second Derivative:** $a(t) = -2.4 + 25.2t$.',
        },
        {
          tr: '**2. $t=0.5\\text{ s}$:** $a(0.5) = -2.4 + 12.6 = 10.2\\text{ m/s}^2$.',
          en: '**2. Value:** $a(0.5) = 10.2\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: '$t^3$ teriminin ikinci türevi $6 t$ getirir ($4.2 \\times 6 = 25.2$).',
        en: 'The second derivative of $c t^3$ is $6ct$.',
      },
    },
    {
      num: 3,
      type: 'mcq',
      topicTag: { tr: 'Vektör Toplamının Açısı', en: 'Angle of Vector Sum' },
      questionLatex: {
        tr: '$\\vec{a} = (5.0\\hat{i} + 12.0\\hat{j})\\text{ m}$ ve $\\vec{b} = (11.0\\hat{i} - 5.0\\hat{j})\\text{ m}$ ise $\\vec{a}+\\vec{b}$’nin $+x$ ekseniyle yaptığı açı kaç derecedir?',
        en: 'Given $\\vec{a} = (5.0\\hat{i} + 12.0\\hat{j})\\text{ m}$ and $\\vec{b} = (11.0\\hat{i} - 5.0\\hat{j})\\text{ m}$, find the angle of $\\vec{a}+\\vec{b}$ with $+x$.',
      },
      options: [
        { tr: '$19.3^\\circ$', en: '$19.3^\\circ$' },
        { tr: '$23.6^\\circ$', en: '$23.6^\\circ$' },
        { tr: '$32.7^\\circ$', en: '$32.7^\\circ$' },
        { tr: '$41.9^\\circ$', en: '$41.9^\\circ$' },
        { tr: '$66.4^\\circ$', en: '$66.4^\\circ$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (23.6°)', en: 'B (23.6°)' },
      questionPage: 14,
      stepByStepSolution: [
        {
          tr: '**1. Toplam & Açı:** $\\vec{a}+\\vec{b} = 16.0\\hat{i} + 7.0\\hat{j} \\implies \\theta = \\arctan(7.0/16.0) = 23.6^\\circ$.',
          en: '**1. Sum & Angle:** $16\\hat{i} + 7\\hat{j} \\implies \\theta = \\arctan(7/16) = 23.6^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'İki bileşen de pozitifse açı doğrudan I. bölgededir.',
        en: 'Both components positive places the vector in Quadrant I.',
      },
    },
    {
      num: 4,
      type: 'mcq',
      topicTag: { tr: 'Kutupsaldan Birim Vektöre', en: 'Polar to Unit Vector' },
      questionLatex: {
        tr: 'Kutupsal koordinatları $r = 11.0\\text{ m}$ ve $\\theta = 120^\\circ$ olan konum vektörünün birim vektör gösterimi hangisidir?',
        en: 'Express $(r = 11.0\\text{ m},\\; \\theta = 120^\\circ)$ in unit-vector notation.',
      },
      options: [
        { tr: '$9.5\\hat{i} + 4.2\\hat{j}$', en: '$9.5\\hat{i} + 4.2\\hat{j}$' },
        { tr: '$6.2\\hat{i} - 11\\hat{j}$', en: '$6.2\\hat{i} - 11\\hat{j}$' },
        { tr: '$3.5\\hat{i} - 1.2\\hat{j}$', en: '$3.5\\hat{i} - 1.2\\hat{j}$' },
        { tr: '$-5.5\\hat{i} + 9.5\\hat{j}$', en: '$-5.5\\hat{i} + 9.5\\hat{j}$' },
        { tr: '$-1.1\\hat{i} + 0.5\\hat{j}$', en: '$-1.1\\hat{i} + 0.5\\hat{j}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (-5.5i + 9.5j m)', en: 'D (-5.5i + 9.5j m)' },
      questionPage: 15,
      stepByStepSolution: [
        {
          tr: '**1. Kartezyen Bileşenler:** $x = 11.0\\cos 120^\\circ = -5.5\\text{ m}$, $y = 11.0\\sin 120^\\circ = +9.5\\text{ m}$.',
          en: '**1. Components:** $x = 11.0(-0.5) = -5.5\\text{ m}$, $y = 11.0(0.866) = +9.5\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: '$120^\\circ$ II. bölgededir: $x < 0$, $y > 0$.',
        en: '$120^\\circ$ is in Quadrant II ($x < 0$, $y > 0$).',
      },
    },
    {
      num: 5,
      type: 'mcq',
      topicTag: { tr: '3 Aşamalı Yer Değiştirme', en: '3-Leg Displacement Sum' },
      questionLatex: {
        tr: 'Bir araba batıya $40.00\\text{ km}$, kuzeye $35.00\\text{ km}$ ve kuzey-batıya (düşeyle $45.00^\\circ$) $25.00\\text{ km}$ yol alıyor. Toplam yer değiştirmesinin büyüklüğü kaç km’dir?',
        en: 'A car travels $40.00\\text{ km}$ west, $35.00\\text{ km}$ north, then $25.00\\text{ km}$ northwest ($45.00^\\circ$). Find the net displacement magnitude.',
      },
      options: [
        { tr: '$76.11$', en: '$76.11$' },
        { tr: '$77.90$', en: '$77.90$' },
        { tr: '$78.11$', en: '$78.11$' },
        { tr: '$79.50$', en: '$79.50$' },
        { tr: '$81.0$', en: '$81.0$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (78.11 km)', en: 'C (78.11 km)' },
      questionPage: 15,
      stepByStepSolution: [
        {
          tr: '**1. Bileşenler:** $D_x = -40 - 25\\cos 45^\\circ = -57.68\\text{ km}$; $D_y = 35 + 25\\sin 45^\\circ = 52.68\\text{ km}$.',
          en: '**1. Components:** $D_x = -57.68\\text{ km}$, $D_y = +52.68\\text{ km}$.',
        },
        {
          tr: '**2. Büyüklük:** $|\\vec{D}| = \\sqrt{(-57.68)^2 + 52.68^2} = 78.11\\text{ km}$.',
          en: '**2. Magnitude:** $|\\vec{D}| = 78.11\\text{ km}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Batı $-\\hat{i}$, Kuzey $+\\hat{j}$, Kuzeybatı ise $-\\hat{i}+\\hat{j}$ bileşeni ekler.',
        en: 'Combine West ($-x$) and North ($+y$) consistently across all legs.',
      },
    },
    {
      num: 6,
      type: 'mcq',
      topicTag: { tr: '2D Sabit İvmeli Hareket', en: '2D Constant Acceleration Speed' },
      questionLatex: {
        tr: 'Başlangıçta orijinde bulunan parçacık $\\vec{a} = (2\\hat{i} - 4\\hat{j})\\text{ m/s}^2$ ivme ve $\\vec{v}_i = 6\\hat{i}\\text{ m/s}$ ilk hıza sahiptir. $t = 6\\text{ s}$ anındaki hızının büyüklüğü kaç $\\text{m/s}$’dir?',
        en: 'Starting with $\\vec{v}_i = 6\\hat{i}\\text{ m/s}$ and constant $\\vec{a} = (2\\hat{i} - 4\\hat{j})\\text{ m/s}^2$, find the speed at $t = 6\\text{ s}$.',
      },
      options: [
        { tr: '$5\\text{ m/s}$', en: '$5\\text{ m/s}$' },
        { tr: '$18\\text{ m/s}$', en: '$18\\text{ m/s}$' },
        { tr: '$30\\text{ m/s}$', en: '$30\\text{ m/s}$' },
        { tr: '$45\\text{ m/s}$', en: '$45\\text{ m/s}$' },
        { tr: '$54\\text{ m/s}$', en: '$54\\text{ m/s}$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (30 m/s)', en: 'C (30 m/s)' },
      questionPage: 15,
      stepByStepSolution: [
        {
          tr: '**1. Hız Vektörü:** $\\vec{v}(6) = (6 + 2\\times 6)\\hat{i} - 4(6)\\hat{j} = 18\\hat{i} - 24\\hat{j}$.',
          en: '**1. Velocity:** $\\vec{v}(6) = 18\\hat{i} - 24\\hat{j}$.',
        },
        {
          tr: '**2. Büyüklük (3–4–5 $\\times 6$):** $v = \\sqrt{18^2 + 24^2} = 30\\text{ m/s}$.',
          en: '**2. Speed:** $v = \\sqrt{18^2 + 24^2} = 30\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: '$(18, 24, 30)$ bir $3\\text{–}4\\text{–}5$ dik üçgeninin $6$ katıdır.',
        en: '$(18, 24, 30)$ is a $6\\times(3\\text{–}4\\text{–}5)$ triangle.',
      },
    },
    {
      num: 7,
      type: 'mcq',
      topicTag: { tr: 'İtfaiye Hortumu Eğik Atış', en: 'Fire Hose Projectile Height' },
      questionLatex: {
        tr: 'Yanan binadan $72\\text{ m}$ uzaktaki itfaiyeci suyu $30\\text{ m/s}$ hızla yatayın $37^\\circ$ üstünde sıkıyor. Su binaya hangi yükseklikte çarpar? ($g = 10\\text{ m/s}^2$, $\\sin 37^\\circ=0.6,\\; \\cos 37^\\circ=0.8$)',
        en: 'A firefighter $72\\text{ m}$ from a building aims water at $30\\text{ m/s}$ at $37^\\circ$. At what height does the water hit the wall? ($g = 10\\text{ m/s}^2$)',
      },
      options: [
        { tr: '$100\\text{ m}$', en: '$100\\text{ m}$' },
        { tr: '$62\\text{ m}$', en: '$62\\text{ m}$' },
        { tr: '$42\\text{ m}$', en: '$42\\text{ m}$' },
        { tr: '$18\\text{ m}$', en: '$18\\text{ m}$' },
        { tr: '$9\\text{ m}$', en: '$9\\text{ m}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (9 m)', en: 'E (9 m)' },
      questionPage: 15,
      stepByStepSolution: [
        {
          tr: '**1. Ulaşma Süresi:** $72 = 30(0.8)t = 24t \\implies t = 3.0\\text{ s}$.',
          en: '**1. Flight Time:** $72 = 24t \\implies t = 3.0\\text{ s}$.',
        },
        {
          tr: '**2. Yükseklik:** $y = 30(0.6)(3) - \\frac{1}{2}(10)(3^2) = 54 - 45 = 9\\text{ m}$.',
          en: '**2. Height:** $y = 54 - 45 = 9\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Önce $x = v_{0x}t$ ile duvara varış süresini bulun, sonra $y(t)$ denklemine yazın.',
        en: 'Find time to wall from $x = v_{0x}t$, then plug into $y(t)$.',
      },
    },
    {
      num: 8,
      type: 'mcq',
      topicTag: { tr: 'Koşu Pistinde Merkezcil İvme', en: 'Sprinter Centripetal Acceleration' },
      questionLatex: {
        tr: '$200\\text{ m}$ yarışında sporcu $r = 3000\\text{ cm}$ yarıçaplı virajı sabit süratle $24.7\\text{ s}$’de tamamlıyor. Merkezcil ivmesi nedir?',
        en: 'A sprinter covers a $200\\text{ m}$ curved track of radius $3000\\text{ cm}$ at constant speed in $24.7\\text{ s}$. Find the centripetal acceleration.',
      },
      options: [
        { tr: '$0.02\\text{ m/s}^2$', en: '$0.02\\text{ m/s}^2$' },
        { tr: '$0.08\\text{ m/s}^2$', en: '$0.08\\text{ m/s}^2$' },
        { tr: '$0.36\\text{ m/s}^2$', en: '$0.36\\text{ m/s}^2$' },
        { tr: '$1.26\\text{ m/s}^2$', en: '$1.26\\text{ m/s}^2$' },
        { tr: '$2.19\\text{ m/s}^2$', en: '$2.19\\text{ m/s}^2$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (2.19 m/s²)', en: 'E (2.19 m/s²)' },
      questionPage: 16,
      stepByStepSolution: [
        {
          tr: '**1. Sürat & Yarıçap ($r = 30\\text{ m}$):** $v = 200 / 24.7 = 8.10\\text{ m/s}$.',
          en: '**1. Speed ($r = 30\\text{ m}$):** $v = 200 / 24.7 = 8.10\\text{ m/s}$.',
        },
        {
          tr: '**2. Merkezcil İvme:** $a_c = \\dfrac{8.10^2}{30} = 2.19\\text{ m/s}^2$.',
          en: '**2. Centripetal Acceleration:** $a_c = 8.10^2 / 30 = 2.19\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: '$3000\\text{ cm} = 30\\text{ m}$ çevrimini atlamayın.',
        en: 'Convert $3000\\text{ cm} = 30\\text{ m}$ first.',
      },
    },
    {
      num: 9,
      type: 'mcq',
      topicTag: { tr: 'Düşey Duvara Bastırılan Blok', en: 'Block Pushed Against Vertical Wall' },
      questionLatex: {
        tr: '$5\\text{ kg}$ blok, yatayla $53^\\circ$ açı yapan yukarı doğru $F$ kuvvetiyle düşey duvara bastırılıyor. $\\mu_s = 0.3$ ise bloğun düşmemesi için uygulanması gereken $F$ kaç N’dur? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A $5\\text{ kg}$ block is pressed upward at $53^\\circ$ to the horizontal against a vertical wall ($\\mu_s = 0.3$). Find $F$ to keep it from sliding down.',
      },
      options: [
        { tr: '$30\\text{ N}$', en: '$30\\text{ N}$' },
        { tr: '$45\\text{ N}$', en: '$45\\text{ N}$' },
        { tr: '$49\\text{ N}$', en: '$49\\text{ N}$' },
        { tr: '$50\\text{ N}$', en: '$50\\text{ N}$' },
        { tr: '$98\\text{ N}$', en: '$98\\text{ N}$' },
      ],
      correctIndex: 3,
      correctLabel: { tr: 'D (50 N)', en: 'D (50 N)' },
      questionPage: 16,
      stepByStepSolution: [
        {
          tr: '**1. Duvar Tepkisi & Sürtünme:** $n = F\\cos 53^\\circ = 0.6F \\implies f_s = 0.3(0.6F) = 0.18F$.',
          en: '**1. Normal & Friction:** $n = 0.6F \\implies f_s = 0.18F$.',
        },
        {
          tr: '**2. Düşey Denge:** $F\\sin 53^\\circ + f_s = mg \\implies 0.80F + 0.18F = 5(9.8) \\implies 0.98F = 49 \\implies F = 50\\text{ N}$.',
          en: '**2. Vertical Balance:** $0.98F = 49 \\implies F = 50\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Düşey duvarda normal kuvvet yerçekimi değil yatay bastırma bileşenidir ($n = F\\cos 53^\\circ$).',
        en: 'On a vertical wall, normal force equals the horizontal push component.',
      },
    },
    {
      num: 10,
      type: 'mcq',
      topicTag: { tr: 'Üst Üste İki Blok & İpli Bağlantı', en: 'Stacked Blocks & Wall Tether' },
      questionLatex: {
        tr: '$2\\text{ kg}$ blok, altındaki $8\\text{ kg}$ bloğun üzerine konulmuş ve bir iple duvara bağlanmıştır. Alttaki $8\\text{ kg}$ bloğa $110\\text{ N}$ çekme uygulanıyor ($\\mu_k = 0.5$ tüm hareketli yüzeylerde). $8\\text{ kg}$ bloğun ivmesi nedir?',
        en: 'A $2\\text{ kg}$ block tied to a wall rests atop an $8\\text{ kg}$ block pulled by $110\\text{ N}$ ($\\mu_k = 0.5$ on all moving surfaces). Find the $8\\text{ kg}$ block’s acceleration.',
      },
      options: [
        { tr: '$4.8\\text{ m/s}^2$', en: '$4.8\\text{ m/s}^2$' },
        { tr: '$5.9\\text{ m/s}^2$', en: '$5.9\\text{ m/s}^2$' },
        { tr: '$6.4\\text{ m/s}^2$', en: '$6.4\\text{ m/s}^2$' },
        { tr: '$7.2\\text{ m/s}^2$', en: '$7.2\\text{ m/s}^2$' },
        { tr: '$8.0\\text{ m/s}^2$', en: '$8.0\\text{ m/s}^2$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (6.4 m/s²)', en: 'C (6.4 m/s²)' },
      questionPage: 17,
      stepByStepSolution: [
        {
          tr: '**1. İki Sürtünme Yüzeyi:** Üst temas $f_1 = 0.5(2\\times 9.8) = 9.8\\text{ N}$; zemin teması $f_2 = 0.5((2+8)\\times 9.8) = 49.0\\text{ N}$.',
          en: '**1. Two Friction Surfaces:** $f_1 = 9.8\\text{ N}$, $f_2 = 0.5(10\\times 9.8) = 49.0\\text{ N}$.',
        },
        {
          tr: '**2. İvme:** $a = \\dfrac{110 - 9.8 - 49.0}{8} = \\dfrac{51.2}{8} = 6.4\\text{ m/s}^2$.',
          en: '**2. Acceleration:** $a = (110 - 58.8)/8 = 6.4\\text{ m/s}^2$.',
        },
      ],
      keyTakeaway: {
        tr: 'Alttaki bloğa hem üstteki bloğun sürtünmesi ($f_1$) hem zeminin sürtünmesi ($f_2$) ters yönde etki eder.',
        en: 'Lower block feels friction from BOTH the top interface and the ground.',
      },
    },
    {
      num: 11,
      type: 'mcq',
      topicTag: { tr: 'Bağlı Kütlelerde İvmeli Çekme', en: 'Pulled Table-Hanging System' },
      questionLatex: {
        tr: 'Sürtünmesiz masadaki $6\\text{ kg}$ blok makarayla sarkıtılan $4\\text{ kg}$ kütleye bağlıdır. $4\\text{ kg}$ cismin $2\\text{ m/s}^2$ ivmeyle yukarı çıkması için $6\\text{ kg}$’lık bloğa uygulanacak yatay $F$ kuvveti kaç N olmalıdır? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A $6\\text{ kg}$ block on a frictionless table is tied to a hanging $4\\text{ kg}$ mass. What horizontal force $F$ accelerates the $4\\text{ kg}$ mass upward at $2\\text{ m/s}^2$?',
      },
      options: [
        { tr: '$64.4\\text{ N}$', en: '$64.4\\text{ N}$' },
        { tr: '$59.2\\text{ N}$', en: '$59.2\\text{ N}$' },
        { tr: '$56.2\\text{ N}$', en: '$56.2\\text{ N}$' },
        { tr: '$48.6\\text{ N}$', en: '$48.6\\text{ N}$' },
        { tr: '$45.2\\text{ N}$', en: '$45.2\\text{ N}$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (59.2 N)', en: 'B (59.2 N)' },
      questionPage: 17,
      stepByStepSolution: [
        {
          tr: '**1. Sistem Denklemi:** $F - m_2 g = (m_1 + m_2)a$.',
          en: '**1. System Newton 2:** $F - m_2 g = (m_1 + m_2)a$.',
        },
        {
          tr: '**2. Hesap:** $F = 4(9.8) + (6 + 4)(2) = 39.2 + 20 = 59.2\\text{ N}$.',
          en: '**2. Force:** $F = 39.2 + 20 = 59.2\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'İpi iç kuvvet kabul edip tek sistem denklemi yazmak en hızlı yoldur.',
        en: 'Treating both masses as one system eliminates rope tension.',
      },
    },
    {
      num: 12,
      type: 'mcq',
      topicTag: { tr: 'Tümsek Tepesinde Normal Kuvvet', en: 'Normal Force Over Circular Hill' },
      questionLatex: {
        tr: '$2000\\text{ kg}$’lık araba $80\\text{ m}$ yarıçaplı dairesel tümseğin tam tepesinden $20\\text{ m/s}$ hızla geçerken zeminin uyguladığı normal kuvvet nedir? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A $2000\\text{ kg}$ car crests an $80\\text{ m}$-radius hill at $20\\text{ m/s}$. Find the normal force from the road.',
      },
      options: [
        { tr: '$7.6 \\times 10^3\\text{ N}$', en: '$7.6 \\times 10^3\\text{ N}$' },
        { tr: '$8.2 \\times 10^3\\text{ N}$', en: '$8.2 \\times 10^3\\text{ N}$' },
        { tr: '$9.8 \\times 10^3\\text{ N}$', en: '$9.8 \\times 10^3\\text{ N}$' },
        { tr: '$4.9 \\times 10^3\\text{ N}$', en: '$4.9 \\times 10^3\\text{ N}$' },
        { tr: '$9.6 \\times 10^3\\text{ N}$', en: '$9.6 \\times 10^3\\text{ N}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (9.6 × 10³ N)', en: 'E (9.6 × 10³ N)' },
      questionPage: 18,
      stepByStepSolution: [
        {
          tr: '**1. Radyal Denklem:** $mg - n = \\dfrac{mv^2}{r} \\implies n = 2000(9.8) - \\dfrac{2000(400)}{80} = 19600 - 10000 = 9600\\text{ N}$.',
          en: '**1. Radial Balance:** $n = 19600 - 10000 = 9.6\\times 10^3\\text{ N}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Tümseğin tepesinde normal kuvvet ağırlıktan küçüktür: $n = mg - mv^2/r$.',
        en: 'Over a hilltop crest, $n = mg - mv^2/r$.',
      },
    },
    {
      num: 13,
      type: 'mcq',
      topicTag: { tr: 'Masa Deliğinden Asılı Denge Kütlesi', en: 'Air Puck & Hanging Mass Equilibrium' },
      questionLatex: {
        tr: 'Sürtünmesiz masada $m_1 = 0.2\\text{ kg}$ hava diski $r = 2\\text{ m}$ yarıçapta $v = 7\\text{ m/s}$ hızla dönerken delikten asılı $m_2$ kütlesini dengede tutmaktadır. $m_2$ kaç kg’dır? ($g = 9.8\\text{ m/s}^2$)',
        en: 'A $0.2\\text{ kg}$ air puck orbits at $r = 2\\text{ m}$ and $v = 7\\text{ m/s}$, supporting a hanging mass $m_2$ through a center hole. Find $m_2$.',
      },
      options: [
        { tr: '$0.5\\text{ kg}$', en: '$0.5\\text{ kg}$' },
        { tr: '$0.3\\text{ kg}$', en: '$0.3\\text{ kg}$' },
        { tr: '$0.4\\text{ kg}$', en: '$0.4\\text{ kg}$' },
        { tr: '$0.6\\text{ kg}$', en: '$0.6\\text{ kg}$' },
        { tr: '$0.7\\text{ kg}$', en: '$0.7\\text{ kg}$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (0.5 kg)', en: 'A (0.5 kg)' },
      questionPage: 18,
      stepByStepSolution: [
        {
          tr: '**1. Gerilme Eşitliği:** $m_2 g = \\dfrac{m_1 v^2}{r} \\implies m_2 = \\dfrac{0.2(7^2)}{2(9.8)} = \\dfrac{9.8}{19.6} = 0.5\\text{ kg}$.',
          en: '**1. Tension Match:** $m_2 = \\dfrac{0.2(49)}{2(9.8)} = 0.5\\text{ kg}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Asılı kütlenin ağırlığı $m_2 g$, dönen diskin merkezcil kuvvetini sağlar.',
        en: 'Hanging weight $m_2 g$ supplies the puck’s centripetal force.',
      },
    },
    {
      num: 14,
      type: 'mcq',
      topicTag: { tr: 'Tarzan İpi En Alt Nokta Güvenlik Hızı', en: 'Tarzan Vine Tension at Bottom' },
      questionLatex: {
        tr: '$100\\text{ kg}$’lık Tarzan $50\\text{ m}$’lik asma çubuğuna tutunup sallanmaktadır. Çubuğun dayanabileceği maksimum kuvvet $1030\\text{ N}$ ise en alt noktadaki güvenli hızı en fazla kaç $\\text{m/s}$’dir?',
        en: 'A $100\\text{ kg}$ Tarzan swings on a $50\\text{ m}$ vine that snaps above $1030\\text{ N}$. Find his max safe speed at the lowest point.',
      },
      options: [
        { tr: '$6\\text{ m/s}$', en: '$6\\text{ m/s}$' },
        { tr: '$5\\text{ m/s}$', en: '$5\\text{ m/s}$' },
        { tr: '$4\\text{ m/s}$', en: '$4\\text{ m/s}$' },
        { tr: '$3\\text{ m/s}$', en: '$3\\text{ m/s}$' },
        { tr: '$2\\text{ m/s}$', en: '$2\\text{ m/s}$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (5 m/s)', en: 'B (5 m/s)' },
      questionPage: 19,
      stepByStepSolution: [
        {
          tr: '**1. En Alt Noktada Gerilme:** $T - mg = \\dfrac{mv^2}{r} \\implies v = \\sqrt{\\dfrac{50(1030 - 980)}{100}} = \\sqrt{25} = 5\\text{ m/s}$.',
          en: '**1. Bottom Tension:** $v = \\sqrt{50(1030 - 980)/100} = 5\\text{ m/s}$.',
        },
      ],
      keyTakeaway: {
        tr: 'İp en alt noktada hem ağırlığı taşır hem merkezcil kuvvet sağlar: $T = mg + mv^2/r$.',
        en: 'At the bottom of a swing, $T = mg + mv^2/r$.',
      },
    },
    {
      num: 15,
      type: 'mcq',
      topicTag: { tr: '2D Kuvvetin Eksen Boyunca İşi', en: 'Work Along x-Axis by F(x,y)' },
      questionLatex: {
        tr: '$\\vec{F} = (4x\\hat{i} + 3y\\hat{j})\\text{ N}$ kuvveti cismi orijinden $x$ ekseni boyunca $x = 5\\text{ m}$ noktasına götürüyorsa yapılan iş kaç J’dur?',
        en: 'A force $\\vec{F} = (4x\\hat{i} + 3y\\hat{j})\\text{ N}$ moves a particle from the origin along the $x$-axis to $x = 5\\text{ m}$. Find the work.',
      },
      options: [
        { tr: '$50$', en: '$50$' },
        { tr: '$25$', en: '$25$' },
        { tr: '$55$', en: '$55$' },
        { tr: '$35$', en: '$35$' },
        { tr: '$45$', en: '$45$' },
      ],
      correctIndex: 0,
      correctLabel: { tr: 'A (50 J)', en: 'A (50 J)' },
      questionPage: 19,
      stepByStepSolution: [
        {
          tr: '**1. Yol Boyunca İntegral ($dy=0$):** $W = \\int_0^5 4x\\,dx = [2x^2]_0^5 = 50\\text{ J}$.',
          en: '**1. Line Integral ($dy=0$):** $W = \\int_0^5 4x\\,dx = 50\\text{ J}$.',
        },
      ],
      keyTakeaway: {
        tr: '$x$ eksenindeki harekette $dy=0$ olduğu için $F_y$ iş yapmaz.',
        en: 'Along the $x$-axis, $dy=0$ so $F_y$ contributes zero work.',
      },
    },
    {
      num: 16,
      type: 'mcq',
      topicTag: { tr: 'Buzda Kayan Kızak İş–Enerji', en: 'Sliding Sled Distance' },
      questionLatex: {
        tr: 'Donmuş gölde $2.00\\text{ m/s}$ ilk hızla itilen kızak ile buz arasındaki $\\mu_k = 0.1$ ise kızak duruncaya kadar kaç metre kayar? ($g = 9.80\\text{ m/s}^2$)',
        en: 'A sled launched at $2.00\\text{ m/s}$ on ice ($\\mu_k = 0.1$) stops after what distance?',
      },
      options: [
        { tr: '$3.04$', en: '$3.04$' },
        { tr: '$10.04$', en: '$10.04$' },
        { tr: '$4.04$', en: '$4.04$' },
        { tr: '$1$', en: '$1$' },
        { tr: '$2.04$', en: '$2.04$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (2.04 m)', en: 'E (2.04 m)' },
      questionPage: 19,
      stepByStepSolution: [
        {
          tr: '**1. İş–Enerji:** $\\frac{1}{2}mv_i^2 = \\mu_k m g \\Delta x \\implies \\Delta x = \\dfrac{2.00^2}{2(0.1)(9.80)} = 2.04\\text{ m}$.',
          en: '**1. Work–Energy:** $\\Delta x = \\dfrac{4.00}{1.96} = 2.04\\text{ m}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Durma mesafesi $\\Delta x = v_i^2 / (2\\mu_k g)$.',
        en: 'Stopping distance equals $v_i^2 / (2\\mu_k g)$.',
      },
    },
    {
      num: 17,
      type: 'mcq',
      topicTag: { tr: 'Asansör Motorunun Ortalama Gücü', en: 'Elevator Average Power' },
      questionLatex: {
        tr: '$650\\text{ kg}$’lık asansör durgun halden başlayıp sabit ivmeyle $3.00\\text{ s}$’de yukarı yönde $1.75\\text{ m/s}$ hıza ulaşıyor. Motorun ortalama gücü nedir?',
        en: 'A $650\\text{ kg}$ elevator accelerates upward from rest to $1.75\\text{ m/s}$ in $3.00\\text{ s}$. Find the motor’s average power.',
      },
      options: [
        { tr: '$6.91 \\times 10^3\\text{ W}$', en: '$6.91 \\times 10^3\\text{ W}$' },
        { tr: '$6 \\times 10^3\\text{ W}$', en: '$6 \\times 10^3\\text{ W}$' },
        { tr: '$9.91 \\times 10^3\\text{ W}$', en: '$9.91 \\times 10^3\\text{ W}$' },
        { tr: '$591 \\times 10^3\\text{ W}$', en: '$591 \\times 10^3\\text{ W}$' },
        { tr: '$5.91 \\times 10^3\\text{ W}$', en: '$5.91 \\times 10^3\\text{ W}$' },
      ],
      correctIndex: 4,
      correctLabel: { tr: 'E (5.91 × 10³ W)', en: 'E (5.91 × 10³ W)' },
      questionPage: 20,
      stepByStepSolution: [
        {
          tr: '**1. Yükselme & Motor İşi:** $\\Delta y = \\frac{0+1.75}{2}(3.00) = 2.625\\text{ m}$. $W_{\\text{motor}} = \\frac{1}{2}(650)(1.75^2) + 650(9.8)(2.625) = 995 + 16721 = 1.77\\times 10^4\\text{ J}$.',
          en: '**1. Motor Work:** $\\Delta y = 2.625\\text{ m}$; $W_{\\text{motor}} = \\Delta K + \\Delta U_g = 1.77\\times 10^4\\text{ J}$.',
        },
        {
          tr: '**2. Ortalama Güç:** $P_{\\text{ort}} = \\dfrac{1.77\\times 10^4}{3.00} = 5.91 \\times 10^3\\text{ W}$.',
          en: '**2. Average Power:** $P_{\\text{avg}} = 1.77\\times 10^4 / 3.00 = 5.91 \\times 10^3\\text{ W}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Motor hem kinetik enerji kazandırır hem potansiyel enerjiyi artırır ($W = \\Delta K + \\Delta U$).',
        en: 'Motor work supplies both $\\Delta K$ and $\\Delta U_g$.',
      },
    },
    {
      num: 18,
      type: 'mcq',
      topicTag: { tr: 'Döngü Tepesinde Enerji Korunumu', en: 'Loop-the-Loop Conservation Speed' },
      questionLatex: {
        tr: 'Sürtünmesiz yörüngede $h = 3.50R$ yükseklikten serbest bırakılan boncuğun $R$ yarıçaplı çemberin en üst $A$ noktasındaki ($y=2R$) hızı nedir?',
        en: 'A bead slides frictionlessly from rest at $h = 3.50R$ into a loop of radius $R$. Find its speed at the top $A$ ($y = 2R$).',
      },
      options: [
        { tr: '$\\sqrt{25gR}$', en: '$\\sqrt{25gR}$' },
        { tr: '$\\sqrt{3gR}$', en: '$\\sqrt{3gR}$' },
        { tr: '$\\sqrt{36gR}$', en: '$\\sqrt{36gR}$' },
        { tr: '$\\sqrt{8gR}$', en: '$\\sqrt{8gR}$' },
        { tr: '$\\sqrt{9gR}$', en: '$\\sqrt{9gR}$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (√[3gR])', en: 'B (√[3gR])' },
      questionPage: 20,
      stepByStepSolution: [
        {
          tr: '**1. Enerji Korunumu:** $mg(3.50R) = mg(2R) + \\frac{1}{2}mv^2 \\implies \\frac{1}{2}v^2 = 1.50gR \\implies v = \\sqrt{3gR}$.',
          en: '**1. Conservation:** $3.50gR = 2gR + \\frac{1}{2}v^2 \\implies v = \\sqrt{3gR}$.',
        },
      ],
      keyTakeaway: {
        tr: 'Döngü tepesinin yerden yüksekliği çap kadardır ($2R$), $R$ değil!',
        en: 'Top of a loop sits at $2R$, not $R$.',
      },
    },
    {
      num: 19,
      type: 'mcq',
      topicTag: { tr: 'Sallanan Sarkacın Kopma Açısı', en: 'Breaking Angle of Swinging Ball' },
      questionLatex: {
        tr: '$2.00\\text{ kg}$ top, kopma dayanımı $44.5\\text{ N}$ olan misinaya bağlanıp yatay konumdan ($\\theta=90^\\circ$) serbest bırakılıyor. Misina düşeyle hangi $\\theta$ açısında kopar?',
        en: 'A $2.00\\text{ kg}$ ball on a fishing line (breaking tension $44.5\\text{ N}$) is released from horizontal. At what angle $\\theta$ from the vertical does the line snap?',
      },
      options: [
        { tr: '$15^\\circ$', en: '$15^\\circ$' },
        { tr: '$27^\\circ$', en: '$27^\\circ$' },
        { tr: '$40.8^\\circ$', en: '$40.8^\\circ$' },
        { tr: '$25^\\circ$', en: '$25^\\circ$' },
        { tr: '$20^\\circ$', en: '$20^\\circ$' },
      ],
      correctIndex: 2,
      correctLabel: { tr: 'C (40.8°)', en: 'C (40.8°)' },
      questionPage: 20,
      stepByStepSolution: [
        {
          tr: '**1. Enerji & Merkezcil:** $mgr\\cos\\theta = \\frac{1}{2}mv^2 \\implies mv^2/r = 2mg\\cos\\theta$.',
          en: '**1. Speed:** $mv^2/r = 2mg\\cos\\theta$.',
        },
        {
          tr: '**2. Kopma Koşulu:** $T = mg\\cos\\theta + 2mg\\cos\\theta = 3mg\\cos\\theta \\implies \\cos\\theta = \\dfrac{44.5}{3(2.00)(9.80)} \\implies \\theta = 40.8^\\circ$.',
          en: '**2. Snap:** $T_{\\max} = 3mg\\cos\\theta \\implies \\theta = \\arccos(44.5/58.8) = 40.8^\\circ$.',
        },
      ],
      keyTakeaway: {
        tr: 'Yataydan bırakılan sarkaçta herhangi bir $\\theta$ açısındaki gerilme her zaman $T = 3mg\\cos\\theta$’dır.',
        en: 'Released from horizontal, string tension at angle $\\theta$ is $T = 3mg\\cos\\theta$.',
      },
    },
    {
      num: 20,
      type: 'mcq',
      topicTag: { tr: 'Eğik Düzlemde Yay & Sürtünme', en: 'Incline Spring & Kinetic Friction' },
      questionLatex: {
        tr: '$37.0^\\circ$ eğik düzlemde $k = 100\\text{ N/m}$ gevşek yaya bağlı $2.00\\text{ kg}$ blok serbest bırakılıyor ve $20.0\\text{ cm}$ aşağı kayıp duruyor. Kinetik sürtünme katsayısı $\\mu_k$ nedir?',
        en: 'A $2.00\\text{ kg}$ block attached to an unstretched $100\\text{ N/m}$ spring slides $20.0\\text{ cm}$ down a $37.0^\\circ$ incline before stopping. Find $\\mu_k$.',
      },
      options: [
        { tr: '$0.5$', en: '$0.5$' },
        { tr: '$0.115$', en: '$0.115$' },
        { tr: '$1.5$', en: '$1.5$' },
        { tr: '$0.77$', en: '$0.77$' },
        { tr: '$-0.33$', en: '$-0.33$' },
      ],
      correctIndex: 1,
      correctLabel: { tr: 'B (0.115)', en: 'B (0.115)' },
      questionPage: 21,
      stepByStepSolution: [
        {
          tr: '**1. Enerji Dengesi ($\\Delta K=0$):** $mgx\\sin 37^\\circ - \\frac{1}{2}kx^2 = \\mu_k mg\\cos 37^\\circ \\cdot x$.',
          en: '**1. Energy:** $mgx\\sin 37^\\circ - \\frac{1}{2}kx^2 = \\mu_k mgx\\cos 37^\\circ$.',
        },
        {
          tr: '**2. Hesap ($x=0.200\\text{ m}$):** $2.359 - 2.00 = \\mu_k(3.131) \\implies \\mu_k = 0.359 / 3.131 = 0.115$.',
          en: '**2. Result:** $\\mu_k = (2.359 - 2.00)/3.131 = 0.115$.',
        },
      ],
      keyTakeaway: {
        tr: 'Başlangıç ve bitişte hız $0$ olduğunda yayda depolanan enerji ve sürtünme ısısı, kaybedilen yerçekimi potansiyelini paylaşır.',
        en: 'With $v_i=v_f=0$, gravity’s $\\Delta U$ splits into spring energy plus friction heat.',
      },
    },
  ],
};
